import {createClient} from '@supabase/supabase-js';
export async function POST(req:Request){
 const k=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.get('authorization')||'')?.[1];
 if(!k)return new Response(null,{status:401});
 if(!req.body)return new Response(null,{status:400});
 const reader=req.body.getReader(),decoder=new TextDecoder();let body='',size=0;
 try{
  for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();return new Response(null,{status:413})}body+=decoder.decode(value,{stream:true})}
  const {account,trade}=JSON.parse(body+decoder.decode());
  if(typeof account!=='string'||!/^\d{1,19}$/.test(account)||trade===undefined)return new Response(null,{status:400});
  const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await db.rpc('mt5_receive',{k,a:account,p:trade});
  if(error)return new Response(null,{status:503});
  return new Response(null,{status: data==='unauthorized'?401:data==='full'?409:['added','duplicate','ok'].includes(data)?204:422});
 }catch{return new Response(null,{status:400})}
}
