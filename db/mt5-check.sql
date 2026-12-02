begin;
do $test$
declare u uuid:=gen_random_uuid(); v uuid:=gen_random_uuid(); k text; k2 text; p jsonb:='{"position":"100","asset":"XAUUSD","side":"Compra","open":"2026-12-02T01:50:00","close":"2026-12-02T01:53:52","priceIn":10,"priceOut":11,"qty":1,"pnl":10,"fees":1}'; t jsonb;
begin
 insert into auth.users(id) values(u),(v);
 insert into q_mt5.pilots values(u),(v);
 perform set_config('request.jwt.claim.sub',u::text,true);
 k:=public.mt5_manage('issue','123')->>'key';
 perform set_config('request.jwt.claim.sub',v::text,true);
 k2:=public.mt5_manage('issue','456')->>'key';
 if k is null or k2 is null or k=k2 or public.mt5_receive(k,'456',p)<>'unauthorized' then raise exception 'isolation'; end if;
 if public.mt5_receive(k,'123',p)<>'added' or public.mt5_receive(k,'123',p)<>'duplicate' then raise exception 'dedup'; end if;
 select payload->'trades' into t from public.journals where user_id=u;
 if t->0->>'date'<>'2026-12-01' or jsonb_array_length(t)<>1 or exists(select from public.journals where user_id=v) then raise exception 'date/user'; end if;
 perform public.mt5_manage('revoke','');
 if public.mt5_receive(k2,'456',p)<>'unauthorized' then raise exception 'revocation';end if;
 if has_function_privilege('anon','public.mt5_manage(text,text)','execute') or has_table_privilege('anon','q_mt5.links','select') then raise exception 'grants';end if;
end $test$;
rollback;
