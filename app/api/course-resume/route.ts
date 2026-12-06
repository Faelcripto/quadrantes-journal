import { createClient } from '@/lib/supabase/server';
import { readSiteContent } from '@/lib/site-content-server';
import { z } from 'zod';
export const dynamic='force-dynamic';
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
export async function GET(){
 const db=await createClient(); const {data:{user}}=await db.auth.getUser();
 if(!user)return reply({},401);
 const {data,error}=await db.from('course_resume').select('lesson_id').eq('user_id',user.id).maybeSingle();
 return error?reply({},503):reply({lessonId:data?.lesson_id??null});
}
export async function PUT(req:Request){
 if(req.headers.get('origin')!==new URL(req.url).origin)return reply({},403);
 const db=await createClient(); const {data:{user}}=await db.auth.getUser();
 if(!user)return reply({},401);
 const parsed=z.object({lessonId:z.string().min(1).max(100)}).strict().safeParse(await req.json().catch(()=>null));
 if(!parsed.success)return reply({},400);
 const {lessonId}=parsed.data;const {content}=await readSiteContent(db);
 if(!content.course.modules.some(m=>m.lessons.some(l=>l.id===lessonId)))return reply({},409);
 const {error}=await db.from('course_resume').upsert({user_id:user.id,lesson_id:lessonId},{onConflict:'user_id'});
 return error?reply({},503):reply({ok:true});
}
