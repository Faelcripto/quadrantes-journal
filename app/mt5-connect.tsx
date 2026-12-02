'use client';
import {useEffect,useState} from 'react';
import {createClient} from '@/lib/supabase/client';
export default function Mt5Connect(){
 const [s,set]=useState<{pilot?:boolean;account?:string;key?:string;last_seen?:string}>({}),[login,L]=useState(''),[busy,B]=useState(false),[err,E]=useState('');
 async function act(action:string){B(true);E('');try{const {data,error}=await createClient().rpc('mt5_manage',{action,login});if(error)throw error;set(data)}catch{E('Não foi possível consultar a conexão. Tente novamente.')}finally{B(false)}}
 useEffect(()=>{void act('status')},[]);
 if(!s.pilot)return null;
 return <details className="panel"><summary>Conectar MT5 · Tickmill</summary>
 <p>O robô importa posições encerradas em contas USD. Não abre ordens.</p>
 {s.account?<><p>Conta {s.account} · {s.last_seen?'Último contato: '+new Date(s.last_seen).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})+' (Brasília)':'Aguardando o MT5'}</p>
 {s.key&&<label>Chave pessoal · copie agora e não compartilhe<input readOnly value={s.key} onFocus={e=>e.target.select()}/></label>}
 <button type="button" disabled={busy} onClick={()=>act('status')}>Atualizar status</button> <button type="button" disabled={busy} onClick={()=>act('revoke')}>Desconectar</button></>:<><label>Número da conta MT5 <input inputMode="numeric" value={login} onChange={e=>L(e.target.value.trim())}/></label> <button type="button" disabled={busy||!/^\d{1,19}$/.test(login)} onClick={()=>act('issue')}>Gerar chave pessoal</button></>}
 <p><a href="/QuadrantesJournalSync.mq5" download>Baixar robô para MT5</a></p>
 <ol><li>Abra o arquivo no MetaEditor, salve em MQL5/Experts e compile (F7).</li><li>No MT5, em Ferramentas → Opções → Expert Advisors, permita WebRequest para https://quadrantes-journal.vercel.app.</li><li>Coloque o robô em um gráfico livre e cole a chave em Chave. Mantenha o MT5 aberto. Para ver novos registros em uma aba já aberta, atualize a página.</li></ol>
 {err&&<p role="alert">{err}</p>}</details>
}
