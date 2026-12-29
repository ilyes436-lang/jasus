const CH=['أمين','مريم','ياسين','كريم','سمير','سارة','ليلى','هدى','رياض'];
/* المذكر والمؤنث حسب الشخصية المختارة */
const G=(p,m,f)=>WOMEN.includes(p.i)?f:m;
const plain=t=>t.replace(/[\u064B-\u0652]/g,'');
const SAY=['أَمِين','مَرْيَم','يَاسِين','كَرِيم','سَمِير','سَارَة','لَيْلَى','هُدَى','رِيَاض'];
const said=p=>p.name==CH[p.i]?SAY[p.i]:p.name;
const tall=()=>innerHeight>innerWidth;
/* موضع كل مقعد: [منتصفه أفقيًا، أعلاه] بالنسبة المئوية */
const pos=i=>{const a=i/9*6.283+1.92;return tall()?[50+37*Math.cos(a),45+25*Math.sin(a)]:[50+31*Math.cos(a),43+16*Math.sin(a)]};
const vid=n=>scene2d(n);
const ring=alive=>vid('square')+alive.slice().sort((a,b)=>pos(a)[1]-pos(b)[1]).map(i=>{const[x,y]=pos(i);return`<div class="sit" style="left:${x}%;top:${y}%">${sitter(i)}</div>`}).join('');
/* تسع خانات: الجميع في وقت واحد */
const nine=(k,who)=>'<div class="nine">'+CH.map((n,i)=>{const here=who.includes(i),name=(window.NM||CH)[i];return`<figure class="${here?'':'gone'}">${cell(k,i,here)}<figcaption>${J.esc(name)}${here?'':' · '+G({i},'خرج','خرجت')}</figcaption></figure>`}).join('')+'</div>';
let skipper=null;
const named=(p,k)=>p.name==CH[p.i]?[k+p.i]:null;
const sx=p=>G(p,'_m','_f');
const skipBtn='<button id="skip" class="skip">تخطّي ⏭</button>';
function skip(){reel++;VO.stop();window.speechSynthesis&&speechSynthesis.cancel();const f=skipper;skipper=null;f&&f()}
function fx(k){if(J.save.mute)return;try{const a=fx.a||(fx.a=new AudioContext()),[f,n,gap,len]={step:[90,6,.3,.08],birds:[2400,7,.22,.1],drum:[70,5,.6,.3]}[k];for(let i=0;i<n;i++){const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*gap;o.frequency.setValueAtTime(f,t);if(k=='birds')o.frequency.linearRampToValueAtTime(f*1.4,t+len);g.gain.setValueAtTime(k=='birds'?.06:.2,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(a.destination);o.start(t);o.stop(t+len)}}catch(e){}}

let reel=0;
function film(v){const id=++reel;J.show(`<button id="leave" class="exit">خروج ✕</button>${skipBtn}<div class="film"><div id="shot"></div>${v.say?`<h1 class="cap">${J.esc(v.say)}</h1>`:''}</div>`);if(v.say){window.speechSynthesis&&speechSynthesis.cancel();if(v.snd)VO.play(v.snd);else speak(v.voice||v.say,.8)}let k=0;
 J.on('skip',skip);
 J.on('leave',()=>location.href=location.pathname);
 (function next(){const h=document.querySelector('#shot'),x=v.film[k++];if(id!=reel||!h||!x)return;if(x.s)fx(x.s);
  h.innerHTML=`<div class="shot">${x.i=='circle'?`<div class="stage">${ring(v.who)}</div>`:x.i=='nine'?nine(x.k,x.who):vid(x.i)}</div>`;setTimeout(next,x.t)})()}
function draw(v,reply){const e=J.esc;reel++;if(v.film)return film(v);if(v.sound)fx(v.sound);if(v.snd)VO.play(v.snd);else if(v.bubble)speak(v.bubble.voice,WOMEN.includes(v.bubble.i)?1.3:.85);
 const f=v.bubble?v.bubble.i:v.focus;let cam='';if(f!=null){const[x,y]=pos(f),k=2,c=n=>Math.max(100-100*k,Math.min(0,50-n*k));cam=`--to:translate(${c(x)}%,${c(y+8)}%) scale(${k})`}
 const names=v.names||[];
 let stage=!v.img?'':v.img=='circle'?ring(CH.map((_,i)=>i).filter(i=>!(v.dead||[]).includes(i))):/^f/.test(v.img)?vid('s'+v.img.slice(1)):vid(v.img);
 if(v.img=='circle'){for(const[i,n]of f!=null?[]:names){const[x,y]=pos(i);stage+=`<span class="tag" style="left:${x}%;top:${y}%">${e(n)}</span>`}
  if(cam)stage=`<div class="cam" style="${cam}">${stage}</div>`;
  if(v.bubble)stage+=`<div class="bub"><b>${e(v.bubble.name)}</b><br>${e(plain(v.bubble.msg))}</div>`}
 if(v.walk)stage+='<div id="wf">'+svg(wolfShape,'-135 -115 270 120','xMidYMax meet')+'</div>';
 J.show(`<div class="wrap ${v.cls||''}"><h2>${e(v.title||'')}</h2><div class="stage">${stage}</div><p>${e(v.text||'')}</p>${v.log?'<div id="log">'+v.log.map(t=>'<div>'+e(t)+'</div>').join('')+'</div>':''}<div id="act">${v.walk?'<p>${v.walk} بين البيوت</p><button data-m="-1">▶ يمين</button><button data-m="1">يسار ◀</button>':''}${v.input?'<input id="say" maxlength="80" placeholder="رأيك..."><button class="gold" id="send">أرسل</button>':''}${(v.btns||[]).map(([l,val])=>`<button data-val="${val}" ${v.walk?'hidden':''}>${e(l)}</button>`).join('')}</div></div><button id="leave" class="exit">خروج ✕</button>${v.skip?skipBtn:''}`);
 const lg=document.querySelector('#log');if(lg)lg.scrollTop=1e6;J.on('leave',()=>location.href=location.pathname);if(v.skip)J.on('skip',skip);
 document.querySelectorAll('[data-val]').forEach(b=>b.onclick=()=>reply(+b.dataset.val));
 if(v.input)J.on('send',()=>reply(document.querySelector('#say').value.trim().slice(0,80)));
 if(v.walk){let x=8,moved=0;const w=document.querySelector('#wf');document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const d=+b.dataset.m;x=Math.max(0,Math.min(75,x-d*12));w.style.left=x+'%';w.style.transform=`scaleX(${d>0?-1:1})`;fx('step');if(++moved==3)document.querySelectorAll('[data-val]').forEach(t=>t.hidden=false)})}}

/* المضيف يدير اللعبة؛ كل لاعب يرى مشهده فقط */
let reqs=0;
function ask(p,v,sec=60){if(!p.local&&!p.conn)return Promise.resolve(null);const id=++reqs;
 return new Promise(done=>{const t=setTimeout(()=>end(null),sec*1000),end=x=>{clearTimeout(t);p.wait=null;done(x)};p.wait={id,end};
  if(p.local)draw(v,end);else p.conn.send({id,v})})}
function tell(p,v){if(p.local)draw(v,()=>{});else if(p.conn)p.conn.send({id:0,v})}
const pause=ms=>new Promise(r=>{let t;const end=()=>{clearTimeout(t);VO.done=null;skipper=null;r()};t=setTimeout(()=>VO.busy?(VO.done=end):end(),ms);skipper=end});
async function scene(ps,fn,ms){ps.forEach(p=>(p.local||p.conn)&&tell(p,{...fn(p),skip:true}));await pause(ms)}

const RL={wolf:['🐺 الذئب','الشر: اقضِ على القرية دون أن تُكشف.'],vil:['👨‍🌾 المواطن','القرية: حلّل وصوّت. لا قدرة خاصة.'],cupid:['❤️ العاشق','الليلة الأولى: اربط مصير لاعبين.'],guard:['🛡️ الحارس','احمِ لاعبًا كل ليلة، دون تكراره ليلتين متتاليتين.'],seer:['🔮 العرّافة','اكشف دور لاعب كل ليلة.'],witch:['🧙‍♀️ الساحرة','جرعة حياة وجرعة موت، كل واحدة مرة، وواحدة في الليلة.'],detective:['🕵️ المحقق','كل ليلتين افحص لاعبين: هل بينهما ذئب؟ ثلاث مرات.'],hunter:['🏹 الصياد','عند خروجك خذ معك لاعبًا.'],jester:['🃏 المهرج','مستقل: تفوز إن أخرجك تصويت القرية.']};
const SP=['cupid','guard','seer','witch','detective','hunter','jester'];let on_=SP,opt={reveal:true,must:false,level:2};
const LV=['سهل جدًا','سهل','متوسط','صعب','صعب جدًا'];
const WIN=k=>k=='wolf'?'الفريق: الشر 🔴 — تفوز حين يساوي عدد الذئاب عدد الباقين.':k=='jester'?'الفريق: مستقل 🟣 — تفوز إن أخرجك التصويت، وتخسر بأي خروج آخر.':'الفريق: القرية 🔵 — تفوزون بإخراج الذئب.';
const SURE=1.1; /* حدّ اقتناع لاعبي الكمبيوتر */
async function village(ps){const deck=shuffle(['wolf',...on_,...Array(8-on_.length).fill('vil')]);ps.forEach((p,i)=>p.role=deck[i]);
 const wolf=ps.find(p=>p.role=='wolf'),alive=()=>ps.filter(p=>p.alive),sus=ps.map(()=>ps.map(()=>Math.random()));let win,last,heal=true,kill=true,checks=3;const order=[],hist=[];window.NM=ps.map(p=>p.name);
 const circle=x=>({img:'circle',dead:ps.filter(p=>!p.alive).map(p=>p.i),names:alive().map(p=>[p.i,p.name]),...x});
  const lv=opt.level,W=[0,.4,1,1.5,2][lv],noise=[6,3,1.2,.5,.1][lv],log=[],acc=[];let claim,found;
 const top=(b,l)=>l.map(a=>[sus[b.i][a.i]+Math.random()*noise,a]).sort((a,c)=>c[0]-a[0])[0]?.[1];
 const human=p=>p.local||p.conn,has=k=>alive().find(p=>p.role==k),but=(...x)=>alive().filter(p=>!x.includes(p));
 const mixed=p=>p.love&&(p==wolf||p.love==wolf);
 /* شاشة سرية لصاحب الدور وحده؛ الحاسوب يختار عشوائيًا */
 const pick=async(p,title,list,skip,smart)=>{if(!human(p))return smart&&Math.random()<[0,.2,.5,.8,1][lv]?top(p,list):rnd(list);const x=await ask(p,circle({cls:'night',title,btns:[...list.map(o=>[o.name,o.i]),...(skip?[[skip,-1]]:[])]}),45);return list.find(o=>o.i===x)};
 const note=async(p,title,text)=>{if(human(p))await ask(p,{title,text,img:'f'+p.i,btns:[['فهمت',0]]},20)};
 /* خروج لاعب: يتبعه حبيبه، والصياد يأخذ معه لاعبًا */
 const out=async(p,d=[])=>{if(!p||!p.alive)return d;p.alive=false;d.push(p);order.push(p);if(p.love)await out(p.love,d);if(p.role=='hunter'&&alive().length)await out(await pick(p,'🏹 من يخرج معك؟',alive(),0,true),d);return d};
 const end=()=>{if(win)return win;const a=alive();if(a.length==2&&a[0].love==a[1]&&mixed(a[0]))win='lovers';else if(!wolf.alive)win='village';else if(!mixed(wolf)&&a.length<=2)win='wolf';return win};
 await Promise.all(ps.map(p=>note(p,RL[p.role][0],RL[p.role][1]+' '+WIN(p.role))));
 for(let day=1;!win;day++){
  /* الليل */
  const nf=[{i:'night',t:7000},{i:'nine',k:'s',who:alive().map(p=>p.i),t:7000}],len=a=>a.reduce((n,x)=>n+x.t,0);
  await scene(ps,()=>({film:nf,say:'الليلة '+(ORD[day-1]||day)+': حلّ الليل على القرية... أغمضوا أعينكم.',snd:['night'+day],voice:'اللَّيْلَةُ '+(['الأُولَى','الثَّانِيَة','الثَّالِثَة','الرَّابِعَة','الخَامِسَة','السَّادِسَة','السَّابِعَة','الثَّامِنَة'][day-1]||day)}),len(nf));
  const prey=but(wolf,wolf.love);
  const asleep=alive().filter(p=>p!=wolf&&(p.local||p.conn));
  if(asleep.length)await scene(asleep,p=>({title:G(p,'أنت نائم','أنتِ نائمة'),img:'s'+p.i,cls:'night zzz',snd:['sleep'+sx(p)]}),2500);
  const C=has('cupid');
  if(day==1&&C){const x=await pick(C,'❤️ العاشق الأول',alive()),a=x||alive()[0],b=await pick(C,'❤️ العاشق الثاني',but(a))||but(a)[0];a.love=b;b.love=a;
   if(a==wolf||b==wolf){const w=a==wolf?b:a;sus[wolf.i][w.i]=sus[w.i][wolf.i]=-99}
   await Promise.all([a,b].map(p=>note(p,'💘 أنت عاشق','شريكك: '+p.love.name+' — '+RL[p.love.role][0])))}
  const G1=has('guard');let shield;if(G1){shield=await pick(G1,'🛡️ من تحمي الليلة؟',alive().filter(p=>p!=last));if(!human(G1)&&lv>2&&claim&&claim.alive&&claim!=last)shield=claim;last=shield}
  const prey2=but(wolf,wolf.love);
  let id;for(;;){
  id=await ask(wolf,{title:G(wolf,'استيقظ الذئب','استيقظت الذئبة'),img:'empty',cls:'night',walk:G(wolf,'حرّك الذئب','حرّكي الذئبة'),snd:['wake'+sx(wolf),'move'+sx(wolf)],sound:'step',btns:prey.map(p=>['🏠 '+p.name,p.i])},45);
   const t=prey.find(p=>p.i===id);if(!t||await ask(wolf,{title:'تأكيد الهدف: '+t.name+'؟',img:'empty',cls:'night',btns:[['✔ تأكيد',1],['↩ تراجع',0]]},20)!==0)break}
  const danger=p=>(p==claim?20:0)+sus[p.i][wolf.i];
  const v=prey.find(p=>p.i===id)||(Math.random()<[0,0,.3,.8,1][lv]?prey.slice().sort((a,b)=>danger(b)-danger(a))[0]:rnd(prey));
  const hf=[{i:'hunt',t:5400,s:'step'},{i:'s'+v.i,t:2200,s:'drum'},{i:'empty',t:1200}];
  await scene([wolf],()=>({film:hf}),len(hf));
  const S=has('seer');if(S){const t=await pick(S,'🔮 من تكشف؟',but(S),0,false);if(t){if(t==wolf)found=true;sus[S.i][t.i]+=t==wolf?5:-5;await note(S,'🔮 '+t.name,RL[t.role][0])}}
  let victim=v==shield?null:v,poisoned,used=false;const Wi=has('witch');
  if(Wi){if(victim&&heal&&(human(Wi)?await pick(Wi,'🧪 استُهدف '+victim.name+'. تنقذه؟',[victim],'لا'):victim==Wi)){victim=null;heal=false;used=true}
   if(kill&&!used&&(human(Wi)||day>1&&Math.random()<.3)){poisoned=await pick(Wi,'☠️ جرعة الموت لمن؟',but(Wi,Wi.love),'لا أحد',true);if(poisoned)kill=false}}
  const D=has('detective');if(D&&day%2&&checks){const a=await pick(D,'🕵️ المشتبه الأول',but(D),'تخطّي'),b=a&&await pick(D,'🕵️ المشتبه الثاني',but(D,a));
   if(b){checks--;const f=a==wolf||b==wolf;sus[D.i][a.i]+=f?3:-3;sus[D.i][b.i]+=f?3:-3;await note(D,'🕵️ نتيجة التحقيق',a.name+' و'+b.name+': '+(f?'بينهما ذئب':'لا ذئب بينهما'))}}
  /* الصباح */
  const dead=await out(victim);await out(poisoned,dead);
  const who=alive().map(p=>p.i),mf=[{i:'nine',k:'w',who,t:7000,s:'step'},{i:'circle',t:3500,s:'birds'}],one=dead.length==1&&dead[0];
  await scene(ps,()=>({film:mf,who,snd:one?named(one,'morning'):null,say:dead.length?'استيقظ سكان القرية ليكتشفوا أن أحدهم قد اختفى: '+dead.map(p=>p.name+(opt.reveal?' ('+RL[p.role][0]+')':'')).join('، '):'مرّ الليل بسلام... لم يفقد سكان القرية أحدًا هذه الليلة.'}),len(mf));
  log.push('🌙 '+day+': '+(dead.length?'خرج '+dead.map(p=>p.name).join('، '):'ليلة هادئة'));
  for(const d of dead)for(const[f,t]of acc)if(f==d&&t.alive)alive().forEach(b=>{if(b!=t)sus[b.i][t.i]+=.7*W});
  if(end())break;
  /* جلسة النهار: جولتان، والمتَّهَم يرد فورًا */
  await scene(ps,()=>circle({log}),3000);
  const talk=async(p,msg,snd)=>{log.push(p.name+': '+plain(msg));await scene(ps,()=>circle({log,snd,bubble:{i:p.i,name:p.name,msg,voice:said(p)+': '+msg}}),3600)};
  const blame=(from,to,w)=>{acc.push([from,to]);alive().forEach(b=>{if(b!=from&&b!=to)sus[b.i][to.i]+=w*(.2+.3*W)});sus[to.i][from.i]+=w*.6};
  const reply=async t=>{if(!t.alive)return;let msg;
   if(human(t))msg=await ask(t,circle({log,focus:t.i,input:true,title:'أنت متَّهَم! دافع عن نفسك',btns:[['أسكت',0]]}),40);
   else msg=rnd(t.role=='jester'?['رُبَّمَا أَنَا الذِّئْبُ... مَنْ يَدْرِي؟','صَوِّتُوا عَلَيَّ إِنْ شِئْتُمْ.']:['لَسْتُ الذِّئْبَ! رَاقِبُوا غَيْرِي.','كُنْتُ نَائِمًا فِي بَيْتِي.','هَذَا اتِّهَامٌ بِلَا دَلِيلٍ.']);
   if(msg)await talk(t,msg);else alive().forEach(b=>sus[b.i][t.i]+=.3*W)};
  for(let round=1;round<=(lv>2?3:2);round++){const answered=new Set;
   for(const p of shuffle(alive())){const others=but(p,p.love);if(!p.alive||!others.length)continue;let t,msg,snd,kind=1;
    if(human(p)){const c=await ask(p,circle({log,focus:p.i,input:true,title:'دورك في الجلسة ('+round+'/'+(lv>2?3:2)+')',btns:[['⚔️ أتّهم',1],['🛡️ أدافع عن',2],['❓ أسأل',3],['🔮 أدّعي أني العرّافة',4],['👂 أستمع',0]]}),60);
     if(typeof c=='string'){msg=c;t=others.find(x=>plain(c).includes(x.name))}
     else if(c){kind=c;t=await pick(p,'اختر اللاعب',others,'إلغاء');if(!t)continue;
      msg=['','أتّهم '+t.name+'!','أنا أثق في '+t.name+'.',t.name+'، أين كنت البارحة؟','أنا العرّافة، و'+t.name+' هو الذئب!'][c]}}
    else{t=top(p,others);
     const old=W&&hist.find(([f,x])=>f.alive&&f!=p&&x==p);
     if(p.role=='seer'&&found&&lv>1&&wolf.alive&&!claim){t=wolf;kind=4;msg='أَنَا العَرَّافَةُ، و'+said(t)+' هُوَ الذِّئْبُ!'}
     else{if(p==wolf&&lv>2)t=others.slice().sort((a,b)=>alive().reduce((n,x)=>n+sus[x.i][b.i]-sus[x.i][a.i],0))[0];
      else if(old&&Math.random()<.3*W)t=old[0];
      if(Math.random()<.2){kind=3;msg=said(t)+'، أَيْنَ كُنْتَ البَارِحَةَ؟'}
      else if(old&&t==old[0])msg='صَوَّتَ '+said(t)+' ضِدِّي سَابِقًا، وَهَذَا مُرِيبٌ.';
      else{const k=Math.random()*4|0;msg=[`أَشُكُّ فِي ${said(t)}.`,`لِمَاذَا ${said(t)} ${G(t,'هَادِئٌ','هَادِئَةٌ')} هَكَذَا؟`,`سَمِعْتُ صَوْتًا قُرْبَ بَيْتِ ${said(t)}.`,`أَظُنُّ أَنَّ ${said(t)} ${G(t,'يُخْفِي','تُخْفِي')} شَيْئًا.`][k];snd=named(t,['sus','quiet','heard','hide'][k])}}}
    if(!msg)continue;await talk(p,msg,snd);if(!t)continue;
    if(kind==2)alive().forEach(b=>{if(b!=t&&b!=p)sus[b.i][t.i]-=.5});
    else{if(kind==4){claim=claim||p;blame(p,t,claim==p?4:1);if(claim!=p)alive().forEach(b=>{if(b!=p&&b!=claim){sus[b.i][p.i]+=W;sus[b.i][claim.i]+=W/2}})}else blame(p,t,kind==3?.4:1);
     if(!answered.has(t)){answered.add(t);await reply(t)}}}}
  /* هل نصوّت؟ لا يبدأ التصويت إلا بموافقة كل الأحياء */
  const agree=opt.must?[]:await Promise.all(alive().map(async p=>{const t=top(p,alive().filter(x=>x!=p));
   if(!p.local&&!p.conn)return sus[p.i][t.i]>=SURE;
   return await ask(p,circle({log,title:G(p,'هل أنت متأكد من الذئب؟','هل أنتِ متأكدة من الذئب؟'),text:'يبدأ التصويت إذا وافقت الأغلبية، ويصوّت فيه كل الأحياء.',snd:['sure'+sx(p),'agree'],btns:[['نعم، نصوّت',1],['لا، الليلة التالية',0]]}))===1}));
  if(!opt.must&&agree.filter(Boolean).length<=agree.length/2){const no=agree.filter(a=>!a).length;
   await scene(ps,()=>circle({snd:['novote'],title:'لا تصويت اليوم',text:(no==1?'لاعب واحد غير متأكد':'غير المتأكدين: '+no)+'. تبدأ الليلة التالية.'}),3500);continue}
  /* التصويت */
  let cand=alive(),votes,x=null;
  for(let round=0;round<2;round++){
   votes=await Promise.all(alive().map(async p=>{const others=but(p,p.love).filter(o=>cand.includes(o));if(!others.length)return[p];
    if(!human(p))return[p,top(p,others)];
    const y=await ask(p,circle({log,snd:['who'],title:'🗳️ حان وقت القرار... من هو الجاسوس؟',sound:'drum',btns:others.map(o=>[o.name,o.i])}));return[p,others.find(o=>o.i===y)]}));
   const c=ps.map(()=>0);votes.forEach(([,t])=>t&&c[t.i]++);const max=Math.max(...c),lead=ps.filter(p=>c[p.i]==max);hist.push(...votes.filter(v=>v[1]));
   if(max&&lead.length==1){x=lead[0];break}
   if(!max||round)break;
   cand=lead;await scene(ps,()=>circle({snd:['tie'],title:'تعادل! جولة ثانية',text:lead.map(p=>p.name).join('، ')}),3500)}
  const gone=await out(x);
  log.push('🗳️ '+votes.filter(v=>v[1]).map(([a,b])=>a.name+' ← '+b.name).join('، '));
  if(x&&x!=wolf)for(const[f,t]of votes)if(t==x&&f.alive)alive().forEach(b=>{if(b!=f)sus[b.i][f.i]+=.4*W});if(x&&x.role=='jester')win='jester';
  await scene(ps,()=>circle({snd:x?named(x,'out'):['tie'],title:x?G(x,'خرج ','خرجت ')+x.name:'تعادل، لم يخرج أحد',text:(gone.length>1?'وخرج معه: '+gone.slice(1).map(p=>p.name).join('، ')+' — ':'')+votes.filter(a=>a[1]).map(([a,b])=>`${a.name} ← ${b.name}`).join(' | ')}),6000);
  end()}
 const T={village:'🎉 فازت القرية',wolf:G(wolf,'🐺 فاز الذئب','🐺 فازت الذئبة'),jester:'🃏 فاز المهرج',lovers:'💘 فاز العاشقان'};
 ps.forEach(p=>{const won=win=='lovers'?mixed(p):win=='jester'?p.role=='jester':!mixed(p)&&p.role!='jester'&&(p==wolf)==(win=='wolf'),v={title:T[win],img:win=='wolf'?'lose':'win',cls:'final '+(win=='wolf'?'night':'dawn'),names:[],text:ps.map(x=>x.name+': '+RL[x.role][0]+(x.love?' 💘':'')).join('، ')+' | ترتيب الخروج: '+(order.map(x=>x.name).join(' ← ')||'لا أحد')+' | أصوات ضد كل لاعب: '+(ps.map(x=>[x.name,hist.filter(v=>v[1]==x).length]).filter(a=>a[1]).map(a=>a.join(' ')).join('، ')||'لا تصويت'),reward:won?20:10,snd:win=='wolf'?['wolfwin'+sx(wolf)]:win=='village'?['villwin']:null,btns:[['الرئيسية',0]]};
  if(p.local){pay(v.reward);draw(v,()=>J.home())}else if(p.conn)p.conn.send({id:0,v})})}
const pay=n=>{J.save.coins+=n;J.save.games++;J.save[n==20?'wins':'losses']++;J.store()};

/* الردهة والغرف برمز */
const lib=()=>new Promise((ok,no)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
const make=(hosts)=>{const used=hosts.map(h=>h.i);let k=0;return CH.map((n,i)=>{const h=hosts.find(h=>h.i==i);return{i,name:h?h.name:n,alive:true,local:h&&h.local,conn:h&&h.conn}})};
function lobby(){let me=0;J.screen(`<h2>قرية الذئب</h2><p>اسمك <input id="nm" maxlength="12" value="${J.save.name=='ضيف'||CH.includes(J.save.name)?'':J.esc(J.save.name)}" placeholder="اسم الشخصية"></p><p>اختر شخصيتك</p><div class="pick">${CH.map((n,i)=>`<button type="button" data-c="${i}" class="${i?'':'sel'}" aria-label="${n}">${scene2d('f'+i)}</button>`).join('')}</div><p>الأدوار: ${SP.map(k=>`<label><input type="checkbox" data-r="${k}" checked> ${RL[k][0]}</label> `).join('')}</p><p>الصعوبة: <select id="lv">${LV.map((n,i)=>`<option value="${i}" ${i==2?'selected':''}>${n}</option>`).join('')}</select></p><p><label><input type="checkbox" id="rv" checked> كشف دور من يخرج ليلًا</label> <label><input type="checkbox" id="mv"> التصويت إلزامي كل نهار</label></p><button class="gold" id="solo">▶ ابدأ ضد الكمبيوتر</button><button id="room">🌐 أنشئ غرفة</button><p><input id="code" placeholder="رمز الغرفة" inputmode="numeric"><button id="join">انضم</button></p><p id="st"></p>`);
 document.querySelectorAll('[data-c]').forEach(m=>m.onclick=()=>{me=+m.dataset.c;document.querySelectorAll('[data-c]').forEach(x=>x.className=x==m?'sel':'')});
 const st=t=>{const s=document.querySelector('#st');if(s)s.textContent=t};
 const mine=()=>{opt={level:+document.querySelector('#lv').value,reveal:document.querySelector('#rv').checked,must:document.querySelector('#mv').checked};on_=[...document.querySelectorAll('[data-r]:checked')].map(x=>x.dataset.r);const n=document.querySelector('#nm').value.trim()||CH[me];const typed=document.querySelector('#nm').value.trim();J.save.name=typed||'ضيف';J.store();return{i:me,name:n,local:true}};
 J.on('solo',()=>village(make([mine()])));
 J.on('room',async()=>{const hosts=[mine()],code=10000+Math.random()*90000|0;st('جارٍ الإنشاء...');try{await lib()}catch(e){return st('تحتاج إلى الإنترنت.')}
  const peer=new Peer('jasus-'+code);let started=false;peer.on('error',()=>st('تعذر إنشاء الغرفة، أعد المحاولة.'));
  peer.on('open',()=>{J.show(`<h2>رمز الغرفة: ${code}</h2><p id="st">أنت وحدك الآن. المقاعد الفارغة يملؤها الكمبيوتر.</p><button class="gold" id="go">ابدأ</button>`);J.on('go',()=>{started=true;village(make(hosts.filter(h=>h.local||h.conn.open)))})});
  peer.on('connection',conn=>conn.on('data',d=>{const h=hosts.find(h=>h.conn==conn);
   if(!h){if(started||hosts.length>8)return conn.close();const free=[...CH.keys()].filter(i=>!hosts.some(x=>x.i==i)),i=free.includes(d.i)?d.i:free[0];
    let n=String(d.name).slice(0,12);if(hosts.some(x=>x.name==n))n+=' '+hosts.length;hosts.push({i,name:n,conn});st('اللاعبون: '+hosts.map(x=>x.name).join('، '));conn.send({id:0,v:{title:'انضممت، بانتظار المضيف',img:'f'+i}})}
   else{const p=live.find(p=>p.conn==conn);if(p&&p.wait&&p.wait.id==d.id)p.wait.end(d.val)}}))});
 J.on('join',async()=>{const c=document.querySelector('#code').value.trim(),n=mine();st('جارٍ الانضمام...');try{await lib()}catch(e){return st('تحتاج إلى الإنترنت.')}
  const peer=new Peer();peer.on('error',()=>st('الغرفة غير موجودة.'));peer.on('open',()=>{const conn=peer.connect('jasus-'+c,{reliable:true});conn.on('open',()=>conn.send({i:n.i,name:n.name}));
   conn.on('data',({id,v})=>{if(v.reward)pay(v.reward);draw(v,val=>{if(v.reward)return J.home();conn.send({id,val});draw({...v,walk:false,attack:false,input:false,btns:[],bubble:null,sound:null,text:'بانتظار البقية...'})})});conn.on('close',()=>st('انقطع الاتصال.'))})})}
let live=[];const run=village;village=ps=>{live=ps;return run(ps)};
const oldMenu=window.menuExtra;window.menuExtra=()=>{oldMenu();document.querySelector('.menu').insertAdjacentHTML('afterbegin','<button class="gold" id="anime">🏘️ قرية الذئب</button>');J.on('anime',lobby)};

/* القائمة: اللعب ضد الكمبيوتر فقط، ثم الدخول */
function entry(){J.next=lobby;J.screen(`<h1>لعبة الجاسوس</h1><p>اكشفوا الذئب قبل أن يقضي على القرية</p><div class="menu"><button class="gold" id="guest">🎮 اللعب بدون حساب</button><button id="signin">🔐 تسجيل الدخول</button></div>`);J.on('guest',lobby);J.on('signin',loginScreen)}
const before=window.menuExtra;window.menuExtra=()=>{before();const m=document.querySelector('.menu'),set=m.querySelector('#set');m.innerHTML=`<p>🪙 ${J.save.coins}</p><button class="gold" id="anime">🤖 اللعب مع الكمبيوتر</button><button class="gold" id="salfa">🗣️ برا السالفة</button><button id="friend">👥 برا السالفة مع صديق</button><button id="ad">📺 شاهد إعلانًا واحصل على 40 🪙</button><p id="adm"></p>`;m.append(set);J.on('anime',entry);J.on('salfa',()=>cats());J.on('friend',()=>cats(true));J.on('ad',rewardAd)};
