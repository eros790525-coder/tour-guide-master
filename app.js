/* Tour Guide Master — app (React 18 + htm, 빌드 불필요) */
{
const {useState,useEffect,useMemo,useRef,useContext,createContext}=React;
const html=htm.bind(React.createElement);
const D=window.TGM_DATA;
const SUBJ=D.subjects, SB=Object.fromEntries(SUBJ.map(s=>[s.id,s]));
const LS='tgm-state-v1';
const pad=n=>String(n).padStart(2,'0');
const dkey=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(s,n)=>{const d=pD(s);d.setDate(d.getDate()+n);return dkey(d)};
const diffD=(a,b)=>Math.round((pD(a)-pD(b))/864e5);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(a,b)=>b?Math.round(a/b*100):0;
const IV=[0,1,2,4,7,15,30];
const NUM=['①','②','③','④'];
const PLANS={30:{hist:10,other:5,voc:10,iv:1},60:{hist:15,other:10,voc:20,iv:2},90:{hist:20,other:15,voc:30,iv:3}};
const LV={basic:'초급',inter:'중급',adv:'고급'};
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}};
const fmtMin=m=>{m=Math.round(m);return m>=60?Math.floor(m/60)+'시간 '+(m%60)+'분':m+'분'};

/* ---------- state ---------- */
const blank=()=>({v:1,examDate:D.meta.examDate,plan:60,theme:'auto',q:{},cards:{},days:{},iv:{},custom:[],hidden:[],mocks:[],updatedAt:0});
const loadLocal=()=>{try{const s=JSON.parse(localStorage.getItem(LS)||'null');if(s&&s.v===1)return {...blank(),...s}}catch(e){}return blank()};
const saveLocal=s=>{try{localStorage.setItem(LS,JSON.stringify(s));return true}catch(e){return false}};
const EMPTY_DAY={min:0,q:0,c:0,sub:{},voc:0,iv:0};
const today=n=>n.days[dkey()]||(n.days[dkey()]={min:0,q:0,c:0,sub:{},voc:0,iv:0});
const dayOf=(st,k=dkey())=>st.days[k]||EMPTY_DAY;
function recordAnswer(n,q,ok){
  const r=n.q[q.id]||(n.q[q.id]={a:0,c:0});
  r.a++;if(ok)r.c++;r.last=dkey();
  if(!ok){r.wrong=true;r.fix=0;r.box=1;r.due=addD(dkey(),1)}
  else{if(r.wrong){r.fix=(r.fix||0)+1;if(r.fix>=2){r.wrong=false;r.solved=dkey()}}r.box=Math.min((r.box||0)+1,6);r.due=addD(dkey(),IV[r.box])}
  const d=today(n);d.q++;if(ok)d.c++;const s=d.sub[q.subject]||(d.sub[q.subject]=[0,0]);s[0]++;if(ok)s[1]++;
}
function reviewCard(n,id,ok,isVoc){
  const r=n.cards[id]||(n.cards[id]={box:0,a:0,c:0});
  r.a++;if(ok){r.c++;r.box=Math.min(r.box+1,6)}else r.box=1;
  r.due=addD(dkey(),ok?IV[r.box]:0);r.last=dkey();
  if(isVoc)today(n).voc++;
}
const cardDue=(st,id)=>{const r=st.cards[id];return !r||!r.due||r.due<=dkey()};
const allQs=st=>[...D.questions.filter(q=>!st.hidden.includes(q.id)),...st.custom];
const unitOf=q=>{const u=D.units.find(u=>u.subject===q.subject&&(u.id===q.unit||u.title===q.unit));return u?u.id:q.subject+'-etc'};
const unitTitle=id=>{const u=D.units.find(u=>u.id===id);return u?u.title:'기타 (직접 추가)'};
const unitsFor=(sid,qs)=>{const us=D.units.filter(u=>u.subject===sid);if(qs.some(q=>q.subject===sid&&unitOf(q)===sid+'-etc'))us.push({id:sid+'-etc',subject:sid,title:'기타 (직접 추가)',notes:[]});return us};
function pick(st,pool,n){const t=dkey(),g=[[],[],[],[]];for(const q of pool){const r=st.q[q.id];if(r&&r.wrong)g[0].push(q);else if(r&&r.due&&r.due<=t)g[1].push(q);else if(!r)g[2].push(q);else g[3].push(q)}return g.flatMap(shuffle).slice(0,n)}
function unitStats(st,qs){const m={};for(const q of qs){const u=unitOf(q);const s=m[u]||(m[u]={a:0,c:0,n:0,m:0});s.n++;const r=st.q[q.id];if(r){s.a+=r.a;s.c+=r.c;if(r.c>0&&!r.wrong)s.m++}}return m}
function weakUnits(st,qs){return Object.entries(unitStats(st,qs)).filter(([,s])=>s.a>=3).map(([id,s])=>({id,...s,acc:s.c/s.a})).filter(x=>x.acc<.7).sort((a,b)=>a.acc-b.acc)}
function subjStat(st,qs,sid){let a=0,c=0,n=0,m=0;for(const q of qs)if(q.subject===sid){n++;const r=st.q[q.id];if(r){a+=r.a;c+=r.c;if(r.c>0&&!r.wrong)m++}}return {a,c,n,m,acc:a?c/a:null}}
const active=d=>d&&(d.q||d.voc||d.iv||d.min>=5);
function streak(st){let k=dkey();if(!active(st.days[k]))k=addD(k,-1);let n=0;while(active(st.days[k])){n++;k=addD(k,-1)}return n}
function bestStreak(st){const ks=Object.keys(st.days).filter(k=>active(st.days[k])).sort();let b=0,c=0,p=null;for(const k of ks){c=p&&diffD(k,p)===1?c+1:1;b=Math.max(b,c);p=k}return b}

/* ---------- platform (Claude artifact capabilities, all optional) ---------- */
const cap=name=>{try{const c=window.claude;return c&&c.use?c.use(name).catch(()=>null):Promise.resolve(null)}catch(e){return Promise.resolve(null)}};
const capFast=(name,ms=1500)=>Promise.race([cap(name),new Promise(r=>setTimeout(()=>r(null),ms))]);
let ttsP=null;const getTts=()=>ttsP||(ttsP=cap('tts'));
async function speak(text){
  const t=await Promise.race([getTts(),new Promise(r=>setTimeout(()=>r(null),800))]);
  if(t){try{await t.speak(text,{language:'en'});return}catch(e){if(e&&e.code!=='not_granted'&&e.code!=='unavailable')return}}
  if('speechSynthesis' in window){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
}
const sync={ref:null,ready:false,timer:0,busy:false,pending:null,status:'local',subs:new Set(),
  set(s){this.status=s;this.subs.forEach(f=>f(s))},
  push(st){if(!this.ref||!this.ready)return;this.pending=st;clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),4000)},
  async flush(){if(this.busy||!this.pending)return;this.busy=true;const s=this.pending;this.pending=null;this.set('saving');
    try{await this.ref.set({json:JSON.stringify(s),updatedAt:s.updatedAt||Date.now()});this.set('saved')}catch(e){this.set('error')}
    this.busy=false;if(this.pending)this.flush()}};

/* ---------- files ---------- */
function csvParse(t){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}else if(ch==='"')q=true;else if(ch===','){row.push(f);f=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=ch}if(f!==''||row.length){row.push(f);rows.push(row)}return rows.filter(r=>r.some(x=>x.trim()!==''))}
const csvCell=v=>{v=v==null?'':String(v);return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const toCsv=rows=>'﻿'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
const CSV_HEAD=['subject','unit','source','year','round','question','choice1','choice2','choice3','choice4','answer','explanation'];
const SUBJ_ALIAS=Object.fromEntries(SUBJ.flatMap(s=>[[s.id,s.id],[s.name,s.id]]));
function csvToQuestions(text){
  const rows=csvParse(text.replace(/^﻿/,''));if(!rows.length)return {qs:[],errs:['빈 파일입니다']};
  let start=0;if(rows[0][0]&&rows[0][0].trim().toLowerCase()==='subject')start=1;
  const qs=[],errs=[];
  rows.slice(start).forEach((r,i)=>{const [sub,unit,src,year,round,q,c1,c2,c3,c4,ans,exp]=r.map(x=>(x||'').trim());const sid=SUBJ_ALIAS[sub];const a=Number(ans);
    if(!sid||!q||!c1||!c2||!c3||!c4||!(a>=1&&a<=4)){errs.push((i+start+1)+'행: 과목·문제·보기 4개·정답(1~4)을 확인하세요');return}
    const past=/^(past|기출)$/i.test(src);
    if(past&&!year){errs.push((i+start+1)+'행: 기출문제는 연도가 필요합니다');return}
    qs.push({id:'u-'+Date.now().toString(36)+'-'+i+Math.random().toString(36).slice(2,6),subject:sid,unit:unit||'',source:past?'past':'ai',year:past?Number(year)||year:'',round:round||'',q,c:[c1,c2,c3,c4],answer:a,exp:exp||''})});
  return {qs,errs};
}
async function saveFile(filename,data,ctx){
  const dl=await capFast('downloads');
  if(dl){try{await dl.save({filename,data});ctx.say('파일을 저장했습니다');return}catch(e){if(e&&e.code==='declined'){ctx.say('저장을 취소했습니다');return}}}
  ctx.setModal({title:filename,text:data});
}

/* ---------- ui atoms ---------- */
const Ctx=createContext(null);const useApp=()=>useContext(Ctx);
const P={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',book:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',note:'M6 3h9l4 4v14H6zM9.5 11.5l5 5M14.5 11.5l-5 5',chart:'M4 20V11M10 20V5M16 20v-6M21 20H3',abc:'M3 6h18v12H3zM7 10h10M7 14h6',gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',flame:'M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.6 1.6-4 2.2-6.2C10.6 8 12 9.6 12 12',spk:'M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',back:'M15 5l-7 7 7 7',check:'M5 12.5l4.5 4.5L19 7',x:'M6 6l12 12M18 6L6 18',sun:'M12 4V2M12 22v-2M4 12H2M22 12h-2M5.6 5.6L4.2 4.2M19.8 19.8l-1.4-1.4M5.6 18.4l-1.4 1.4M19.8 4.2l-1.4 1.4M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',moon:'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',auto:'M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18',plus:'M12 5v14M5 12h14',spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',clock:'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'};
const Icon=({n,s=22})=>html`<svg width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n]}/></svg>`;
const Bar=({v,c})=>html`<div className="bar"><i style=${{width:Math.max(0,Math.min(100,v))+'%',...(c?{'--c':c}:{})}}></i></div>`;
const Src=({q})=>q.source==='past'?html`<span className="pill past">기출 ${q.year}${q.round?' '+q.round:''}</span>`:html`<span className="pill ai">AI 예상문제</span>`;
const Spk=({t,label})=>html`<button className="ibtn" style=${{width:40,height:40}} onClick=${e=>{e.stopPropagation();speak(t)}} aria-label=${label||'영어 음성 듣기'} title="음성 듣기"><${Icon} n="spk" s=${19}/></button>`;
const Seg=({v,set,opts})=>html`<div className="seg" role="tablist">${opts.map(([k,l])=>html`<button key=${k} role="tab" aria-selected=${v===k} className=${v===k?'on':''} onClick=${()=>set(k)}>${l}</button>`)}</div>`;
const Back=({onClick,label='뒤로'})=>html`<button className="btn ghost sm" onClick=${onClick}><${Icon} n="back" s=${18}/>${label}</button>`;
function Cols({data,fmt=v=>v,color}){const max=Math.max(1,...data.map(d=>d.v));
  return html`<div className="cols">${data.map((d,i)=>html`<div className="col" key=${i} title=${d.l+': '+fmt(d.v)}><em>${d.v?fmt(d.v):''}</em><i className=${d.v?'':'z'} style=${{height:(d.v?Math.max(4,d.v/max*100):3)+'%',background:d.v?(color||'var(--em)'):undefined}}></i><span>${d.l}</span></div>`)}</div>`}

/* ---------- app ---------- */
const ROUTES=[['home','홈','home'],['study','필기 학습','book'],['interview','영어 면접','mic'],['vocab','단어장','abc'],['wrong','오답노트','note'],['stats','학습 통계','chart'],['data','설정·백업','gear']];
const TAB=['home','study','interview','wrong','stats'];
const readHash=()=>{const h=location.hash.slice(1);return ROUTES.some(r=>r[0]===h)?h:'home'};

function App(){
  const [st,setSt]=useState(loadLocal);
  const [route,setRoute]=useState(readHash);
  const [run,setRun]=useState(null);
  const [modal,setModal]=useState(null);
  const [toast,setToast]=useState(null);
  const [ai,setAi]=useState(null);
  const [cloud,setCloud]=useState('local');
  const [studySub,setStudySub]=useState('history');
  const tRef=useRef(0);
  const mut=fn=>setSt(s=>{const n=JSON.parse(JSON.stringify(s));fn(n);n.updatedAt=Date.now();return n});
  const say=m=>{setToast(m);clearTimeout(tRef.current);tRef.current=setTimeout(()=>setToast(null),2400)};
  const ask=(title,body,onOk,ok='확인',danger)=>setModal({title,body,onOk,ok,danger});
  const go=r=>{if(location.hash.slice(1)!==r)location.hash=r;setRoute(r);window.scrollTo(0,0)};
  useEffect(()=>{saveLocal(st);sync.push(st)},[st]);
  useEffect(()=>{const f=()=>setRoute(readHash());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
  useEffect(()=>{document.documentElement.style.colorScheme=st.theme==='auto'?'':st.theme},[st.theme]);
  useEffect(()=>{ // study timer: counts minutes while the page is visible and in use
    let last=Date.now();const on=()=>{last=Date.now()};const ev=['pointerdown','keydown','scroll','input'];ev.forEach(e=>addEventListener(e,on,{passive:true}));
    const iv=setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-last<120000)mut(n=>{const d=today(n);d.min=Math.round((d.min+.5)*10)/10})},30000);
    return()=>{clearInterval(iv);ev.forEach(e=>removeEventListener(e,on))}},[]);
  useEffect(()=>{let dead=false;sync.subs.add(setCloud);getTts();
    cap('sample').then(s=>{if(s&&!dead)setAi(()=>s)});
    (async()=>{try{const [db,user]=await Promise.all([cap('db'),cap('user')]);if(!db||!user||dead)return;const id=await user.id();if(!id)return;
      const ref=db.doc('data/users/'+id+'/state');sync.ref=ref;sync.set('loading');
      const to=setTimeout(()=>{if(!sync.ready)sync.set('error')},10000);
      const snap=await ref.get();clearTimeout(to);
      if(snap.exists){try{const remote=JSON.parse(snap.data().json);if(remote&&remote.v===1)setSt(cur=>(remote.updatedAt||0)>(cur.updatedAt||0)?{...blank(),...remote}:cur)}catch(e){}}
      sync.ready=true;sync.set('saved');setSt(cur=>{sync.push(cur);return cur});
    }catch(e){sync.set('error')}})();
    return()=>{dead=true;sync.subs.delete(setCloud)}},[]);
  const qs=useMemo(()=>allQs(st),[st.custom,st.hidden]);
  const qMap=useMemo(()=>Object.fromEntries(qs.map(q=>[q.id,q])),[qs]);
  const startQuiz=(list,title)=>{if(!list.length){say('풀 수 있는 문제가 없습니다');return}setRun({kind:'quiz',ids:list.map(q=>q.id),title})};
  const startMock=(list,min,title)=>{if(!list.length){say('문제가 없습니다');return}setRun({kind:'mock',ids:list.map(q=>q.id),min,title})};
  const ctx={st,mut,go,say,ask,setModal,qs,qMap,startQuiz,startMock,ai,cloud,studySub,setStudySub,route};
  const dd=diffD(st.examDate,dkey());const sk=streak(st);
  const Page={home:Home,study:Study,interview:Interview,vocab:Vocab,wrong:Wrong,stats:Stats,data:DataPage}[route];
  const nextTheme={auto:'light',light:'dark',dark:'auto'}[st.theme];
  return html`<${Ctx.Provider} value=${ctx}>
  <div className="shell">
    <aside className="side">
      <div className="brand"><i><${Icon} n="spark" s=${20}/></i>Tour Guide Master</div>
      ${ROUTES.map(([k,l,ic])=>html`<button key=${k} className=${'nav'+(route===k?' on':'')} onClick=${()=>go(k)} aria-current=${route===k?'page':undefined}><${Icon} n=${ic}/>${l}</button>`)}
      <div className="foot">2027 영어 관광통역안내사<br/>합격을 향해 매일 조금씩</div>
    </aside>
    <main className="main">
      <div className="top">
        <span className="ttl">${ROUTES.find(r=>r[0]===route)[1]}</span>
        <span className="chip dd" title=${'시험일 '+st.examDate}>${dd>0?'D-'+dd:dd===0?'D-Day':'시험 종료'}</span>
        <span className="chip fire" title="연속 학습일"><${Icon} n="flame" s=${18}/>${sk}일</span>
        <button className="ibtn mob" onClick=${()=>go('vocab')} aria-label="단어장"><${Icon} n="abc"/></button>
        <button className="ibtn mob" onClick=${()=>go('data')} aria-label="설정·백업"><${Icon} n="gear"/></button>
        <button className="ibtn" onClick=${()=>mut(n=>{n.theme=nextTheme})} aria-label=${'화면 모드: '+{auto:'시스템',light:'라이트',dark:'다크'}[st.theme]} title=${'화면 모드: '+{auto:'시스템',light:'라이트',dark:'다크'}[st.theme]}><${Icon} n=${st.theme==='auto'?'auto':st.theme==='light'?'sun':'moon'}/></button>
      </div>
      <div className="page"><${Page} key=${route}/></div>
    </main>
    <nav className="tabbar">${TAB.map(k=>{const r=ROUTES.find(x=>x[0]===k);return html`<button key=${k} className=${route===k?'on':''} onClick=${()=>go(k)}><${Icon} n=${r[2]}/>${r[1].replace(' 학습','').replace('영어 ','').replace('학습 ','')}</button>`})}</nav>
  </div>
  ${run&&html`<div className="overlay">${run.kind==='quiz'?html`<${Quiz} ...${run} onClose=${()=>setRun(null)}/>`:html`<${Mock} ...${run} onClose=${()=>setRun(null)}/>`}</div>`}
  ${modal&&html`<${Modal} m=${modal} close=${()=>setModal(null)}/>`}
  ${toast&&html`<div className="toast" role="status">${toast}</div>`}
  <//>`;
}

function Modal({m,close}){
  const [copied,setCopied]=useState(false);
  const copy=async()=>{try{await navigator.clipboard.writeText(m.text);setCopied(true)}catch(e){setCopied('fail')}};
  return html`<div className="modal" onClick=${e=>{if(e.target===e.currentTarget)close()}}><div role="dialog" aria-modal="true" aria-label=${m.title}>
    <h2>${m.title}</h2>
    ${m.body&&html`<div>${m.body}</div>`}
    ${m.text!=null&&html`<p className="mut" style=${{margin:0}}>이 화면에서는 파일을 바로 저장할 수 없어 내용을 표시합니다. 복사해서 메모장 등에 붙여 넣고 파일로 저장하세요.</p><textarea readOnly value=${m.text} style=${{minHeight:220,fontFamily:'ui-monospace,Consolas,monospace',fontSize:13}}></textarea>`}
    <div className="row" style=${{justifyContent:'flex-end'}}>
      ${m.text!=null&&html`<button className="btn navy" onClick=${copy}>${copied===true?'복사했습니다':copied==='fail'?'직접 선택해 복사하세요':'전체 복사'}</button>`}
      ${m.onOk?html`<button className="btn ghost" onClick=${close}>취소</button><button className=${'btn'+(m.danger?' red':'')} onClick=${()=>{m.onOk();close()}}>${m.ok}</button>`:html`<button className="btn ghost" onClick=${close}>닫기</button>`}
    </div></div></div>`;
}

/* ---------- home ---------- */
function Home(){
  const {st,mut,go,qs,startQuiz,startMock,setStudySub}=useApp();
  const dd=diffD(st.examDate,dkey());const d=dayOf(st);const P_=PLANS[st.plan];
  const hist=(d.sub.history||[0])[0];const other=['resource','law','intro'].reduce((a,s)=>a+((d.sub[s]||[0])[0]),0);
  const tasks=[
    {k:'h',l:'국사 문제 '+P_.hist+'개',done:hist,goal:P_.hist,act:()=>startQuiz(pick(st,qs.filter(q=>q.subject==='history'),P_.hist),'오늘의 국사')},
    {k:'o',l:'관광자원·법규·개론 '+P_.other+'개',done:other,goal:P_.other,act:()=>startQuiz(pick(st,qs.filter(q=>q.subject!=='history'),P_.other),'오늘의 3과목')},
    {k:'v',l:'영어 단어 '+P_.voc+'개 복습',done:d.voc,goal:P_.voc,act:()=>go('vocab')},
    {k:'i',l:'면접 답변 '+P_.iv+'개 연습',done:d.iv,goal:P_.iv,act:()=>go('interview')}];
  const prog=Math.round(tasks.reduce((a,t)=>a+Math.min(1,t.done/t.goal),0)/tasks.length*100);
  const week=[...Array(7)].map((_,i)=>{const k=addD(dkey(),i-6);const x=dayOf(st,k);return {l:i===6?'오늘':'일월화수목금토'[pD(k).getDay()],v:Math.round(x.min)}});
  const weak=weakUnits(st,qs).slice(0,3);
  const wrongN=qs.filter(q=>st.q[q.id]&&st.q[q.id].wrong).length;
  const dueV=D.vocab.filter(v=>cardDue(st,v.id)).length;
  const lastMock=st.mocks[st.mocks.length-1];
  const mini=()=>startMock(mockSet(qs,20),20,'미니 모의고사');
  return html`<div className="grid">
    <section className="card hero c8">
      <div className="ring" style=${{'--p':prog}}><div><span><b>${prog}%</b><br/><small style=${{color:'#b8c9dc'}}>오늘 달성</small></span></div></div>
      <div className="stack" style=${{gap:8}}>
        <div className="sub">2027 영어 관광통역안내사 필기까지</div>
        <div className="big">${dd>0?'D-'+dd:dd===0?'D-Day':'시험 종료'}</div>
        <div className="sub">시험일 ${st.examDate} · 오늘 ${fmtMin(d.min)} / 목표 ${st.plan}분 공부</div>
        <div className="note">${D.meta.examDateNote} <a href="#data" style=${{color:'#6ee7b7'}} onClick=${e=>{e.preventDefault();go('data')}}>시험일 바꾸기</a></div>
      </div>
    </section>
    <section className="card c4">
      <div className="hd"><h2>하루 학습 계획</h2></div>
      <${Seg} v=${String(st.plan)} set=${v=>mut(n=>{n.plan=Number(v)})} opts=${[['30','30분'],['60','60분'],['90','90분']]}/>
      <p className="mut" style=${{marginBottom:0}}>출퇴근·점심시간에 나눠서 해도 됩니다. 계획을 바꾸면 오늘의 할 일 분량이 바로 바뀝니다.</p>
    </section>
    <section className="card c7">
      <div className="hd"><h2>오늘의 할 일</h2><span className="pill">${tasks.filter(t=>t.done>=t.goal).length}/${tasks.length} 완료</span></div>
      ${tasks.map(t=>{const ok=t.done>=t.goal;return html`<div className="task" key=${t.k}>
        <span className=${'tick'+(ok?' on':'')}>${ok&&html`<${Icon} n="check" s=${16}/>`}</span>
        <div className="stack" style=${{gap:6}}><b>${t.l}</b><${Bar} v=${pct(t.done,t.goal)}/><small>${Math.min(t.done,t.goal)} / ${t.goal}</small></div>
        <button className=${'btn sm'+(ok?' ghost':'')} onClick=${t.act}>${ok?'더 하기':'시작'}</button></div>`})}
    </section>
    <section className="card c5">
      <div className="hd"><h2>이번 주 학습 시간</h2><small>분</small></div>
      <${Cols} data=${week}/>
    </section>
    ${SUBJ.map(s=>{const x=subjStat(st,qs,s.id);return html`<button key=${s.id} className="card c3 sbtn" style=${{'--c':s.color,textAlign:'left'}} onClick=${()=>{setStudySub(s.id);go('study')}}>
      <div className="row" style=${{justifyContent:'space-between',width:'100%'}}><b>${s.name}</b><span className="pill">${s.weight}%</span></div>
      <${Bar} v=${pct(x.m,x.n)} c=${s.color}/>
      <small>정복 ${x.m}/${x.n}문제 · 정답률 ${x.acc==null?'—':Math.round(x.acc*100)+'%'}</small></button>`})}
    <section className="card c4">
      <div className="hd"><h2>복습 대기</h2></div>
      <div className="stack">
        <button className="btn red full" disabled=${!wrongN} onClick=${()=>startQuiz(shuffle(qs.filter(q=>st.q[q.id]&&st.q[q.id].wrong)),'오답 다시 풀기')}>오답 ${wrongN}문제 다시 풀기</button>
        <button className="btn navy full" onClick=${()=>go('vocab')}>오늘 복습할 단어 ${dueV}개</button>
      </div>
    </section>
    <section className="card c4">
      <div className="hd"><h2>취약 단원</h2></div>
      ${weak.length?html`<div className="stack">${weak.map(w=>html`<div key=${w.id} className="row" style=${{justifyContent:'space-between'}}><span>${unitTitle(w.id)}</span><b style=${{color:'var(--cot)'}}>${Math.round(w.acc*100)}%</b></div>`)}
        <button className="btn full" onClick=${()=>startQuiz(pick(st,qs.filter(q=>weak.some(w=>w.id===unitOf(q))),15),'취약 단원 집중')}>취약 단원 반복 학습</button></div>`
        :html`<p className="mut">단원별로 3번 이상 풀면 정답률 70% 미만인 단원을 자동으로 찾아 드립니다.</p>`}
    </section>
    <section className="card c4">
      <div className="hd"><h2>실전 모의고사</h2></div>
      <p className="mut" style=${{marginTop:0}}>${lastMock?'최근 '+lastMock.date+' · 환산 '+lastMock.total+'점 · '+(lastMock.pass?'합격권':'불합격권'):'과목 비율(40·20·20·20)대로 출제하고 자동 채점합니다.'}</p>
      <button className="btn navy full" onClick=${mini}>미니 모의고사 20문항</button>
    </section>
  </div>`;
}
function mockSet(qs,n){const out=[];for(const s of SUBJ){const k=Math.round(n*s.weight/100);out.push(...shuffle(qs.filter(q=>q.subject===s.id)).slice(0,k))}return out}

/* ---------- study ---------- */
function Study(){
  const {st,qs,studySub:sid,setStudySub,startQuiz,startMock}=useApp();
  const [tab,setTab]=useState('path');const [unit,setUnit]=useState(null);
  if(unit)return html`<${UnitView} uid=${unit} back=${()=>setUnit(null)}/>`;
  const s=SB[sid];const units=unitsFor(sid,qs);const us=unitStats(st,qs.filter(q=>q.subject===sid));const sq=qs.filter(q=>q.subject===sid);
  return html`<div className="stack" style=${{gap:18}}>
    <div className="subjs">${SUBJ.map(x=>{const t=subjStat(st,qs,x.id);return html`<button key=${x.id} className=${'sbtn'+(x.id===sid?' on':'')} style=${{'--c':x.color}} onClick=${()=>setStudySub(x.id)} aria-pressed=${x.id===sid}><b>${x.name}</b><small>${x.weight}% · ${t.n}문제</small><${Bar} v=${pct(t.m,t.n)} c=${x.color}/></button>`})}</div>
    <${Seg} v=${tab} set=${setTab} opts=${[['path','학습 경로'],['past','기출 연도별'],['mock','실전 모의고사']]}/>
    ${tab==='path'&&html`<div className="card" style=${{'--c':s.color}}>
      <div className="hd"><h2>${s.name} 학습 경로</h2><div className="row">
        <button className="btn sm" onClick=${()=>startQuiz(pick(st,sq,10),s.name+' 10문제')}>10문제 풀기</button>
        <button className="btn ghost sm" onClick=${()=>startQuiz(shuffle(sq),s.name+' 전체 문제')}>전체 ${sq.length}문제</button></div></div>
      <p className="mut" style=${{margin:0}}>단원을 눌러 핵심 이론 → 암기 카드 → 문제 순서로 학습하세요. 원은 정복한 문제 비율입니다.</p>
      <div className="path">${units.map((u,i)=>{const x=us[u.id]||{n:0,m:0};const p=x.n?x.m/x.n:0;return html`<div className="pnode" key=${u.id} style=${{'--x':[0,70,0,-70][i%4]+'px'}}>
        <button className="node" style=${{'--p':p*360+'deg'}} onClick=${()=>setUnit(u.id)} aria-label=${u.title+' 학습하기'}><span>${p>=1?html`<${Icon} n="check" s=${30}/>`:i+1}</span></button>
        <div className="nlabel">${u.title}<small>${x.m}/${x.n} 정복</small></div></div>`})}</div>
    </div>`}
    ${tab==='past'&&html`<${PastYears}/>`}
    ${tab==='mock'&&html`<${MockSetup}/>`}
  </div>`;
}
function UnitView({uid,back}){
  const {st,qs,startQuiz,mut}=useApp();
  const u=D.units.find(x=>x.id===uid)||{id:uid,subject:uid.split('-')[0],title:'기타 (직접 추가)',notes:[]};
  const s=SB[u.subject];const uq=qs.filter(q=>unitOf(q)===uid);const cards=D.cards.filter(c=>c.unit===uid);
  const [tab,setTab]=useState(u.notes.length?'notes':'quiz');
  return html`<div className="stack" style=${{gap:16,'--c':s.color}}>
    <div className="row"><${Back} onClick=${back} label="학습 경로"/><span className="pill" style=${{background:s.color,color:'#fff'}}>${s.name}</span></div>
    <h1>${u.title}</h1>
    <${Seg} v=${tab} set=${setTab} opts=${[['notes','핵심 이론'],['cards','암기 카드 '+cards.length],['quiz','문제 '+uq.length]]}/>
    ${tab==='notes'&&html`<div className="card">${u.notes.length?u.notes.map((n,i)=>html`<div key=${i} className="li"><h3>${n.h}</h3><ul style=${{margin:0,paddingLeft:20}}>${n.p.map((p,j)=>html`<li key=${j}>${p}</li>`)}</ul></div>`):html`<div className="empty"><b>정리된 이론이 없습니다</b>직접 추가한 문제의 단원입니다.</div>`}
      ${u.subject==='law'&&html`<p className="mut">법령은 자주 개정됩니다. <a href=${D.meta.law} target="_blank" rel="noopener">국가법령정보센터</a>에서 현행 조문을 확인하세요.</p>`}
      <button className="btn" style=${{marginTop:12}} onClick=${()=>setTab(cards.length?'cards':'quiz')}>다음: ${cards.length?'암기 카드':'문제 풀기'}</button></div>`}
    ${tab==='cards'&&(cards.length?html`<${Flash} items=${cards.map(c=>({id:c.id,front:c.front,back:c.back}))} onDone=${()=>setTab('quiz')} doneLabel="문제 풀러 가기"/>`:html`<div className="card empty"><b>이 단원의 카드가 없습니다</b></div>`)}
    ${tab==='quiz'&&html`<div className="card">
      <div className="row" style=${{marginBottom:10}}><button className="btn" onClick=${()=>startQuiz(pick(st,uq,uq.length),u.title)} disabled=${!uq.length}>단원 문제 풀기</button>
        <button className="btn red sm" disabled=${!uq.some(q=>st.q[q.id]&&st.q[q.id].wrong)} onClick=${()=>startQuiz(uq.filter(q=>st.q[q.id]&&st.q[q.id].wrong),u.title+' 오답')}>틀린 문제만</button></div>
      ${uq.map(q=>{const r=st.q[q.id];return html`<div className="li" key=${q.id}><div className="row"><${Src} q=${q}/>${r?html`<span className=${'pill'+(r.wrong?' warn':'')}>${r.wrong?'오답':'정답 '+r.c+'/'+r.a}</span>`:html`<span className="pill">안 푼 문제</span>`}</div><span>${q.q}</span></div>`})}
    </div>`}
  </div>`;
}
function PastYears(){
  const {qs,startQuiz,go}=useApp();
  const past=qs.filter(q=>q.source==='past');const years=[...new Set(past.map(q=>String(q.year)))].sort().reverse();
  const aiN=qs.filter(q=>q.source!=='past').length;
  return html`<div className="card">
    <div className="hd"><h2>기출문제 연도별 학습</h2><div className="row"><span className="pill past">기출 ${past.length}</span><span className="pill ai">AI 예상 ${aiN}</span></div></div>
    ${years.length?years.map(y=>{const yq=past.filter(q=>String(q.year)===y);return html`<div className="li" key=${y}><div className="row" style=${{justifyContent:'space-between'}}><div><h3>${y}년</h3><small>${SUBJ.map(s=>s.name+' '+yq.filter(q=>q.subject===s.id).length).join(' · ')}</small></div><button className="btn sm" onClick=${()=>startQuiz(yq,y+'년 기출')}>풀기</button></div></div>`})
    :html`<div className="empty"><b>아직 등록된 기출문제가 없습니다</b>저작권과 정확성 때문에 기출 원문은 넣지 않았습니다. Q-Net 등 공식 자료에서 확인한 기출문제를 직접 등록하거나 CSV로 한 번에 가져오세요.<div className="row" style=${{justifyContent:'center',marginTop:14}}><button className="btn" onClick=${()=>go('data')}>기출문제 등록하기</button></div></div>`}
  </div>`;
}
function MockSetup(){
  const {st,qs,startMock}=useApp();
  const opts=[[20,20,'미니'],[40,40,'하프'],[100,100,'실전 비율 (문제은행 한도 내)']];
  return html`<div className="card">
    <div className="hd"><h2>실전 모의고사</h2></div>
    <p className="mut" style=${{marginTop:0}}>국사 40% · 관광자원해설 20% · 관광법규 20% · 관광학개론 20% 비율로 무작위 출제합니다. 채점은 과목별 40점 이상, 배점 비율 환산 60점 이상을 참고 기준으로 합니다.</p>
    <div className="stack">${opts.map(([n,m,l])=>{const set=mockSet(qs,n);return html`<div className="row" key=${n} style=${{justifyContent:'space-between'}}><div><b>${l} ${n}문항</b><br/><small>실제 출제 ${set.length}문항 · 제한 ${Math.max(5,set.length)}분</small></div><button className="btn navy sm" onClick=${()=>startMock(set,Math.max(5,set.length),l+' 모의고사')}>시작</button></div>`})}</div>
    ${st.mocks.length>0&&html`<h3 style=${{marginTop:20}}>응시 기록</h3><div className="scroll"><table className="tbl"><thead><tr><th>날짜</th>${SUBJ.map(s=>html`<th key=${s.id}>${s.name}</th>`)}<th>환산</th><th>결과</th></tr></thead><tbody>${st.mocks.slice().reverse().slice(0,10).map((m,i)=>html`<tr key=${i}><td>${m.date}</td>${SUBJ.map(s=>html`<td className="n" key=${s.id}>${m.scores[s.id]??'—'}</td>`)}<td className="n"><b>${m.total}</b></td><td>${m.pass?'합격권':'불합격권'}</td></tr>`)}</tbody></table></div>`}
  </div>`;
}

/* ---------- quiz (practice) ---------- */
function Quiz({ids,title,onClose}){
  const {mut,qMap}=useApp();
  const qs=useMemo(()=>ids.map(id=>qMap[id]).filter(Boolean),[]);
  const [i,setI]=useState(0);const [pk,setPk]=useState(null);const [res,setRes]=useState([]);const [done,setDone]=useState(false);
  const q=qs[i];
  const choose=k=>{if(pk!==null||!q)return;setPk(k);const ok=k===q.answer;if(!ok)buzz();setRes(r=>[...r,{id:q.id,ok}]);mut(n=>recordAnswer(n,q,ok))};
  const next=()=>{if(i+1>=qs.length)setDone(true);else{setI(i+1);setPk(null)}};
  useEffect(()=>{const f=e=>{if(done)return;if(pk===null&&/^[1-4]$/.test(e.key))choose(Number(e.key));else if(pk!==null&&e.key==='Enter'){e.preventDefault();next()}};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)});
  if(!qs.length)return html`<div className="qwrap"><div className="empty"><b>문제가 없습니다</b></div><button className="btn" onClick=${onClose}>닫기</button></div>`;
  if(done){const c=res.filter(r=>r.ok).length;const wrong=res.filter(r=>!r.ok).map(r=>qMap[r.id]);
    return html`<div className="qwrap">
      <h1>${title} 완료</h1>
      <div className="card hero"><div className="ring" style=${{'--p':pct(c,res.length)}}><div><span><b>${pct(c,res.length)}%</b><br/><small style=${{color:'#b8c9dc'}}>정답률</small></span></div></div>
        <div className="stack"><div className="big" style=${{fontSize:44}}>${c} / ${res.length}</div><div className="sub">${c===res.length?'완벽해요! 이 감각을 유지하세요.':'틀린 문제는 오답노트에 자동 저장됐습니다. 2번 연속 맞히면 졸업합니다.'}</div></div></div>
      ${wrong.length>0&&html`<div className="card"><h2>틀린 문제</h2>${wrong.map(q=>html`<div className="li" key=${q.id}><b>${q.q}</b><span style=${{color:'var(--emt)'}}>정답 ${NUM[q.answer-1]} ${q.c[q.answer-1]}</span><small>${q.exp}</small></div>`)}</div>`}
      <div className="row">${wrong.length>0&&html`<button className="btn red" onClick=${()=>{setI(0);setPk(null);setRes([]);setDone(false);qs.splice(0,qs.length,...wrong)}}>틀린 문제 다시 풀기</button>`}<button className="btn navy" onClick=${onClose}>학습 마치기</button></div>
    </div>`}
  const ok=pk!==null&&pk===q.answer;
  return html`<div className=${'qwrap'+(pk!==null?' has-fb':'')}>
    <div className="qtop"><button className="ibtn" onClick=${onClose} aria-label="그만 풀기"><${Icon} n="x"/></button><${Bar} v=${pct(i+(pk!==null?1:0),qs.length)}/><b>${i+1}/${qs.length}</b></div>
    <div className="row"><span className="pill" style=${{background:SB[q.subject].color,color:'#fff'}}>${SB[q.subject].name}</span><span className="pill">${unitTitle(unitOf(q))}</span><${Src} q=${q}/></div>
    <div className="qtext">${q.q}</div>
    <div className="stack" style=${{gap:12}}>${q.c.map((c,k)=>{const n=k+1;let cl='opt';if(pk!==null){if(n===q.answer)cl+=' ok';else if(n===pk)cl+=' no'}return html`<button key=${k} className=${cl} disabled=${pk!==null} onClick=${()=>choose(n)}><span className="n">${n}</span><span>${c}</span></button>`})}</div>
    ${pk!==null&&html`<div className=${'fb '+(ok?'ok':'no')}><div>
      <h3>${ok?'정답입니다!':'오답 — 정답은 '+NUM[q.answer-1]}</h3>
      <div>${q.exp||'해설이 없습니다.'}</div>
      ${q.source!=='past'&&html`<small>AI 생성 예상문제입니다. 공식 교재·법령으로 한 번 더 확인하세요.</small>`}
      <button className=${'btn full'+(ok?'':' red')} onClick=${next}>${i+1>=qs.length?'결과 보기':'계속'}</button></div></div>`}
  </div>`;
}

/* ---------- mock exam ---------- */
function Mock({ids,min,title,onClose}){
  const {mut,qMap,ask}=useApp();
  const qs=useMemo(()=>ids.map(id=>qMap[id]).filter(Boolean),[]);
  const [ans,setAns]=useState({});const [cur,setCur]=useState(0);const [left,setLeft]=useState(min*60);const [result,setResult]=useState(null);const [rv,setRv]=useState(false);
  const submit=()=>{const by={};for(const q of qs){const b=by[q.subject]||(by[q.subject]={n:0,c:0});b.n++;if(ans[q.id]===q.answer)b.c++}
    const scores={};let tw=0,ts=0,pass=true;for(const s of SUBJ){const b=by[s.id];if(!b)continue;const sc=Math.round(b.c/b.n*100);scores[s.id]=sc;tw+=s.weight;ts+=sc*s.weight;if(sc<40)pass=false}
    const total=tw?Math.round(ts/tw):0;if(total<60)pass=false;
    const r={date:dkey(),n:qs.length,scores,total,pass};setResult(r);
    mut(n=>{for(const q of qs)recordAnswer(n,q,ans[q.id]===q.answer);n.mocks.push(r);if(n.mocks.length>50)n.mocks.shift()})};
  useEffect(()=>{if(result)return;const t=setInterval(()=>setLeft(l=>l-1),1000);return()=>clearInterval(t)},[result]);
  useEffect(()=>{if(left<=0&&!result)submit()},[left]);
  if(result)return html`<div className="qwrap">
    <h1>${title} 결과</h1>
    <div className="card hero"><div className="ring" style=${{'--p':result.total,'--c':result.pass?'var(--em)':'var(--co)'}}><div><span><b>${result.total}</b><br/><small style=${{color:'#b8c9dc'}}>환산 점수</small></span></div></div>
      <div className="stack"><div className="big" style=${{fontSize:40}}>${result.pass?'합격권':'불합격권'}</div><div className="sub">참고 기준: 과목별 40점 이상 + 배점 비율 환산 60점 이상. 공식 기준은 Q-Net 공고로 확인하세요.</div></div></div>
    <div className="card"><h2>과목별 점수</h2><p className="mut" style=${{margin:'4px 0 8px'}}>빨간 선은 과락 기준 40점입니다.</p>${SUBJ.filter(s=>result.scores[s.id]!=null).map(s=>html`<div className="hbar" key=${s.id}><span>${s.name}</span><div className="mark" style=${{'--m':'40%'}}><${Bar} v=${result.scores[s.id]} c=${s.color}/></div><b>${result.scores[s.id]}</b></div>`)}</div>
    <div className="row"><button className="btn ghost" onClick=${()=>setRv(!rv)}>${rv?'해설 닫기':'문제별 해설 보기'}</button><button className="btn navy" onClick=${onClose}>닫기</button></div>
    ${rv&&html`<div className="card">${qs.map((q,i)=>{const a=ans[q.id];const ok=a===q.answer;return html`<div className="li" key=${q.id}><div className="row"><b style=${{color:ok?'var(--emt)':'var(--cot)'}}>${i+1}. ${ok?'정답':'오답'}</b><${Src} q=${q}/></div><span>${q.q}</span><small>내 답 ${a?NUM[a-1]:'미응답'} · 정답 ${NUM[q.answer-1]} ${q.c[q.answer-1]}</small><small>${q.exp}</small></div>`})}</div>`}
  </div>`;
  const q=qs[cur];const answered=Object.keys(ans).length;
  return html`<div className="qwrap">
    <div className="qtop"><button className="ibtn" aria-label="모의고사 그만두기" onClick=${()=>ask('모의고사를 그만둘까요?','지금 나가면 기록이 저장되지 않습니다.',onClose,'그만두기',true)}><${Icon} n="x"/></button>
      <${Bar} v=${pct(answered,qs.length)}/><span className="chip" style=${{color:left<60?'var(--cot)':undefined}}><${Icon} n="clock" s=${17}/>${Math.floor(Math.max(0,left)/60)}:${pad(Math.max(0,left)%60)}</span></div>
    <div className="row"><b>${cur+1}번</b><span className="pill" style=${{background:SB[q.subject].color,color:'#fff'}}>${SB[q.subject].name}</span><${Src} q=${q}/></div>
    <div className="qtext">${q.q}</div>
    <div className="stack" style=${{gap:12}}>${q.c.map((c,k)=>html`<button key=${k} className=${'opt'+(ans[q.id]===k+1?' sel':'')} onClick=${()=>setAns(a=>({...a,[q.id]:k+1}))}><span className="n">${k+1}</span><span>${c}</span></button>`)}</div>
    <div className="row" style=${{justifyContent:'space-between'}}><button className="btn ghost" disabled=${cur===0} onClick=${()=>setCur(cur-1)}>이전</button>
      ${cur<qs.length-1?html`<button className="btn navy" onClick=${()=>setCur(cur+1)}>다음</button>`:html`<button className="btn" onClick=${()=>ask('답안을 제출할까요?','응답 '+answered+'/'+qs.length+'문항. 미응답은 오답 처리됩니다.',submit,'제출')}>제출하기</button>`}</div>
    <div className="card"><div className="hd"><h3>답안지</h3><button className="btn sm" onClick=${()=>ask('답안을 제출할까요?','응답 '+answered+'/'+qs.length+'문항. 미응답은 오답 처리됩니다.',submit,'제출')}>제출</button></div>
      <div className="sheet">${qs.map((x,i)=>html`<button key=${x.id} className=${(ans[x.id]?'a':'')+(i===cur?' cur':'')} onClick=${()=>setCur(i)} aria-label=${(i+1)+'번 문제로 이동'}>${i+1}</button>`)}</div></div>
  </div>`;
}

/* ---------- flashcards (concept & vocab, spaced repetition) ---------- */
function Flash({items,isVoc,onDone,doneLabel}){
  const {st,mut}=useApp();
  const build=()=>{const due=items.filter(x=>cardDue(st,x.id));return shuffle(due.length?due:items)};
  const [queue,setQueue]=useState(build);const [f,setF]=useState(false);const [n,setN]=useState(0);const [dx,setDx]=useState(0);
  const drag=useRef(null);
  const c=queue[0];
  const grade=ok=>{if(!ok)buzz();mut(s=>reviewCard(s,c.id,ok,isVoc));setN(n+1);setF(false);setDx(0);setQueue(q=>ok?q.slice(1):[...q.slice(1),q[0]])};
  // swipe: right = 알아요, left = 다시 볼래요, tap = flip
  const down=e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag.current={x:e.clientX,y:e.clientY,moved:false};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(err){}};
  const move=e=>{const d=drag.current;if(!d)return;const mx=e.clientX-d.x;if(Math.abs(mx)>10&&Math.abs(mx)>Math.abs(e.clientY-d.y)){d.moved=true;setDx(mx)}};
  const up=()=>{const d=drag.current;drag.current=null;if(!d)return;if(d.moved){if(dx>90)grade(true);else if(dx<-90)grade(false);else setDx(0);d.swiped=true;drag.last=Date.now()}};
  const tap=()=>{if(drag.last&&Date.now()-drag.last<300)return;setF(!f)};
  if(!c)return html`<div className="card empty"><b>카드 ${n}장 복습 완료!</b>다음 복습일은 기억 정도에 따라 1·2·4·7·15·30일 뒤로 자동 설정됩니다.
    <div className="row" style=${{justifyContent:'center',marginTop:14}}><button className="btn ghost" onClick=${()=>{setQueue(shuffle(items));setN(0)}}>전체 다시 보기</button>${onDone&&html`<button className="btn" onClick=${onDone}>${doneLabel}</button>`}</div></div>`;
  const r=st.cards[c.id];
  return html`<div className="stack" style=${{gap:14}}>
    <div className="row" style=${{justifyContent:'space-between'}}><small>남은 카드 ${queue.length}장 · 복습 ${n}장</small><small>${r?'단계 '+r.box+' · 다음 복습 '+(r.due||'오늘'):'새 카드'}</small></div>
    <button className=${'flash'+(f?' f':'')} onClick=${tap} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${()=>{drag.current=null;setDx(0)}} aria-label="카드 뒤집기" style=${{transform:dx?'translateX('+dx+'px) rotate('+dx/25+'deg)':undefined,transition:dx?'none':undefined,outline:dx>90?'4px solid var(--em)':dx<-90?'4px solid var(--co)':undefined,borderRadius:22}}><div className="in">
      <div className="face">${c.front}${c.sub&&html`<small>${c.sub}</small>`}</div>
      <div className="face back"><div>${c.back}${c.ex&&html`<small>${c.ex}</small>`}</div></div></div></button>
    <div className="row" style=${{justifyContent:'center'}}>${c.speak&&html`<${Spk} t=${c.speak}/>`}<small>눌러서 뒤집기 · 휴대폰은 ← 밀면 다시, → 밀면 알아요</small></div>
    <div className="two"><button className="btn red" onClick=${()=>grade(false)}>다시 볼래요</button><button className="btn" onClick=${()=>grade(true)}>알아요</button></div>
  </div>`;
}

/* ---------- interview ---------- */
function Interview(){
  const {st}=useApp();
  const [topic,setTopic]=useState(null);const [qid,setQid]=useState(null);const [mock,setMock]=useState(false);
  const IQ=D.interview.questions;
  if(mock)return html`<${AIInterview} back=${()=>setMock(false)}/>`;
  if(qid)return html`<${IvQ} q=${IQ.find(q=>q.id===qid)} back=${()=>setQid(null)}/>`;
  if(topic){const t=D.interview.topics.find(x=>x.id===topic);const list=IQ.filter(q=>q.topic===topic);
    return html`<div className="stack" style=${{gap:16}}><div className="row"><${Back} onClick=${()=>setTopic(null)} label="주제 목록"/></div><h1>${t.ko}</h1><p className="mut" style=${{margin:0}}>${t.en}</p>
      <div className="card">${list.map(q=>{const r=st.iv[q.id];return html`<div className="li" key=${q.id}><div className="row" style=${{justifyContent:'space-between'}}><div style=${{flex:1}}><b>${q.q}</b><br/><small>${q.qko}</small></div><button className="btn sm" onClick=${()=>setQid(q.id)}>${r&&r.n?'다시 연습 ('+r.n+')':'연습하기'}</button></div></div>`})}</div></div>`}
  return html`<div className="grid">
    <section className="card hero c12" style=${{gridTemplateColumns:'minmax(0,1fr) auto'}}>
      <div className="stack" style=${{gap:8}}><h2 style=${{color:'#fff'}}>모의 면접</h2><div className="sub">면접관이 영어로 질문하고, 답하면 꼬리 질문이 이어집니다. ${'AI 피드백이 가능한 환경에서는 Claude가 평가합니다.'}</div></div>
      <button className="btn" onClick=${()=>setMock(true)}><${Icon} n="mic"/>모의 면접 시작</button></section>
    ${D.interview.topics.map(t=>{const list=IQ.filter(q=>q.topic===t.id);const done=list.filter(q=>st.iv[q.id]&&st.iv[q.id].n).length;return html`<button key=${t.id} className="card c4 sbtn" style=${{'--c':'var(--em)'}} onClick=${()=>setTopic(t.id)}>
      <b>${t.ko}</b><small>${t.en}</small><${Bar} v=${pct(done,list.length)}/><small>연습 ${done}/${list.length}문항</small></button>`})}
  </div>`;
}
const splitS=t=>t.match(/[^.!?]+[.!?]+["')]?\s*/g)||[t];
function IvQ({q,back}){
  const {st,mut,ai,say}=useApp();
  const [lv,setLv]=useState('inter');const [ko,setKo]=useState(false);const [hide,setHide]=useState(false);const [rv,setRv]=useState({});
  const [draft,setDraft]=useState((st.iv[q.id]&&st.iv[q.id].draft)||'');const [fb,setFb]=useState(null);const [busy,setBusy]=useState(false);
  const saveDraft=v=>mut(n=>{(n.iv[q.id]||(n.iv[q.id]={})).draft=v});
  const practiced=()=>{mut(n=>{const r=n.iv[q.id]||(n.iv[q.id]={});r.n=(r.n||0)+1;r.last=dkey();r.draft=draft;today(n).iv++});say('연습 기록을 저장했습니다')};
  const A=q.levels[lv];
  const getFb=async()=>{if(!ai||draft.trim().split(/\s+/).length<5){say('답변을 5단어 이상 써 주세요');return}setBusy(true);setFb(null);
    try{const v=await ai.json('You are a strict but encouraging examiner for the Korean national Tourist Interpreter Guide (English) interview. Evaluate the candidate answer below.\nQuestion: '+q.q+'\nCandidate answer: """'+draft.slice(0,2500)+'"""\nReturn JSON only with keys: score (integer 0-100), summary_ko (2 Korean sentences), strengths_ko (array of up to 3 short Korean strings), fixes (array of up to 4 objects {original, better, why_ko}), model_answer (5-6 natural spoken English sentences that keep the candidate\'s ideas, easy to memorize), follow_up (one likely follow-up question in English). Judge relevance, factual accuracy about Korea, grammar, natural spoken style, and a guide\'s attitude. Never invent historical facts; if a fact in the answer is doubtful, say so in why_ko.',{modelTier:'default'});
      setFb(v&&typeof v==='object'?v:null);if(!v)say('피드백을 받지 못했습니다')}
    catch(e){say(e&&e.code==='rate_limited'?'요청이 많습니다. 잠시 후 다시 시도하세요':'AI 피드백을 사용할 수 없습니다')}setBusy(false)};
  const words=draft.trim()?draft.trim().split(/\s+/).length:0;
  return html`<div className="stack" style=${{gap:16}}>
    <div className="row"><${Back} onClick=${back} label="질문 목록"/></div>
    <div className="card" style=${{background:'var(--navy)',color:'#fff',border:0}}>
      <div className="row" style=${{justifyContent:'space-between',alignItems:'flex-start'}}><h2 style=${{color:'#fff',flex:1}}>${q.q}</h2><${Spk} t=${q.q} label="질문 듣기"/></div>
      <p style=${{color:'#b8c9dc',margin:'8px 0 0'}}>${q.qko}</p></div>
    <div className="card stack" style=${{gap:14}}>
      <div className="row" style=${{justifyContent:'space-between'}}><${Seg} v=${lv} set=${v=>{setLv(v);setRv({})}} opts=${Object.entries(LV)}/>
        <div className="row"><button className="btn ghost sm" onClick=${()=>speak(A.en)}><${Icon} n="spk" s=${18}/>전체 듣기</button>
        <button className="btn ghost sm" aria-pressed=${hide} onClick=${()=>{setHide(!hide);setRv({})}}>${hide?'답 보이기':'암기 모드'}</button>
        <button className="btn ghost sm" aria-pressed=${ko} onClick=${()=>setKo(!ko)}>${ko?'번역 숨기기':'한국어 번역'}</button></div></div>
      <div className=${'ans'+(hide?' hide':'')}>${splitS(A.en).map((s,i)=>html`<span key=${lv+i} className=${'sent'+(rv[i]?' rv':'')} role="button" tabIndex="0" title="눌러서 이 문장 듣기" onClick=${()=>{if(hide&&!rv[i])setRv({...rv,[i]:1});else speak(s.trim())}} onKeyDown=${e=>{if(e.key==='Enter')speak(s.trim())}}>${s}</span>`)}</div>
      <small>${hide?'가려진 문장을 떠올려 말해 본 뒤 눌러서 확인하세요.':'문장을 누르면 그 문장만 들을 수 있습니다.'}</small>
      ${ko&&html`<div className="ko">${A.ko}</div>`}
    </div>
    <div className="grid">
      <section className="card c6"><h3>핵심 단어·표현</h3>${q.vocab.map(([e,k])=>html`<div className="row" key=${e} style=${{justifyContent:'space-between',padding:'6px 0',borderTop:'1.5px solid var(--line)'}}><span><b>${e}</b> <span className="mut">${k}</span></span><${Spk} t=${e}/></div>`)}</section>
      <section className="card c6"><h3>예상 꼬리 질문</h3>${q.follow.map(f=>html`<div className="row" key=${f} style=${{justifyContent:'space-between',padding:'6px 0',borderTop:'1.5px solid var(--line)'}}><span style=${{flex:1}}>${f}</span><${Spk} t=${f}/></div>`)}</section>
    </div>
    <div className="card stack" style=${{gap:12}}>
      <div className="hd" style=${{marginBottom:0}}><h3>내 답변 작성</h3><small>${words}단어 · 1분 답변은 보통 100~130단어</small></div>
      <textarea value=${draft} onInput=${e=>setDraft(e.target.value)} onBlur=${()=>saveDraft(draft)} placeholder="모범답안을 참고해 내 경험을 넣어 영어로 써 보세요. 소리 내어 읽으며 다듬으면 기억에 오래 남습니다." aria-label="영어 답변"></textarea>
      <div className="row"><button className="btn" onClick=${practiced}><${Icon} n="check" s=${18}/>연습 완료 기록</button>
        ${ai?html`<button className="btn navy" disabled=${busy} onClick=${getFb}><${Icon} n="spark" s=${18}/>${busy?'평가 중…':'AI 피드백 받기'}</button>`:html`<small>AI 피드백은 Claude 앱에서 이 페이지를 열면 사용할 수 있습니다. 아래 체크리스트로 스스로 점검하세요.</small>`}
        ${draft&&html`<button className="btn ghost sm" onClick=${()=>speak(draft)}>내 답변 듣기</button>`}</div>
      ${!ai&&html`<ul className="mut" style=${{margin:0,paddingLeft:20}}><li>첫 문장에서 질문에 바로 답했나요?</li><li>구체적인 예시나 사실(연도·장소)이 하나 이상 있나요?</li><li>관광객을 배려하는 가이드의 태도가 드러나나요?</li><li>1분 안에 소리 내어 말할 수 있나요?</li></ul>`}
      ${fb&&html`<div className="stack" style=${{gap:10,borderTop:'2px solid var(--line)',paddingTop:12}}>
        <div className="row"><div className="ring sm" style=${{'--p':Number(fb.score)||0}}><div><b>${Number(fb.score)||0}</b></div></div><span>${String(fb.summary_ko||'')}</span></div>
        ${Array.isArray(fb.strengths_ko)&&fb.strengths_ko.length>0&&html`<div><b>잘한 점</b><ul style=${{margin:'4px 0',paddingLeft:20}}>${fb.strengths_ko.map((s,i)=>html`<li key=${i}>${String(s)}</li>`)}</ul></div>`}
        ${Array.isArray(fb.fixes)&&fb.fixes.length>0&&html`<div><b>고칠 점</b>${fb.fixes.map((x,i)=>html`<div key=${i} className="li"><span style=${{color:'var(--cot)',textDecoration:'line-through'}}>${String(x.original||'')}</span><span style=${{color:'var(--emt)',fontWeight:700}}>${String(x.better||'')}</span><small>${String(x.why_ko||'')}</small></div>`)}</div>`}
        ${fb.model_answer&&html`<div><div className="row" style=${{justifyContent:'space-between'}}><b>다듬은 답변</b><${Spk} t=${String(fb.model_answer)}/></div><p className="ans" style=${{margin:'4px 0'}}>${String(fb.model_answer)}</p><button className="btn ghost sm" onClick=${()=>{setDraft(String(fb.model_answer));saveDraft(String(fb.model_answer))}}>내 답변으로 가져오기</button></div>`}
        ${fb.follow_up&&html`<div className="row"><b>꼬리 질문:</b><span>${String(fb.follow_up)}</span><${Spk} t=${String(fb.follow_up)}/></div>`}
        <small>AI 평가는 참고용입니다. 사실관계는 교재로 확인하세요.</small></div>`}
    </div>
  </div>`;
}
function AIInterview({back}){
  const {ai,mut,say}=useApp();
  const IQ=D.interview.questions;
  const ROUNDS=4;
  const [msgs,setMsgs]=useState([]);const [input,setInput]=useState('');const [busy,setBusy]=useState(false);const [round,setRound]=useState(0);const [final,setFinal]=useState(null);const [base,setBase]=useState(null);
  const endRef=useRef(null);
  useEffect(()=>{endRef.current&&endRef.current.scrollIntoView({block:'end',behavior:'smooth'})},[msgs,final]);
  const start=()=>{const q=IQ[Math.floor(Math.random()*IQ.length)];setBase(q);setMsgs([{r:'iv',t:"Hello, thank you for coming today. Let's begin. "+q.q,ko:q.qko}]);setRound(1);setFinal(null);setInput('')};
  const send=async()=>{const a=input.trim();if(!a)return;const cur=[...msgs,{r:'me',t:a}];setMsgs(cur);setInput('');
    mut(n=>{today(n).iv++});
    const lastQ=[...msgs].reverse().find(m=>m.r==='iv');
    if(!ai){ // self-practice mode: show a model answer from the bank, then the next question
      const ref=lastQ&&lastQ.q?lastQ.q:base;const add=[{r:'fb',t:'참고 모범답안(중급): '+ref.levels.inter.en}];
      if(round>=ROUNDS){setMsgs([...cur,...add]);setFinal({summary_ko:'셀프 모의 면접을 마쳤습니다. 모범답안과 비교해 빠진 내용을 메모해 두세요.'});return}
      const nq=IQ.filter(x=>x!==ref)[Math.floor(Math.random()*(IQ.length-1))];setMsgs([...cur,...add,{r:'iv',t:nq.q,ko:nq.qko,q:nq}]);setRound(round+1);return}
    setBusy(true);
    const transcript=cur.filter(m=>m.r!=='fb').map(m=>(m.r==='iv'?'Interviewer: ':'Candidate: ')+m.t).join('\n');
    const last=round>=ROUNDS;
    const prompt='You are an interviewer for the Korean national Tourist Interpreter Guide (English) oral exam. Interview so far:\n'+transcript+'\n\n'+(last?'The interview is over. Return JSON only: {"feedback_ko": short Korean feedback on the last answer, "score": integer 0-100 for the whole interview, "summary_ko": 3 Korean sentences of overall evaluation, "tips_ko": array of 3 short Korean study tips}':'Return JSON only: {"feedback_ko": one or two Korean sentences on the last answer (content, grammar, attitude), "better": one improved English sentence the candidate could have said, "next_question": your next question in English - a natural follow-up to the last answer or a new topic about Korean history, culture, attractions, food, UNESCO heritage, tourist service, complaints or guide ethics}')+'\nDo not state uncertain historical facts.';
    try{const v=await ai.json(prompt,{modelTier:'default'});
      if(!v||typeof v!=='object')throw {code:'empty'};
      const add=[{r:'fb',t:String(v.feedback_ko||'')+(v.better?'\n더 좋은 표현: '+v.better:'')}];
      if(last){setMsgs([...cur,...add]);setFinal(v)}else{setMsgs([...cur,...add,{r:'iv',t:String(v.next_question||'Could you tell me more about that?')}]);setRound(round+1)}}
    catch(e){say(e&&e.code==='rate_limited'?'요청이 많습니다. 잠시 후 다시 보내세요':'AI 응답을 받지 못했습니다. 다시 보내 보세요');setMsgs(msgs);setInput(a)}
    setBusy(false)};
  return html`<div className="stack" style=${{gap:16}}>
    <div className="row"><${Back} onClick=${back} label="면접 주제"/><span className="pill">${ai?'AI 면접관':'셀프 연습 모드'}</span>${round>0&&html`<span className="pill">${Math.min(round,ROUNDS)} / ${ROUNDS} 질문</span>`}</div>
    <h1>모의 면접</h1>
    ${!ai&&html`<p className="mut" style=${{margin:0}}>이 환경에서는 AI 면접관을 쓸 수 없어 문제은행 질문과 모범답안으로 진행합니다. Claude 앱에서 열면 AI 면접관과 꼬리 질문·피드백이 켜집니다.</p>`}
    ${round===0?html`<div className="card empty"><b>질문 ${ROUNDS}개, 약 10분</b>실제 면접처럼 영어로 답해 보세요. 질문은 버튼으로 들을 수 있습니다.<div className="row" style=${{justifyContent:'center',marginTop:14}}><button className="btn" onClick=${start}>시작하기</button></div></div>`
    :html`<div className="card chat">
      ${msgs.map((m,i)=>html`<div key=${i} className=${'msg '+(m.r==='fb'?'fb2':m.r)} style=${{whiteSpace:'pre-wrap'}}>${m.r==='fb'&&html`<b>피드백 </b>`}${m.t}${m.r==='iv'&&html`<div className="row" style=${{marginTop:8}}><button className="btn sm ghost" onClick=${()=>speak(m.t)}><${Icon} n="spk" s=${16}/>듣기</button>${m.ko&&html`<small style=${{color:'#b8c9dc'}}>${m.ko}</small>`}</div>`}</div>`)}
      ${busy&&html`<div className="msg fb2">면접관이 답변을 듣고 있습니다…</div>`}
      ${final?html`<div className="msg fb2 stack"><b>면접 종료${final.score!=null?' · '+Number(final.score)+'점':''}</b><span>${String(final.summary_ko||'')}</span>${Array.isArray(final.tips_ko)&&html`<ul style=${{margin:0,paddingLeft:20}}>${final.tips_ko.map((t,i)=>html`<li key=${i}>${String(t)}</li>`)}</ul>`}<div className="row"><button className="btn" onClick=${start}>다시 하기</button></div></div>`
      :html`<textarea value=${input} onInput=${e=>setInput(e.target.value)} placeholder="영어로 답변을 입력하세요" aria-label="면접 답변" style=${{minHeight:110}} disabled=${busy}></textarea><div className="row" style=${{justifyContent:'flex-end'}}><button className="btn" disabled=${busy||!input.trim()} onClick=${send}>답변 보내기</button></div>`}
      <div ref=${endRef}></div></div>`}
  </div>`;
}

/* ---------- vocab ---------- */
function Vocab(){
  const {st}=useApp();
  const [tab,setTab]=useState('cards');const [cat,setCat]=useState('all');
  const list=D.vocab.filter(v=>cat==='all'||v.cat===cat);
  const mastered=D.vocab.filter(v=>st.cards[v.id]&&st.cards[v.id].box>=4).length;
  return html`<div className="stack" style=${{gap:16}}>
    <div className="row" style=${{justifyContent:'space-between'}}><${Seg} v=${tab} set=${setTab} opts=${[['cards','암기 카드'],['test','단어 테스트'],['list','단어 목록']]}/><span className="pill past">장기 기억 ${mastered}/${D.vocab.length}</span></div>
    <${Seg} v=${cat} set=${setCat} opts=${[['all','전체'],...Object.entries(D.vocabCats)]}/>
    ${tab==='cards'&&html`<${Flash} key=${cat} isVoc=${true} items=${list.map(v=>({id:v.id,front:v.en,back:v.ko,ex:v.ex,speak:v.en}))}/>`}
    ${tab==='test'&&html`<${VocabTest} key=${cat} pool=${list}/>`}
    ${tab==='list'&&html`<div className="card scroll"><table className="tbl mtbl"><thead><tr><th>영어</th><th>뜻</th><th>예문</th><th>다음 복습</th><th></th></tr></thead><tbody>${list.map(v=>{const r=st.cards[v.id];return html`<tr key=${v.id}><td><b>${v.en}</b></td><td>${v.ko}</td><td className="mut">${v.ex}</td><td className="n" data-l="다음 복습">${r&&r.due?r.due:'새 단어'}</td><td className="spk"><${Spk} t=${v.en+'. '+v.ex}/></td></tr>`})}</tbody></table></div>`}
  </div>`;
}
function VocabTest({pool}){
  const {mut}=useApp();
  const make=()=>shuffle(pool).slice(0,10).map((v,i)=>{const enko=i%2===0;const others=shuffle(D.vocab.filter(x=>x.id!==v.id)).slice(0,3);const opts=shuffle([v,...others]);return {v,enko,opts}});
  const [items,setItems]=useState(make);const [i,setI]=useState(0);const [pk,setPk]=useState(null);const [score,setScore]=useState(0);
  if(pool.length<4)return html`<div className="card empty"><b>단어가 부족합니다</b></div>`;
  if(i>=items.length)return html`<div className="card empty"><b>${score} / ${items.length} 정답</b>틀린 단어는 복습 주기가 처음으로 돌아가 오늘 다시 나옵니다.<div className="row" style=${{justifyContent:'center',marginTop:14}}><button className="btn" onClick=${()=>{setItems(make());setI(0);setPk(null);setScore(0)}}>새 테스트</button></div></div>`;
  const it=items[i];
  const choose=o=>{if(pk)return;setPk(o.id);const ok=o.id===it.v.id;if(ok)setScore(score+1);mut(n=>reviewCard(n,it.v.id,ok,true))};
  return html`<div className="card stack" style=${{gap:14}}>
    <div className="qtop"><${Bar} v=${pct(i,items.length)}/><b>${i+1}/${items.length}</b></div>
    <small>${it.enko?'알맞은 뜻을 고르세요':'알맞은 영어 표현을 고르세요'}</small>
    <div className="row"><div className="qtext">${it.enko?it.v.en:it.v.ko}</div>${it.enko&&html`<${Spk} t=${it.v.en}/>`}</div>
    <div className="stack" style=${{gap:10}}>${it.opts.map((o,k)=>{let cl='opt';if(pk){if(o.id===it.v.id)cl+=' ok';else if(o.id===pk)cl+=' no'}return html`<button key=${o.id} className=${cl} disabled=${!!pk} onClick=${()=>choose(o)}><span className="n">${k+1}</span><span>${it.enko?o.ko:o.en}</span></button>`})}</div>
    ${pk&&html`<div className="stack" style=${{gap:8}}><small>예문: ${it.v.ex}</small><button className="btn" onClick=${()=>{setI(i+1);setPk(null)}}>다음</button></div>`}
  </div>`;
}

/* ---------- wrong-answer notes ---------- */
function Wrong(){
  const {st,mut,qs,startQuiz,say}=useApp();
  const [sub,setSub]=useState('all');const [open,setOpen]=useState(null);
  const wrong=qs.filter(q=>st.q[q.id]&&st.q[q.id].wrong);const list=wrong.filter(q=>sub==='all'||q.subject===sub);
  const solved=qs.filter(q=>st.q[q.id]&&st.q[q.id].solved&&!st.q[q.id].wrong).length;
  const weak=weakUnits(st,qs);
  return html`<div className="grid">
    <section className="card c8">
      <div className="hd"><h2>오답노트 ${wrong.length}문제</h2><span className="pill past">졸업 ${solved}</span></div>
      <p className="mut" style=${{marginTop:0}}>틀린 문제는 자동으로 저장되고, 다시 풀어 2번 연속 맞히면 졸업합니다.</p>
      <div className="row" style=${{marginBottom:12}}><${Seg} v=${sub} set=${setSub} opts=${[['all','전체 '+wrong.length],...SUBJ.map(s=>[s.id,s.name+' '+wrong.filter(q=>q.subject===s.id).length])]}/></div>
      <button className="btn red" disabled=${!list.length} onClick=${()=>startQuiz(shuffle(list),'오답 다시 풀기')}>${sub==='all'?'오답 전체':SB[sub].name+' 오답'} 다시 풀기</button>
      ${list.length?list.map(q=>{const r=st.q[q.id];const on=open===q.id;return html`<div className="li" key=${q.id}>
        <div className="row"><span className="pill" style=${{background:SB[q.subject].color,color:'#fff'}}>${SB[q.subject].name}</span><${Src} q=${q}/><small>${r.a}회 중 ${r.c}회 정답${r.fix?' · 연속 '+r.fix+'회':''}</small></div>
        <b>${q.q}</b>
        ${on&&html`<ol style=${{margin:0,paddingLeft:22}}>${q.c.map((c,k)=>html`<li key=${k} style=${{color:k+1===q.answer?'var(--emt)':undefined,fontWeight:k+1===q.answer?700:400}}>${c}</li>`)}</ol><div className="ko">${q.exp}</div>`}
        <div className="row"><button className="btn ghost sm" onClick=${()=>setOpen(on?null:q.id)}>${on?'접기':'정답·해설'}</button><button className="btn sm" onClick=${()=>startQuiz([q],'오답 1문제')}>다시 풀기</button><button className="btn ghost sm" onClick=${()=>{mut(n=>{n.q[q.id].wrong=false;n.q[q.id].solved=dkey()});say('오답노트에서 뺐습니다')}}>오답 해제</button></div></div>`})
      :html`<div className="empty"><b>${wrong.length?'이 과목의 오답이 없습니다':'오답이 없습니다'}</b>문제를 풀면 틀린 문제가 여기에 모입니다.</div>`}
    </section>
    <section className="card c4">
      <div className="hd"><h2>취약 단원</h2></div>
      ${weak.length?html`${weak.map(w=>html`<div className="hbar" key=${w.id} style=${{gridTemplateColumns:'minmax(0,1fr) 54px'}}><div className="stack" style=${{gap:4}}><span>${unitTitle(w.id)}</span><${Bar} v=${w.acc*100} c="var(--co)"/></div><b>${Math.round(w.acc*100)}%</b></div>`)}
        <button className="btn full" style=${{marginTop:12}} onClick=${()=>startQuiz(pick(st,qs.filter(q=>weak.some(w=>w.id===unitOf(q))),20),'취약 단원 반복')}>취약 단원 반복 학습</button>`
        :html`<p className="mut">아직 취약 단원이 없습니다. 단원별로 3번 이상 풀면 정답률 70% 미만 단원을 자동으로 찾아 줍니다.</p>`}
    </section>
  </div>`;
}

/* ---------- stats ---------- */
function Stats(){
  const {st,qs}=useApp();
  const [per,setPer]=useState('day');const [met,setMet]=useState('min');
  const val=(ds)=>{const s=ds.reduce((a,d)=>({min:a.min+d.min,q:a.q+d.q,c:a.c+d.c}),{min:0,q:0,c:0});return met==='min'?Math.round(s.min):met==='q'?s.q:(s.q?Math.round(s.c/s.q*100):0)};
  let data=[];
  if(per==='day')data=[...Array(14)].map((_,i)=>{const k=addD(dkey(),i-13);return {l:i===13?'오늘':Number(k.slice(8))+'일',v:val([dayOf(st,k)])}});
  if(per==='week')data=[...Array(8)].map((_,i)=>{const end=addD(dkey(),-(7-i)*7);const ks=[...Array(7)].map((_,j)=>addD(end,-6+j));return {l:i===7?'이번 주':(7-i)+'주 전',v:val(ks.map(k=>dayOf(st,k)))}});
  if(per==='month'){const now=new Date();data=[...Array(6)].map((_,i)=>{const m=new Date(now.getFullYear(),now.getMonth()-5+i,1);const pre=m.getFullYear()+'-'+pad(m.getMonth()+1);return {l:(m.getMonth()+1)+'월',v:val(Object.keys(st.days).filter(k=>k.startsWith(pre)).map(k=>st.days[k]))}})}
  const tot=Object.values(st.days).reduce((a,d)=>({min:a.min+d.min,q:a.q+d.q,c:a.c+d.c,iv:a.iv+(d.iv||0),voc:a.voc+(d.voc||0)}),{min:0,q:0,c:0,iv:0,voc:0});
  const sub=SUBJ.map(s=>({...s,...subjStat(st,qs,s.id)}));
  const tried=sub.filter(s=>s.a>0).sort((a,b)=>a.acc-b.acc);
  const weak=weakUnits(st,qs);
  const vm=D.vocab.filter(v=>st.cards[v.id]&&st.cards[v.id].box>=4).length;
  const ivDone=D.interview.questions.filter(q=>st.iv[q.id]&&st.iv[q.id].n).length;
  const tips=[];
  if(!tot.q)tips.push('아직 푼 문제가 없습니다. 홈의 "오늘의 할 일"부터 시작하세요.');
  if(tried[0]&&tried[0].acc<.6)tips.push(tried[0].name+' 정답률이 '+Math.round(tried[0].acc*100)+'%로 가장 낮습니다. 과락(40점)을 피하도록 핵심 이론을 먼저 복습하세요.');
  if(weak[0])tips.push('취약 단원: '+weak.slice(0,3).map(w=>unitTitle(w.id)).join(', ')+'. 오답노트의 "취약 단원 반복 학습"을 이용하세요.');
  const h=sub.find(s=>s.id==='history');if(h&&tot.q>=10&&h.a/Math.max(1,tot.q)<.35)tips.push('국사는 배점 40%입니다. 국사 문제 비중을 늘려 보세요.');
  if(ivDone<D.interview.questions.length/2)tips.push('면접 질문 '+D.interview.questions.length+'개 중 '+ivDone+'개를 연습했습니다. 하루 1~2개씩 소리 내어 연습하세요.');
  if(!tips.length)tips.push('균형 있게 잘하고 있습니다. 실전 모의고사로 시간 배분을 연습하세요.');
  return html`<div className="grid">
    ${[['총 학습 시간',fmtMin(tot.min)],['푼 문제',tot.q+'문제'],['전체 정답률',tot.q?pct(tot.c,tot.q)+'%':'—'],['연속 학습',streak(st)+'일 (최고 '+bestStreak(st)+'일)']].map(([l,v])=>html`<div className="card c3 kpi" key=${l}><small>${l}</small><b>${v}</b></div>`)}
    <section className="card c8">
      <div className="hd"><h2>학습 추이</h2><div className="row"><${Seg} v=${per} set=${setPer} opts=${[['day','일별'],['week','주별'],['month','월별']]}/><${Seg} v=${met} set=${setMet} opts=${[['min','시간'],['q','문제'],['acc','정답률']]}/></div></div>
      <${Cols} data=${data} fmt=${v=>met==='acc'?v+'%':v} color=${met==='q'?'var(--navy2)':met==='acc'?'#3b82f6':undefined}/>
      <small>${met==='min'?'단위: 분 (화면을 보며 학습한 시간 자동 측정)':met==='q'?'단위: 문제 수':'단위: %'}</small>
    </section>
    <section className="card c4">
      <div className="hd"><h2>취약 영역 자동 분석</h2></div>
      <ul style=${{margin:0,paddingLeft:20}} className="stack">${tips.map((t,i)=>html`<li key=${i}>${t}</li>`)}</ul>
    </section>
    <section className="card c6">
      <div className="hd"><h2>과목별 정답률</h2><small>빨간 선 = 과락 기준 40%</small></div>
      ${sub.map(s=>html`<div className="hbar" key=${s.id}><span>${s.name} <small>${s.weight}%</small></span><div className="mark" style=${{'--m':'40%'}}><${Bar} v=${s.acc==null?0:s.acc*100} c=${s.color}/></div><b>${s.acc==null?'—':Math.round(s.acc*100)+'%'}</b></div>`)}
    </section>
    <section className="card c6">
      <div className="hd"><h2>진도율</h2></div>
      ${sub.map(s=>html`<div className="hbar" key=${s.id}><span>${s.name}</span><${Bar} v=${pct(s.m,s.n)} c=${s.color}/><b>${pct(s.m,s.n)}%</b></div>`)}
      <div className="hbar"><span>영어 단어</span><${Bar} v=${pct(vm,D.vocab.length)}/><b>${pct(vm,D.vocab.length)}%</b></div>
      <div className="hbar"><span>면접 질문</span><${Bar} v=${pct(ivDone,D.interview.questions.length)}/><b>${pct(ivDone,D.interview.questions.length)}%</b></div>
    </section>
    ${st.mocks.length>0&&html`<section className="card c12"><div className="hd"><h2>모의고사 기록</h2></div><div className="scroll"><table className="tbl"><thead><tr><th>날짜</th><th>문항</th>${SUBJ.map(s=>html`<th key=${s.id}>${s.name}</th>`)}<th>환산</th><th>결과</th></tr></thead><tbody>${st.mocks.slice().reverse().map((m,i)=>html`<tr key=${i}><td>${m.date}</td><td className="n">${m.n}</td>${SUBJ.map(s=>html`<td className="n" key=${s.id}>${m.scores[s.id]??'—'}</td>`)}<td className="n"><b>${m.total}</b></td><td>${m.pass?'합격권':'불합격권'}</td></tr>`)}</tbody></table></div></section>`}
  </div>`;
}

/* ---------- settings / backup / question bank ---------- */
const emptyQ=()=>({id:'',subject:'history',unit:'',source:'past',year:'',round:'',q:'',c:['','','',''],answer:1,exp:''});
function DataPage(){
  const ctx=useApp();const {st,mut,say,ask,cloud}=ctx;
  const [ed,setEd]=useState(null);const [showBuilt,setShowBuilt]=useState(false);const [bf,setBf]=useState('history');
  const fileRef=useRef(null);
  const exportJson=()=>saveFile('tour-guide-master-backup-'+dkey()+'.json',JSON.stringify(st,null,1),ctx);
  const exportStats=()=>saveFile('tour-guide-master-stats-'+dkey()+'.csv',toCsv([['date','minutes','questions','correct','vocab_reviews','interview_practice',...SUBJ.map(s=>s.name+'_풀이'),...SUBJ.map(s=>s.name+'_정답')],...Object.keys(st.days).sort().map(k=>{const d=st.days[k];return [k,Math.round(d.min),d.q,d.c,d.voc||0,d.iv||0,...SUBJ.map(s=>(d.sub[s.id]||[0,0])[0]),...SUBJ.map(s=>(d.sub[s.id]||[0,0])[1])]})]),ctx);
  const exportQs=()=>saveFile('tour-guide-master-questions-'+dkey()+'.csv',toCsv([CSV_HEAD,...[...st.custom,...D.questions].map(q=>[SB[q.subject].name,unitTitle(unitOf(q))==='기타 (직접 추가)'?q.unit:unitTitle(unitOf(q)),q.source==='past'?'기출':'AI',q.year||'',q.round||'',q.q,...q.c,q.answer,q.exp])]),ctx);
  const onFile=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const text=await f.text();
    if(/\.json$/i.test(f.name)||text.trim().startsWith('{')){let s;try{s=JSON.parse(text)}catch(err){say('JSON 형식이 올바르지 않습니다');return}
      if(!s||s.v!==1||typeof s.q!=='object'){say('Tour Guide Master 백업 파일이 아닙니다');return}
      ask('백업을 불러올까요?','현재 학습 기록이 백업 파일의 내용('+(Object.keys(s.days||{}).length)+'일치 기록)으로 바뀝니다.',()=>{mut(n=>{Object.keys(n).forEach(k=>delete n[k]);Object.assign(n,blank(),s)});say('백업을 불러왔습니다')},'불러오기',true)}
    else{const {qs:add,errs}=csvToQuestions(text);if(!add.length){setModalErr(errs);return}
      mut(n=>{n.custom.push(...add)});say(add.length+'문제를 추가했습니다'+(errs.length?' ('+errs.length+'행 건너뜀)':''));if(errs.length)setModalErr(errs)}};
  const setModalErr=errs=>ctx.setModal({title:'가져오지 못한 행',body:html`<ul style=${{margin:0,paddingLeft:20}}>${errs.slice(0,20).map((x,i)=>html`<li key=${i}>${x}</li>`)}</ul>`});
  const saveQ=()=>{const q=ed;if(!q.q.trim()||q.c.some(c=>!c.trim())){say('문제와 보기 4개를 모두 입력하세요');return}if(q.source==='past'&&!String(q.year).trim()){say('기출문제는 출제 연도를 입력하세요');return}
    mut(n=>{const x={...q,q:q.q.trim(),c:q.c.map(c=>c.trim()),year:q.source==='past'?Number(q.year)||q.year:'',answer:Number(q.answer)};if(!x.id){x.id='u-'+Date.now().toString(36);n.custom.push(x)}else{const i=n.custom.findIndex(c=>c.id===x.id);if(i>=0)n.custom[i]=x}});
    say('문제를 저장했습니다');setEd(null)};
  const cloudTxt={local:'이 브라우저에만 저장 중',loading:'클라우드 기록 불러오는 중',saving:'클라우드에 저장 중',saved:'클라우드에 저장됨 (다른 기기에서도 이어서 학습)',error:'클라우드 연결 실패 — 이 브라우저에만 저장 중'}[cloud];
  const sampleCsv=CSV_HEAD.join(',')+'\n국사,조선,기출,2025,,"조선 세종 대의 업적으로 옳은 것은?",보기1,보기2,보기3,보기4,2,"해설을 입력합니다"';
  return html`<div className="grid">
    <section className="card c6 stack">
      <h2>시험 정보</h2>
      <label className="f">필기 시험일<input type="date" value=${st.examDate} onChange=${e=>e.target.value&&mut(n=>{n.examDate=e.target.value})}/></label>
      <small>${D.meta.examDateNote} <a href=${D.meta.qnet} target="_blank" rel="noopener">Q-Net 바로가기</a> (q-net.or.kr)</small>
      <div><b>합격 기준 (참고)</b><ul style=${{margin:'6px 0 0',paddingLeft:20}}>${D.meta.passInfo.map((p,i)=>html`<li key=${i}>${p}</li>`)}</ul></div>
    </section>
    <section className="card c6 stack">
      <h2>학습 설정</h2>
      <div><b>하루 학습 시간</b><div style=${{marginTop:8}}><${Seg} v=${String(st.plan)} set=${v=>mut(n=>{n.plan=Number(v)})} opts=${[['30','30분'],['60','60분'],['90','90분']]}/></div></div>
      <div><b>화면 모드</b><div style=${{marginTop:8}}><${Seg} v=${st.theme} set=${v=>mut(n=>{n.theme=v})} opts=${[['auto','시스템'],['light','라이트'],['dark','다크']]}/></div></div>
      <div><b>저장 상태</b><p style=${{margin:'4px 0 0'}}>${cloudTxt}</p><small>이 브라우저 저장소와 (가능하면) Claude 계정의 개인 저장소에 자동 저장합니다. 개인 저장소는 본인만 볼 수 있습니다. 정기적으로 백업 파일도 내려받아 두세요.</small></div>
    </section>
    <section className="card c12 stack">
      <h2>백업 · 가져오기 · 내보내기</h2>
      <div className="row"><button className="btn navy" onClick=${exportJson}>전체 백업 (JSON)</button><button className="btn ghost" onClick=${exportStats}>학습 통계 (CSV)</button><button className="btn ghost" onClick=${exportQs}>문제은행 (CSV)</button>
        <button className="btn" onClick=${()=>fileRef.current.click()}>파일 가져오기 (JSON·CSV)</button><input ref=${fileRef} type="file" accept=".json,.csv,application/json,text/csv" hidden onChange=${onFile}/></div>
      <small>JSON은 전체 학습 기록 복원용, CSV는 문제 추가용입니다. 엑셀에서 CSV로 저장할 때는 "CSV UTF-8"을 고르세요.</small>
      <details><summary>CSV 문제 양식 보기</summary><pre style=${{background:'var(--sf2)',padding:12,borderRadius:12,fontSize:13,whiteSpace:'pre-wrap'}}>${sampleCsv}</pre>
        <small>subject: 국사·관광자원해설·관광법규·관광학개론 / unit: 단원명(목록에 없으면 '기타') / source: 기출 또는 AI / year: 기출 연도(기출 필수) / round: 회차(선택) / answer: 1~4</small>
        <div style=${{marginTop:8}}><button className="btn ghost sm" onClick=${async()=>{try{await navigator.clipboard.writeText(sampleCsv);say('양식을 복사했습니다')}catch(e){say('복사할 수 없습니다. 직접 선택해 복사하세요')}}}>양식 복사</button></div></details>
    </section>
    <section className="card c12 stack">
      <div className="hd" style=${{marginBottom:0}}><h2>문제은행 관리</h2><button className="btn" onClick=${()=>setEd(emptyQ())}><${Icon} n="plus" s=${18}/>문제 추가</button></div>
      <p className="mut" style=${{margin:0}}>실제 기출문제는 '기출'로, 직접 만들거나 AI로 만든 문제는 'AI 예상'으로 구분해 등록하세요. 기출은 연도별 학습 탭에 모입니다.</p>
      ${ed&&html`<div className="card stack" style=${{background:'var(--sf2)'}}>
        <div className="grid" style=${{gap:12}}>
          <label className="f c4">과목<select value=${ed.subject} onChange=${e=>setEd({...ed,subject:e.target.value,unit:''})}>${SUBJ.map(s=>html`<option key=${s.id} value=${s.id}>${s.name}</option>`)}</select></label>
          <label className="f c4">단원<select value=${ed.unit} onChange=${e=>setEd({...ed,unit:e.target.value})}><option value="">기타</option>${D.units.filter(u=>u.subject===ed.subject).map(u=>html`<option key=${u.id} value=${u.id}>${u.title}</option>`)}</select></label>
          <label className="f c4">구분<select value=${ed.source} onChange=${e=>setEd({...ed,source:e.target.value})}><option value="past">실제 기출문제</option><option value="ai">AI·자작 예상문제</option></select></label>
          ${ed.source==='past'&&html`<label className="f c6">출제 연도<input type="number" inputMode="numeric" value=${ed.year} onInput=${e=>setEd({...ed,year:e.target.value})} placeholder="예: 2025"/></label><label className="f c6">회차 (선택)<input type="text" value=${ed.round} onInput=${e=>setEd({...ed,round:e.target.value})} placeholder="예: 1회"/></label>`}
          <label className="f c12">문제<textarea style=${{minHeight:90}} value=${ed.q} onInput=${e=>setEd({...ed,q:e.target.value})}></textarea></label>
          ${ed.c.map((c,k)=>html`<label className="f c6" key=${k}>보기 ${NUM[k]}<input type="text" value=${c} onInput=${e=>{const cc=ed.c.slice();cc[k]=e.target.value;setEd({...ed,c:cc})}}/></label>`)}
          <label className="f c4">정답<select value=${ed.answer} onChange=${e=>setEd({...ed,answer:Number(e.target.value)})}>${[1,2,3,4].map(n=>html`<option key=${n} value=${n}>${NUM[n-1]}</option>`)}</select></label>
          <label className="f c12">해설<textarea style=${{minHeight:80}} value=${ed.exp} onInput=${e=>setEd({...ed,exp:e.target.value})}></textarea></label>
        </div>
        <div className="row" style=${{justifyContent:'flex-end'}}><button className="btn ghost" onClick=${()=>setEd(null)}>취소</button><button className="btn" onClick=${saveQ}>저장</button></div></div>`}
      <h3>내가 추가한 문제 ${st.custom.length}</h3>
      ${st.custom.length?st.custom.slice().reverse().map(q=>html`<div className="li" key=${q.id}><div className="row"><span className="pill" style=${{background:SB[q.subject].color,color:'#fff'}}>${SB[q.subject].name}</span><${Src} q=${q}/></div><span>${q.q}</span>
        <div className="row"><button className="btn ghost sm" onClick=${()=>setEd({...emptyQ(),...q,year:q.year||'',round:q.round||'',unit:D.units.some(u=>u.id===q.unit)?q.unit:''})}>수정</button><button className="btn ghost sm" onClick=${()=>ask('이 문제를 삭제할까요?',q.q,()=>{mut(n=>{n.custom=n.custom.filter(c=>c.id!==q.id);delete n.q[q.id]});say('삭제했습니다')},'삭제',true)}>삭제</button></div></div>`)
      :html`<p className="mut">아직 없습니다. 위의 "문제 추가" 또는 CSV 가져오기를 이용하세요.</p>`}
      <details open=${showBuilt} onToggle=${e=>setShowBuilt(e.target.open)}><summary>기본 제공 샘플 문제 ${D.questions.length}개 (AI 생성 예상문제)</summary>
        ${showBuilt&&html`<div className="stack"><${Seg} v=${bf} set=${setBf} opts=${SUBJ.map(s=>[s.id,s.name])}/>
          ${D.questions.filter(q=>q.subject===bf).map(q=>{const h=st.hidden.includes(q.id);return html`<div className="li" key=${q.id} style=${{opacity:h?.5:1}}><span>${q.q}</span><div className="row"><small>정답 ${NUM[q.answer-1]} ${q.c[q.answer-1]}</small><button className="btn ghost sm" onClick=${()=>mut(n=>{n.hidden=h?n.hidden.filter(x=>x!==q.id):[...n.hidden,q.id]})}>${h?'다시 사용':'숨기기'}</button></div></div>`})}</div>`}
        <small>샘플 문제 원본은 앱 파일의 data.js에 있어 Claude에게 수정·추가를 요청할 수 있습니다.</small></details>
    </section>
    <section className="card c12 row" style=${{justifyContent:'space-between'}}>
      <div><h3>학습 기록 초기화</h3><small>모든 풀이 기록·통계·추가한 문제가 지워집니다. 먼저 백업하세요.</small></div>
      <button className="btn red" onClick=${()=>ask('모든 기록을 지울까요?','되돌릴 수 없습니다. 백업 파일이 있으면 나중에 불러올 수 있습니다.',()=>{mut(n=>{const keep={examDate:n.examDate,plan:n.plan,theme:n.theme};Object.keys(n).forEach(k=>delete n[k]);Object.assign(n,blank(),keep)});say('초기화했습니다')},'모두 지우기',true)}>초기화</button>
    </section>
  </div>`;
}

ReactDOM.createRoot(document.getElementById('app')).render(html`<${App}/>`);
}
