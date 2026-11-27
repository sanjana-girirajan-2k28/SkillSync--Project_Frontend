/* ---------- Demo data (replace with API calls to your FastAPI backend) ---------- */
const ALL=['Python','SQL','JavaScript','React','DSA','Machine Learning','Java','Git','HTML/CSS'];
const DEMO={skills:['Python','SQL','React','Git','DSA','Machine Learning','HTML/CSS'],
  certs:['Google Data Analytics Certificate','NPTEL: Introduction to Machine Learning'],
  projects:['Song popularity analysis (Python, SQL)','Student portal (React, HTML/CSS)'],
  exp:['Web development intern, 2 months'],
  projSk:['Python','SQL','React','HTML/CSS','Machine Learning'],certSk:['SQL','Machine Learning']};
const QB={ // [question, options, correct index, topic]
 'Python':[['What does len({1,2,2,3}) return?',['4','3','2','Error'],1,'Sets'],['Which keyword turns a function into a generator?',['return','yield','lambda','async'],1,'Generators'],['What is the output of 3 * "ab"?',['ababab','Error','ab3','6ab'],0,'Strings']],
 'SQL':[['Which clause filters rows after GROUP BY?',['WHERE','HAVING','ORDER BY','LIMIT'],1,'Aggregation'],['Which JOIN keeps all rows of the left table?',['INNER','LEFT','CROSS','NATURAL'],1,'Joins'],['Which constraint guarantees unique, non-null rows?',['UNIQUE','CHECK','PRIMARY KEY','DEFAULT'],2,'Keys']],
 'JavaScript':[['typeof null returns:',['null','object','undefined','number'],1,'Types'],['Which method transforms every array item into a new array?',['forEach','map','push','splice'],1,'Array methods'],['What does === check?',['Value only','Type only','Value and type','Reference only'],2,'Equality']],
 'React':[['Which hook stores component state?',['useRef','useState','useMemo','useId'],1,'Hooks'],['Why do list items need a key prop?',['Styling','Stable identity when diffing','Event binding','SEO'],1,'Rendering'],['Which hook runs side effects?',['useEffect','useState','useContext','useReducer'],0,'Hooks']],
 'DSA':[['Time complexity of binary search?',['O(n)','O(log n)','O(n log n)','O(1)'],1,'Searching'],['Which structure is LIFO?',['Queue','Stack','Heap','Graph'],1,'Stacks'],['Which traversal uses a queue?',['DFS','BFS','Inorder','Postorder'],1,'Graphs']],
 'Machine Learning':[['Which task is classification?',['Predicting a house price','Labelling mail as spam or not','Grouping customers','Reducing dimensions'],1,'Basics'],['High train accuracy but low test accuracy suggests:',['Underfitting','Overfitting','A good fit','Low variance'],1,'Generalisation'],['Which metric suits imbalanced classes best?',['Accuracy','F1 score','R-squared','MSE'],1,'Evaluation']]};
const JOBS=[
 {r:'Data Analyst',f:'Data & Analytics',t:['Data Analyst','Business Analyst','BI Developer'],co:{Product:['Flipkart','Swiggy','Meesho'],Service:['Deloitte','Fractal','Tiger Analytics'],Startup:['Groww','Zepto','Razorpay']},n:'Queries, dashboards and reports for business teams. Works closely with managers and product teams.',rm:'data-analyst',req:{SQL:7,Python:6,'Machine Learning':4}},
 {r:'Data Scientist',f:'AI & Machine Learning',t:['Data Scientist','Analytics Engineer','Research Associate'],co:{Product:['Amazon','Microsoft','Adobe'],Service:['Mu Sigma','LatentView','Fractal'],Startup:['Sarvam AI','Observe.AI','Wadhwani AI']},n:'Experiments, statistical models and insights. Mix of coding, analysis and presenting findings.',rm:'ai-data-scientist',req:{Python:7,'Machine Learning':7,SQL:6}},
 {r:'ML Engineer',f:'AI & Machine Learning',t:['ML Engineer','AI Engineer','Applied Scientist Intern'],co:{Product:['Google','Microsoft','Adobe'],Service:['Accenture','Capgemini','TCS Research'],Startup:['Sarvam AI','Mad Street Den','Haptik']},n:'Trains, evaluates and ships models into products. Heavier on coding and system design.',rm:'ai-engineer',req:{Python:7,'Machine Learning':7,DSA:5}},
 {r:'Frontend Developer',f:'Web Development',t:['Frontend Developer','React Developer','UI Engineer'],co:{Product:['Razorpay','Zoho','Swiggy'],Service:['Infosys','Accenture','Cognizant'],Startup:['CRED','Groww','Meesho']},n:'Builds interfaces users see. Collaborates with designers and backend developers.',rm:'frontend',req:{JavaScript:7,React:7,'HTML/CSS':6}},
 {r:'Backend Developer',f:'Web Development',t:['Backend Developer','API Engineer','Software Developer'],co:{Product:['PhonePe','Freshworks','Postman'],Service:['TCS','Cognizant','Wipro'],Startup:['Zerodha','Juspay','Zepto']},n:'Designs APIs, databases and services. Focus on reliability, speed and data handling.',rm:'backend',req:{Python:6,SQL:6,DSA:6}},
 {r:'Full Stack Developer',f:'Web Development',t:['Full Stack Developer','MERN Developer','Web Developer'],co:{Product:['Zoho','Freshworks','Atlassian'],Service:['Infosys','Mindtree','Thoughtworks'],Startup:['Groww','Cred','Chargebee']},n:'Owns features end to end, from the UI to the database. Suits people who like variety.',rm:'full-stack',req:{JavaScript:6,React:6,SQL:5,Git:5}},
 {r:'Software Engineer (SDE)',f:'Software Engineering',t:['SDE Intern','Associate Software Engineer','Graduate Engineer Trainee'],co:{Product:['Amazon','Microsoft','Adobe','Atlassian'],Service:['Infosys','Wipro','Capgemini'],Startup:['Postman','Razorpay','Swiggy']},n:'General software development. Hiring leans on data structures, problem solving and CS fundamentals.',rm:'computer-science',req:{DSA:7,Python:6,Git:5}}];
const FIELDS=[...new Set(JOBS.map(j=>j.f))];
const RES={
 'Python':[['CS50’s Introduction to Programming with Python','https://cs50.harvard.edu/python/','v'],['Python official tutorial','https://docs.python.org/3/tutorial/','r']],
 'SQL':[['SQLBolt interactive lessons','https://sqlbolt.com','h'],['HackerRank SQL practice','https://www.hackerrank.com/domains/sql','h']],
 'JavaScript':[['The Modern JavaScript Tutorial','https://javascript.info','r'],['freeCodeCamp curriculum','https://www.freecodecamp.org/learn','h']],
 'React':[['Learn React (official docs)','https://react.dev/learn','r'],['Full Stack Open, University of Helsinki','https://fullstackopen.com','v']],
 'DSA':[['NeetCode roadmap','https://neetcode.io/roadmap','v'],['LeetCode problem set','https://leetcode.com/problemset/','h']],
 'Machine Learning':[['Google Machine Learning Crash Course','https://developers.google.com/machine-learning/crash-course','v'],['scikit-learn tutorials','https://scikit-learn.org/stable/tutorial/index.html','r']],
 'Git':[['Pro Git book','https://git-scm.com/book/en/v2','r'],['Learn Git Branching','https://learngitbranching.js.org','h']],
 'HTML/CSS':[['web.dev Learn','https://web.dev/learn','r'],['Frontend Mentor challenges','https://www.frontendmentor.io','h']]};
const TIPS={
 'Python':['Practise comprehensions, OOP and file handling','PCEP / PCAP (Python Institute)','REST API with FastAPI and unit tests'],
 'SQL':['Window functions and joins on real datasets','Oracle SQL Associate or HackerRank SQL','Analytics dashboard on a public dataset'],
 'JavaScript':['Closures, promises and async/await','freeCodeCamp JS Algorithms and Data Structures','Browser game or API-driven app'],
 'React':['Hooks, routing and state management','Meta Front-End Developer certificate','Multi-page app with auth and API'],
 'DSA':['Arrays, trees and graphs: 150 curated problems','NPTEL DSA certification','Visualiser for sorting and graph algorithms'],
 'Machine Learning':['Model evaluation and feature engineering','Google ML Crash Course or Coursera ML Specialization','End-to-end classifier with a deployed demo'],
 'Git':['Branching, rebasing and pull requests','GitHub Foundations','Contribute a fix to an open-source repo'],
 'HTML/CSS':['Flexbox, grid and accessibility','freeCodeCamp Responsive Web Design','Responsive portfolio site']};

/* ---------- State ---------- */
let S={};try{S=JSON.parse(sessionStorage.getItem('ss')||'{}')}catch(e){}
const save=()=>{try{sessionStorage.setItem('ss',JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const go=h=>{location.hash='#/'+h};
const STEPS=[['upload','Upload'],['review','Review'],['test','Assess'],['results','Results'],['jobs','Matches'],['gaps','Skill gaps'],['guidance','Career guidance']];
const need={review:'ex',test:'sel',results:'rat',jobs:'rat',gaps:'rat',guidance:'rat'};
const col=v=>v>=7?'var(--ok)':v>=5?'var(--warn)':'var(--bad)';
let T=null;

/* ---------- Router ---------- */
function route(){
  let r=(location.hash.replace('#/','')||'login').split('?')[0];
  if(!S.user&&r!=='login')return go('login');
  if(need[r]&&!S[need[r]])return go('upload');
  if(T&&!T.done&&r!=='test')endTest();
  $('#nav').innerHTML=S.user?STEPS.map(([k,l])=>`<a href="#/${k}" class="${r===k?'on':''} ${need[k]&&!S[need[k]]?'off':''}">${l}</a>`).join(''):'';
  $('#who').innerHTML=S.user?`${S.user} · <a href="#/login" onclick="S={};save()" style="color:#a5b4fc">Sign out</a>`:'';
  ({login:pLogin,upload:pUpload,review:pReview,test:pTest,results:pResults,jobs:pJobs,gaps:pGaps,guidance:pGuide}[r]||pLogin)();
  scrollTo(0,0);
}
addEventListener('hashchange',route);addEventListener('load',route);

/* ---------- Pages ---------- */
function pLogin(){
  $('#app').innerHTML=`<div class="card" style="max-width:560px;margin:50px auto;text-align:center;padding:42px">
  <h1>Find out how ready you are for your first job</h1>
  <p>Upload your resume, take a short proctored assessment and get role matches with a plan to close your skill gaps.</p>
  <button class="btn" onclick="login()">Continue with Google</button>
  <p style="margin-top:16px;font-size:13px">Demo sign-in. Connect Google Identity Services here to use real accounts.</p></div>`;
}
function login(){S.user='demo.student@gmail.com';save();go('upload')}

function pUpload(){
  $('#app').innerHTML=`<h1>Upload your resume</h1><p>We read PDF, DOCX and JPG files and pull out your skills, projects, certifications and experience.</p>
  <div class="demo">Demo mode: extraction returns sample data. Wire this step to POST /api/resume on your backend.</div>
  <label class="drop card" style="display:block;cursor:pointer"><input id="f" type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" hidden onchange="analyse(this.files[0])">
  <h2>Choose a file</h2><p style="margin:0">PDF, DOCX or JPG, up to 5 MB</p></label>
  <button class="btn ghost" onclick="analyse({name:'sample.pdf',size:1})">Use sample resume</button><div id="msg"></div>`;
}
function analyse(f){
  if(!f)return;
  if(f.size>5*1024*1024)return $('#msg').innerHTML='<div class="alert" style="margin-top:14px">File is larger than 5 MB. Upload a smaller file.</div>';
  $('#app').innerHTML=`<div class="card" style="text-align:center;padding:50px"><h2>Reading ${f.name}</h2><p>Extracting skills, projects and certifications…</p></div>`;
  setTimeout(()=>{S.ex=DEMO;S.sel=DEMO.skills.filter(s=>QB[s]);delete S.rat;save();go('review')},1100);
}

function pReview(){
  const ex=S.ex,tog=s=>S.sel.includes(s);
  $('#app').innerHTML=`<h1>Review what we found</h1><p>Choose the skills you want to be assessed on. Add any we missed.</p>
  <div class="card"><h2>Skills</h2><div id="chips"></div><p style="font-size:13px;margin:6px 0 0">Skills marked “no test” are rated from your projects and certifications only.</p></div>
  <div class="grid"><div class="card"><h3>Projects</h3><ul class="l">${ex.projects.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="card"><h3>Certifications</h3><ul class="l">${ex.certs.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  <div class="card"><h3>Experience</h3><ul class="l">${ex.exp.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
  <button class="btn" id="go" onclick="go('test')">Start assessment</button>`;
  drawChips();
}
function drawChips(){
  $('#chips').innerHTML=ALL.map(s=>`<button class="chip ${S.sel.includes(s)?'sel':''}" onclick="flip('${s}')">${s}${QB[s]?'':'<span class="tag">no test</span>'}</button>`).join('');
  $('#go').disabled=!S.sel.some(s=>QB[s]);
}
function flip(s){S.sel=S.sel.includes(s)?S.sel.filter(x=>x!==s):[...S.sel,s];save();drawChips()}

/* ---------- Proctored test ---------- */
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const np=e=>e.preventDefault();
function pTest(){
  const n=S.sel.filter(s=>QB[s]).reduce((a,s)=>a+QB[s].length,0);
  $('#app').innerHTML=`<h1>Skill assessment</h1><div class="card"><h2>Before you begin</h2>
  <ul class="l"><li>${n} multiple-choice questions on your selected skills, 10 minutes in total.</li>
  <li>The test runs in full screen. Leaving the tab, window or full screen counts as a warning.</li>
  <li>Three warnings submit the test automatically. Copy, paste and right-click are disabled.</li></ul><br>
  <button class="btn" onclick="startTest()">I understand, start test</button></div>`;
}
function startTest(){
  const qs=S.sel.filter(s=>QB[s]).flatMap(s=>QB[s].map(q=>{const o=shuffle(q[1].map((t,i)=>({t,ok:i===q[2]})));return{s,q:q[0],o,topic:q[3],a:null}}));
  T={qs:shuffle(qs),i:0,t:600,warn:0,last:0,done:false,fs:false};
  try{document.documentElement.requestFullscreen().then(()=>T.fs=true).catch(()=>{})}catch(e){}
  ['copy','paste','cut','contextmenu'].forEach(e=>document.addEventListener(e,np));
  document.addEventListener('visibilitychange',vio);addEventListener('blur',vio);document.addEventListener('fullscreenchange',fsc);
  T.iv=setInterval(()=>{T.t--;const e=$('#clock');if(e)e.textContent=fmt(T.t);if(T.t<=0)submit()},1000);
  drawQ();
}
const fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
function fsc(){if(T&&!T.done&&T.fs&&!document.fullscreenElement)vio()}
function vio(){
  if(!T||T.done||Date.now()-T.last<1500)return;
  if(document.hidden||!document.hasFocus()||(T.fs&&!document.fullscreenElement)){
    T.last=Date.now();T.warn++;
    const w=$('#warn');if(w)w.innerHTML=`<div class="alert">Warning ${T.warn} of 3: stay on this screen. The test submits at 3.</div>`;
    if(T.warn>=3)submit();
  }
}
function drawQ(){
  const q=T.qs[T.i],last=T.i===T.qs.length-1;
  $('#app').innerHTML=`<div id="warn">${T.warn?`<div class="alert">Warnings: ${T.warn} of 3</div>`:''}</div>
  <div class="top"><span class="pill" style="background:var(--pri2);color:#2d27a8">${q.s}</span><span>Question ${T.i+1} of ${T.qs.length}</span><b id="clock">${fmt(T.t)}</b></div>
  <div class="card"><h2 style="margin-bottom:18px">${q.q}</h2>
  ${q.o.map((o,i)=>`<button class="opt ${q.a===i?'sel':''}" onclick="pick(${i})">${o.t}</button>`).join('')}</div>
  <div class="top"><button class="btn ghost" ${T.i?'':'disabled'} onclick="T.i--;drawQ()">Previous</button>
  ${last?`<button class="btn" onclick="submit()">Submit test</button>`:`<button class="btn" onclick="T.i++;drawQ()">Next</button>`}</div>`;
}
function pick(i){T.qs[T.i].a=i;drawQ()}
function endTest(){
  clearInterval(T.iv);T.done=true;
  ['copy','paste','cut','contextmenu'].forEach(e=>document.removeEventListener(e,np));
  document.removeEventListener('visibilitychange',vio);removeEventListener('blur',vio);document.removeEventListener('fullscreenchange',fsc);
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
}
function submit(){
  if(T.done)return;endTest();
  const sc={};
  T.qs.forEach(q=>{const x=sc[q.s]||(sc[q.s]={c:0,n:0,weak:[]});x.n++;if(q.a!==null&&q.o[q.a].ok)x.c++;else x.weak.push(q.topic)});
  /* Rating (out of 10) = 6 x test score + 2.5 if used in a project + 1.5 if certified.
     Untested skills: 1.5 base + evidence, capped at 5. */
  S.rat=S.sel.map(s=>{
    const p=S.ex.projSk.includes(s)?2.5:0,c=S.ex.certSk.includes(s)?1.5:0,t=sc[s];
    return{s,v:+(t?Math.min(10,6*t.c/t.n+p+c):Math.min(5,1.5+p+c)).toFixed(1),weak:t?[...new Set(t.weak)]:[],tested:!!t}});
  S.warn=T.warn;save();go('results');
}

/* ---------- Results, matches, gaps ---------- */
function radar(d){
  const n=d.length,c=110,R=90,pt=(i,v)=>{const a=-Math.PI/2+2*Math.PI*i/n;return[c+R*v/10*Math.cos(a),c+R*v/10*Math.sin(a)]};
  const ring=[2,4,6,8,10].map(l=>`<polygon points="${d.map((_,i)=>pt(i,l)).join(' ')}" fill="none" stroke="#dde3ea"/>`).join('');
  const lab=d.map((x,i)=>{const p=pt(i,11.8);return`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-size="10" fill="#5b6b7b">${x.s}</text>`}).join('');
  return`<svg viewBox="-30 -5 280 230" role="img" aria-label="Skill radar chart" style="width:100%;max-width:340px">${ring}<polygon points="${d.map((x,i)=>pt(i,x.v)).join(' ')}" fill="rgba(79,70,229,.2)" stroke="#4f46e5" stroke-width="2"/>${lab}</svg>`;
}
function pResults(){
  const r=S.rat,avg=r.reduce((a,x)=>a+x.v,0)/r.length;
  const imp=r.filter(x=>x.weak.length).map(x=>`<li><b>${x.s}:</b> revise ${x.weak.join(', ')}</li>`).join('')||'<li>No weak topics found in this test. Try harder questions next.</li>';
  $('#app').innerHTML=`<h1>Your skill profile</h1>${S.warn?`<div class="demo">The test recorded ${S.warn} proctoring warning(s).</div>`:''}
  <div class="grid"><div class="card" style="text-align:center"><p>Readiness score</p><div class="big" style="color:${col(avg)}">${avg.toFixed(1)}<span style="font-size:22px;color:var(--mut)">/10</span></div>
  <p style="margin-top:10px">Average across ${r.length} skills</p>${r.length>=3?radar(r):''}</div>
  <div class="card"><h2>Skill ratings</h2>${r.map(x=>`<div class="row"><span class="n">${x.s}</span><div class="bar"><i style="width:${x.v*10}%;background:${col(x.v)}"></i></div><span class="v">${x.v}</span></div>`).join('')}
  <p style="font-size:13px;margin:0">Based on test score, project use and certifications.</p></div></div>
  <div class="card"><h2>What to improve</h2><ul class="l">${imp}</ul></div>
  <button class="btn" onclick="go('jobs')">See role matches</button>`;
}
const have=s=>(S.rat.find(x=>x.s===s)||{v:0}).v;
const match=j=>Math.round(Object.entries(j.req).reduce((a,[k,v])=>a+Math.min(have(k)/v,1),0)/Object.keys(j.req).length*100);
function setF(i){S.ff=i<0?'All':FIELDS[i];save();pJobs()}
function pJobs(){
  const ff=S.ff||'All';
  const m=JOBS.map(j=>({...j,m:match(j)})).filter(j=>ff==='All'||j.f===ff).sort((a,b)=>b.m-a.m);
  $('#app').innerHTML=`<h1>Roles that fit you</h1><p>Match shows how closely your ratings meet each role’s required levels.</p>
  <div class="demo">Demo role data. Companies are examples of employers that hire for each role, not confirmed openings.</div>
  <div style="margin-bottom:12px">${['All',...FIELDS].map((f,i)=>`<button class="chip ${f===ff?'sel':''}" onclick="setF(${i-1})">${f}</button>`).join('')}</div>
  ${m.map(j=>`<div class="card"><div class="top"><div><h2>${j.r}</h2><p style="margin:0">Field: ${j.f}</p></div>
  <span class="pill" style="background:${col(j.m/10)};color:#fff;font-size:16px">${j.m}% match</span></div>
  <div class="bar" style="margin-bottom:14px"><i style="width:${j.m}%;background:${col(j.m/10)}"></i></div>
  <p><b>What the work is like:</b> ${j.n}</p>
  <p style="margin-bottom:6px"><b>Job titles to search:</b></p>${j.t.map(x=>`<span class="chip" style="cursor:default">${x}</span>`).join('')}
  <p style="margin:8px 0 6px"><b>Companies by type:</b></p>${Object.entries(j.co).map(([k,v])=>`<p style="margin:0 0 4px">${k}: ${v.join(', ')}</p>`).join('')}
  <p style="margin:12px 0 6px"><b>Your skills against requirements:</b></p>
  ${Object.entries(j.req).map(([k,v])=>`<span class="chip ${have(k)>=v?'sel':''}" style="cursor:default">${k}: ${have(k)}/${v}</span>`).join('')}
  <div style="margin-top:8px"><button class="btn ghost" onclick="S.role='${j.r}';save();go('gaps')">Close the gaps</button> <button class="btn" onclick="S.g=Object.assign(S.g||{},{role:'${j.r}'});save();go('guidance')">Plan my roadmap</button></div></div>`).join('')}`;
}
function pGaps(){
  const j=JOBS.find(x=>x.r===S.role)||JOBS[0];
  const gaps=Object.entries(j.req).filter(([k,v])=>have(k)<v);
  $('#app').innerHTML=`<h1>Skill gaps</h1><div class="top"><div><p style="margin:0">Target role</p>
  <select id="rs" onchange="S.role=this.value;save();pGaps()" aria-label="Target role">${JOBS.map(x=>`<option ${x.r===j.r?'selected':''}>${x.r}</option>`).join('')}</select></div></div>
  ${gaps.length?gaps.map(([k,v])=>{const t=TIPS[k];return`<div class="card"><div class="top"><h2 style="margin:0">${k}</h2><span class="pill" style="background:#fff6e0;color:#7a5410">${have(k)} now, ${v} needed</span></div>
  <div class="grid"><div><h3>Learn</h3><p>${t[0]}</p></div><div><h3>Certify</h3><p>${t[1]}</p></div><div><h3>Build</h3><p>${t[2]}</p></div></div></div>`}).join('')
  :`<div class="card"><h2>No gaps for this role</h2><p>Your ratings meet every requirement. Pick another role or retake the test with more skills.</p></div>`}
  <button class="btn" onclick="S.g=Object.assign(S.g||{},{role:'${j.r}'});save();go('guidance')">Plan my roadmap</button> <button class="btn ghost" onclick="go('review')">Retake with more skills</button>`;
}

/* ---------- Career guidance ---------- */
const TYPES=['Product','Service','Startup'],NAT=['Remote','Hybrid','On-site'],GOALS=['Internship','Full-time placement','Higher studies'];
const STY=[['v','Video courses'],['r','Reading and docs'],['h','Hands-on practice']];
const gs=(k,v)=>{S.g[k]=v;save();pGuide()};
const gt=(k,v)=>{const a=S.g[k];S.g[k]=a.includes(v)?a.filter(x=>x!==v):[...a,v];save();pGuide()};
const ch=(on,fn,l)=>`<button class="chip ${on?'sel':''}" onclick="${fn}">${l}</button>`;
function pGuide(){
  S.g=Object.assign({role:JOBS[0].r,types:[],nature:[],goal:'Internship',months:6,hours:10,style:'h',city:''},S.g||{});
  const g=S.g;
  $('#app').innerHTML=`<h1>Career guidance</h1><p>Answer a few questions and get a phased roadmap with courses and resources.</p>
  <div class="card">
  <h3>Desired role</h3><select aria-label="Desired role" onchange="gs('role',this.value)">${JOBS.map(x=>`<option ${x.r===g.role?'selected':''}>${x.r}</option>`).join('')}</select>
  <h3 style="margin-top:18px">What are you aiming for?</h3>${GOALS.map(x=>ch(g.goal===x,`gs('goal','${x}')`,x)).join('')}
  <h3 style="margin-top:12px">Company types you prefer</h3>${TYPES.map(x=>ch(g.types.includes(x),`gt('types','${x}')`,x)).join('')}
  <h3 style="margin-top:12px">Work nature</h3>${NAT.map(x=>ch(g.nature.includes(x),`gt('nature','${x}')`,x)).join('')}
  <h3 style="margin-top:12px">Time to get ready</h3>${[3,6,9,12].map(x=>ch(g.months===x,`gs('months',${x})`,x+' months')).join('')}
  <h3 style="margin-top:12px">Hours you can study each week</h3>${[5,10,20].map(x=>ch(g.hours===x,`gs('hours',${x})`,x+' hours')).join('')}
  <h3 style="margin-top:12px">How you learn best</h3>${STY.map(x=>ch(g.style===x[0],`gs('style','${x[0]}')`,x[1])).join('')}
  <h3 style="margin-top:12px">Preferred city (optional)</h3><input type="text" value="${g.city}" placeholder="For example, Bengaluru" aria-label="Preferred city" onchange="S.g.city=this.value;save()">
  <div style="margin-top:18px"><button class="btn" onclick="S.gen=1;save();pGuide();$('#plan').scrollIntoView({behavior:'smooth'})">Build my roadmap</button></div></div>${S.gen?roadmap():''}`;
}
function roadmap(){
  const g=S.g,j=JOBS.find(x=>x.r===g.role)||JOBS[0],w=g.months*4;
  const gaps=Object.entries(j.req).map(([k,v])=>({k,v,d:v-have(k)})).filter(x=>x.d>0).sort((a,b)=>b.d-a.d);
  const focus=(gaps.length?gaps:Object.entries(j.req).map(([k,v])=>({k,v,d:0}))).slice(0,3);
  const a=Math.max(2,Math.round(w*.35)),b=Math.max(2,Math.round(w*.3)),c=Math.max(2,Math.round(w*.2)),d=Math.max(1,w-a-b-c);
  let st=0;const span=n=>{const t=`Weeks ${st+1} to ${st+n}`;st+=n;return t};
  const L=(t,u)=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`;
  const res=k=>RES[k].slice().sort((x,y)=>(y[2]===g.style)-(x[2]===g.style)).map(x=>L(x[0],x[1])).join('');
  const ph=(t,n,body)=>`<div class="card"><div class="top"><h2 style="margin:0">${t}</h2><span class="pill" style="background:var(--pri2);color:#2d27a8">${span(n)}</span></div>${body}</div>`;
  const kw=j.t[0]+(g.goal==='Internship'?' intern':''),wt={Remote:2,'On-site':1,Hybrid:3},wf=g.nature.map(x=>wt[x]).join('%2C');
  const li=`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(kw)}${g.city?'&location='+encodeURIComponent(g.city):''}${wf?'&f_WT='+wf:''}`;
  const types=g.types.length?g.types:TYPES;
  const p1=ph('Build the foundations',a,focus.map(x=>`<h3>${x.k}${x.d?` <span class="tag">now ${have(x.k)}, target ${x.v}</span>`:''}</h3><ul class="l">${res(x.k)}<li>Certification to consider: ${TIPS[x.k][1]}</li></ul>`).join('<br>')+`<p style="margin-top:10px">Role map: <a href="https://roadmap.sh/${j.rm}" target="_blank" rel="noopener">roadmap.sh/${j.rm}</a></p>`);
  const p2=ph('Build proof with projects',b,`<ul class="l">${focus.map(x=>`<li>${TIPS[x.k][2]}</li>`).join('')}<li>Capstone: a ${j.t[0]} portfolio project that combines ${Object.keys(j.req).join(', ')}. Host it on GitHub with a clear README and screenshots.</li></ul><p style="margin-top:10px">Enter a hackathon to practise teamwork: <a href="https://devpost.com" target="_blank" rel="noopener">Devpost</a></p>`);
  const p3=g.goal==='Higher studies'?ph('Research and exam preparation',c,`<ul class="l">${L('NPTEL advanced courses','https://nptel.ac.in')}${L('GRE preparation, ETS','https://www.ets.org/gre.html')}<li>Write a short project report with problem, method and results. It strengthens a statement of purpose.</li></ul>`)
   :ph('Interview preparation',c,`<ul class="l">${res('DSA')}<li>Revise DBMS, operating systems and networks. Practise explaining each project in two minutes.</li><li>Run mock interviews with classmates and refine your resume with measurable results.</li></ul>`);
  const p4=ph('Apply and network',d,`<ul class="l">${L(`Search ${kw} on LinkedIn${g.nature.length?` (${g.nature.join(', ')})`:''}`,li)}${g.goal==='Internship'?L('Internshala internships','https://internshala.com'):L('Unstop jobs and challenges','https://unstop.com')}${types.includes('Startup')?L('Wellfound startup jobs','https://wellfound.com'):''}</ul>
   <p style="margin:10px 0 4px"><b>Target companies:</b></p>${types.map(t=>`<p style="margin:0 0 4px">${t}: ${j.co[t].join(', ')}</p>`).join('')}`);
  return`<div id="plan"><div class="card" style="background:var(--ink);color:#fff;border:0"><h2>Roadmap for ${j.r}</h2>
  <p style="color:#c5d0dc;margin:0">${j.f} · ${w} weeks · about ${g.hours} hours a week (${w*g.hours} hours in total) · goal: ${g.goal}. Current match: ${match(j)}%.</p></div>${p1}${p2}${p3}${p4}
  <p style="font-size:13px">Links open external sites. Course availability and company hiring change, so confirm details on each site.</p></div>`;
}
