import { Suspense } from 'react';
import BrasiliaClock from '../brasilia-clock';
import AuthForm from './auth-form';
import './auth.css';
export const dynamic="force-dynamic";
export default async function Login() {
  return <main className="auth-page"><div className="auth-meteors" aria-hidden="true"><i/><i/><i/><i/></div><div className="auth-shell" style={{gridTemplateRows:"minmax(7.5rem,1fr) auto minmax(7.5rem,1fr)"}}>
    <section className="auth-story" style={{gridArea:"1 / 1",alignSelf:"stretch",width:"100%",display:"grid",gridTemplateRows:"auto minmax(3.5rem,1fr)",justifyItems:"center"}}>
      <h1 style={{fontWeight:450,fontSize:"clamp(.66rem,2.6vw,.78rem)",letterSpacing:".2em"}}>Paciência é o macete do game <em aria-hidden="true">⚡</em></h1>
      <div style={{alignSelf:"center",textAlign:"center"}}><BrasiliaClock /></div>
    </section>
    <section className="auth-panel" aria-label="Acesso ao dashboard"><Suspense fallback={<p>Carregando…</p>}><AuthForm /></Suspense></section>
    <div className="auth-trace" aria-hidden="true"/>
  </div></main>;
}
