// Isolated component test: no real users, network or published video required.
const fs=require('node:fs'),ts=require('typescript'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const files={
 react:'node_modules/react/cjs/react.production.js', 'react/jsx-runtime':'node_modules/react/cjs/react-jsx-runtime.production.js',
 'react-dom':'node_modules/react-dom/cjs/react-dom.production.js','react-dom/client':'node_modules/react-dom/cjs/react-dom-client.production.js',
 scheduler:'node_modules/scheduler/cjs/scheduler.production.js',
 course:'app/course.tsx','./course-progress':'app/course-progress.tsx','@/lib/course-tracks':'lib/course-tracks.ts','@/lib/course-progress':'lib/course-progress.ts',curriculum:'lib/academy-course.ts'
};
const mods=Object.entries(files).map(([k,p])=>{let s=fs.readFileSync(p,'utf8');if(/\.tsx?$/.test(p))s=ts.transpileModule(s,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;return JSON.stringify(k)+':function(require,exports,module){'+s+'\n}'}).join(',');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});try{
for(const width of [375,1280]){
 const page=await browser.newPage({viewport:{width,height:850}});
 await page.setContent('<meta name="viewport" content="width=device-width"><div id="root"></div>');await page.addStyleTag({path:'app/course-tabs.css'});
 await page.addScriptTag({content:`const table={${mods}},cache={};function req(k){if(k.endsWith('.css'))return {};if(k==='lucide-react')return new Proxy({},{get:()=>()=>null});if(!cache[k]){const m=cache[k]={exports:{}};table[k](req,m.exports,m)}return cache[k].exports}
 const R=req('react'),root=req('react-dom/client').createRoot(document.querySelector('#root')),p=req('./course-progress'),course=req('curriculum').academyCourse;
 let bookmark=null,completed=[];window.fetch=async(url,o={})=>{const body=JSON.parse(o.body||'{}');if(url.endsWith('resume')){if(o.method==='PUT')bookmark=body.lessonId;return Response.json({lessonId:bookmark})}if(o.method==='PUT')completed=body.completed?[body.lessonId]:[];return Response.json({course,completed})};
 window.mount=()=>root.render(R.createElement(p.CourseProgressProvider,{user:'fixture',initialCourse:course},R.createElement(req('course').default,{}),R.createElement(p.CourseProgressCard,{onContinue:()=>{}})));window.unmount=()=>root.render(null);window.publishFixture=()=>{course.modules[4].lessons[5].videoUrl='https://example.invalid/fixture.mp4'};window.mount();`});
 const cards=page.locator('.module-tabs button');await cards.first().waitFor();assert.deepEqual(await cards.locator('span').allTextContents(),['7 aulas','9 aulas','6 aulas','6 aulas']);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await cards.nth(1).click();assert.equal(await page.locator('ol li').count(),9);await page.getByRole('button',{name:'Continuação na Prática',exact:true}).click();
 await page.getByText('Em breve',{exact:true}).waitFor();assert.equal(await page.locator('.lesson-completion').count(),0);
 await page.getByRole('button',{name:'Próxima aula'}).click();assert.equal(await page.locator('.academy-lesson h2').innerText(),'Entendendo a Correção');
 await page.evaluate(()=>window.unmount());await page.locator('.module-tabs').waitFor({state:'detached'});await page.evaluate(()=>window.mount());
 await page.getByRole('button',{name:'Retomar: Entendendo a Correção'}).click();await cards.last().click();await page.evaluate(()=>{window.publishFixture();window.dispatchEvent(new Event('focus'))});await page.getByText('0 de 1 aulas publicadas concluídas',{exact:false}).waitFor();
 await page.getByRole('button',{name:'Reversão na Prática',exact:true}).click();await page.getByRole('button',{name:'Marcar como assistida'}).click();
 await page.getByText('1 de 1 aulas publicadas concluídas',{exact:false}).waitFor();assert.equal(await cards.last().locator('progress').getAttribute('value'),'1');
 assert.equal(await page.getByRole('button',{name:'Próxima aula'}).isDisabled(),true);await page.close();
}
console.log('PASS: 28 lessons, responsive banners, draft, cross-module navigation, resume, explicit completion and overview at 375/1280 px');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
