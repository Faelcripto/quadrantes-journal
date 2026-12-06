'use client';
import {useEffect,useRef,useState} from 'react';
import {useCourseProgress,LessonCompletion} from './course-progress';
import {courseTrack,tracks} from '@/lib/course-tracks';
import type {SiteContent} from '@/lib/site-content';
import './course-tabs.css';

function Player({src,title}:{src:string;title:string}){
 const u=new URL(src);const youtube=['www.youtube.com','youtube.com','m.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(u.hostname);
 const id=youtube?(u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]):null;
 const vimeo=['vimeo.com','www.vimeo.com','player.vimeo.com'].includes(u.hostname)?u.pathname.match(/\/(\d+)\/?$/)?.[1]:null;
 const embed=id&&/^[\w-]{11}$/.test(id)?'https://www.youtube-nocookie.com/embed/'+id:vimeo?'https://player.vimeo.com/video/'+vimeo:null;
 return embed?<iframe title={title} src={embed} allowFullScreen loading="lazy"/>:<video controls preload="metadata" src={src} aria-label={title}/>;
}
export default function Course({targetLesson}:{onJournal:()=>void;content:SiteContent['course'];targetLesson?:string}){
 const p=useCourseProgress();
 const groups=tracks.map(track=>p.course.modules.filter(m=>courseTrack(m)===track));
 const lists=groups.map(blocks=>blocks.flatMap(b=>b.lessons));
 const all=lists.flat();
 const initial=lists.findIndex(ls=>ls.some(l=>l.id===targetLesson));
 const [tab,setTab]=useState(Math.max(initial,0)),[active,select]=useState(targetLesson||''),[resume,setResume]=useState(''),[failed,setFailed]=useState(false);
 const touched=useRef(false), queue=useRef(Promise.resolve()),detail=useRef<HTMLHeadingElement>(null);
 const lesson=lists[tab].find(l=>l.id===active);const idx=all.findIndex(l=>l.id===active);
 function remember(id:string){
   touched.current=true;setResume(id);setFailed(false);
   queue.current=queue.current.then(async()=>{const r=await fetch('/api/course-resume',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({lessonId:id})});if(!r.ok)throw Error()}).catch(()=>setFailed(true));
 }
 useEffect(()=>{let alive=true;
   if(targetLesson){remember(targetLesson)}else{fetch('/api/course-resume',{cache:'no-store'}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(j=>{if(alive&&!touched.current)setResume(j.lessonId||'')}).catch(()=>{if(alive)setFailed(true)})}
   return ()=>{alive=false};
 },[targetLesson]);
 function open(id?:string){if(!id)return;const t=lists.findIndex(ls=>ls.some(l=>l.id===id));if(t<0)return;setTab(t);select(id);remember(id);requestAnimationFrame(()=>detail.current?.focus())}
 return <div className="course-area academy-v1">
 <div className="module-tabs" aria-label="Módulos">{tracks.map((t,i)=>{
 const ls=lists[i],s=ls.filter(l=>l.videoUrl),done=s.filter(l=>p.completed.includes(l.id!)).length;
 return <button key={t} type="button" aria-pressed={tab===i} aria-controls="module-detail" onClick={()=>{setTab(i);select('')}}><small>Módulo 0{i+1}</small><strong>{i===0?'Base':t}</strong><span>{ls.length} aulas</span><progress aria-label={'Progresso: '+t} value={done} max={s.length||1}/></button>})}</div>
 {resume!==active&&all.some(l=>l.id===resume)&&<button className="text-btn resume" onClick={()=>open(resume)}>Retomar: {all.find(l=>l.id===resume)?.title}</button>}
 {failed&&<p role="alert">Não foi possível sincronizar a última aula acessada.</p>}
 {p.error&&<p role="alert">{p.error} <button onClick={()=>void p.refresh()}>Tentar novamente</button></p>}
 <section id="module-detail" className="panel module-detail"><h2>{tracks[tab]}</h2>
 {groups[tab].map((block,b)=><div key={b}>{groups[tab].length>1&&<h3>{block.title}</h3>}<ol start={1+groups[tab].slice(0,b).reduce((n,m)=>n+m.lessons.length,0)}>{block.lessons.map(l=><li key={l.id}><button type="button" aria-current={active===l.id?'step':undefined} onClick={()=>open(l.id)}>{l.title}{p.completed.includes(l.id!)&&l.videoUrl?' ✓':''}</button></li>)}</ol></div>)}
 </section>
 {lesson&&<section className="panel module-detail academy-lesson"><h2 ref={detail} tabIndex={-1}>{lesson.title}</h2>
 {lesson.videoUrl?<><Player src={lesson.videoUrl} title={lesson.title}/>{lesson.description&&<p>{lesson.description}</p>}<LessonCompletion id={lesson.id!}/></>:<p>Em breve</p>}
 {lesson.materialUrl&&<a href={lesson.materialUrl} target="_blank" rel="noopener noreferrer">Material complementar (PDF)</a>}
 <nav aria-label="Navegação entre aulas"><button type="button" className="secondary" disabled={idx<=0} onClick={()=>open(all[idx-1]?.id)}>Anterior</button><button type="button" className="secondary" disabled={idx>=all.length-1} onClick={()=>open(all[idx+1]?.id)}>Próxima aula</button></nav>
 </section>}</div>
}
