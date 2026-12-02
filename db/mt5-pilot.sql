begin;
create schema q_mt5;
revoke all on schema q_mt5 from public;
create table q_mt5.pilots(uid uuid primary key references auth.users on delete cascade);
create table q_mt5.links(uid uuid primary key references q_mt5.pilots on delete cascade,
 digest bytea unique not null, account text not null, last_seen timestamptz);
create table q_mt5.seen(uid uuid references q_mt5.pilots on delete cascade, id text not null, primary key(uid,id));
alter table q_mt5.pilots enable row level security;
alter table q_mt5.links enable row level security;
alter table q_mt5.seen enable row level security;
revoke all on all tables in schema q_mt5 from public,anon,authenticated;
create function q_mt5.manage(action text, login text) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); k text; l q_mt5.links;
begin
 if not exists(select from q_mt5.pilots where uid=u) then return '{"pilot":false}'; end if;
 if action='issue' then
  if login is null or login !~ '^[1-9][0-9]{0,18}$' then raise exception 'Conta inválida'; end if;
  k:=replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','');
  insert into q_mt5.links values(u,sha256(convert_to(k,'UTF8')),login,null)
   on conflict(uid) do update set digest=excluded.digest,account=excluded.account,last_seen=null;
  return jsonb_build_object('pilot',true,'key',k,'account',login);
 elsif action='revoke' then delete from q_mt5.links where uid=u;
 elsif action<>'status' then raise exception 'Ação inválida'; end if;
 select * into l from q_mt5.links where uid=u;
 return jsonb_build_object('pilot',true,'account',l.account,'last_seen',l.last_seen);
end $$;
create function public.mt5_manage(action text, login text default '') returns jsonb language sql security invoker set search_path='' as $$ select q_mt5.manage(action,login) $$;
create function q_mt5.receive(k text,a text,p jsonb) returns text language plpgsql security definer set search_path='' as $$
declare u uuid; idt text; j jsonb; t jsonb; wall timestamp; daybr date;
begin
 if k is null or k !~ '^[0-9a-f]{64}$' then return 'unauthorized'; end if;
 select uid into u from q_mt5.links where digest=sha256(convert_to(k,'UTF8')) and account=a for update;
 if u is null then return 'unauthorized'; end if;
 if p='null'::jsonb then
  update q_mt5.links set last_seen=clock_timestamp() where uid=u and (last_seen is null or last_seen<now()-interval '5 minutes');
  return 'ok'; end if;
 if p is null or jsonb_typeof(p)<>'object' or octet_length(p::text)>2000 or
 not(p ?& array['position','asset','side','close','open','priceIn','priceOut','qty','pnl','fees']) or
 not(coalesce(p->>'position','') ~ '^[1-9][0-9]{0,19}$' and coalesce(p->>'asset','') ~ '^[A-Za-z0-9._#+-]{1,30}$' and
 coalesce(p->>'side','') in ('Compra','Venda') and coalesce(p->>'close','') ~ '^20[0-9]{2}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}$' and
 coalesce(p->>'open','') ~ '^20[0-9]{2}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}$' and
 jsonb_typeof(p->'qty')='number' and (p->>'qty')::numeric between 0.00000001 and 1e9 and
 jsonb_typeof(p->'priceIn')='number' and jsonb_typeof(p->'priceOut')='number' and
 jsonb_typeof(p->'pnl')='number' and abs((p->>'pnl')::numeric)<=1e9 and
 jsonb_typeof(p->'fees')='number' and (p->>'fees')::numeric between 0 and 1e9) then return 'invalid'; end if;
 wall:=(p->>'close')::timestamp;
 daybr:=((wall-interval '7 hours') at time zone 'America/New_York' at time zone 'America/Sao_Paulo')::date;
 idt:='mt5-'||a||'-'||(p->>'position');
 if exists(select from q_mt5.seen where uid=u and id=idt) then return 'duplicate'; end if;
 insert into public.journals(user_id,payload,updated_at) values(u,'{"trades":[],"strategies":[],"capital":10000,"riskPercent":1,"dailyLimit":3}',clock_timestamp()) on conflict(user_id) do nothing;
 select payload into strict j from public.journals where user_id=u for update;
 if exists(select from jsonb_array_elements(j->'trades') e where e->>'id'=idt) then
  insert into q_mt5.seen values(u,idt); return 'duplicate'; end if;
 if jsonb_array_length(j->'trades')>=5000 then return 'full'; end if;
 t:=jsonb_build_object('id',idt,'date',daybr,'asset',p->>'asset','side',p->>'side','quantity',p->'qty','pnl',round((p->>'pnl')::numeric,2),'fees',round((p->>'fees')::numeric,2),'strategy','—','notes','MT5 · Horário do servidor · Entrada '||(p->>'open')||' a '||(p->>'priceIn')||' · Saída '||(p->>'close')||' a '||(p->>'priceOut'));
 update public.journals set payload=jsonb_set(j,'{trades}',(j->'trades')||jsonb_build_array(t)),updated_at=clock_timestamp() where user_id=u;
 insert into q_mt5.seen values(u,idt);
 update q_mt5.links set last_seen=clock_timestamp() where uid=u;
 return 'added';
end $$;
create function public.mt5_receive(k text,a text,p jsonb) returns text language sql security invoker set search_path='' as $$ select q_mt5.receive(k,a,coalesce(p,'null'::jsonb)) $$;
revoke all on all functions in schema q_mt5 from public,anon,authenticated;
revoke all on function public.mt5_manage(text,text),public.mt5_receive(text,text,jsonb) from public,anon,authenticated;
grant usage on schema q_mt5 to authenticated,anon;
grant execute on function q_mt5.manage(text,text),public.mt5_manage(text,text) to authenticated;
grant execute on function q_mt5.receive(text,text,jsonb),public.mt5_receive(text,text,jsonb) to anon;
commit;
