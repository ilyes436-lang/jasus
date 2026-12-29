const ROLES={villager:['🧑‍🌾','القروي','ابحث عن الأشرار وصوّت ضدهم.'],wolf:['🐺','المستذئب','اختر ضحية كل ليلة مع فريقك.'],spy:['🕵️','الجاسوس','من فريق الأشرار، ويظهر للعرّافة بريئًا.'],seer:['🔮','العرّافة','تكشف فريق لاعب كل ليلة.'],guard:['🛡️','الحارس','يحمي لاعبًا كل ليلة، ولا يكرره ليلتين متتاليتين.'],witch:['🧙','الساحرة','جرعة إنقاذ وجرعة سم، كل واحدة مرة.'],hunter:['🏹','الصياد','عند خروجه يأخذ معه لاعبًا.'],jester:['🃏','المهرج','يفوز وحده إن أخرجه التصويت.'],mayor:['👑','العمدة','صوته بصوتين.'],angel:['👼','الملاك','ينجو من أول موت.']};
const SPECIAL=['seer','guard','witch','hunter','jester','mayor','angel'];
const NAMES='أمين ليلى سمير نور ياسين مريم كريم سارة وليد هدى رياض أسماء فؤاد ريم نبيل إيمان طارق سلمى عادل دنيا'.split(' ');
// [الاسم، عشوائية، تأثر بالآخرين، جرأة على الاتهام]
const TYPES=[['الذكي',.3,.2,.6],['المتهور',1.6,.3,1],['الهادئ',.5,.3,.25],['المشكك',.8,.1,.8],['المخادع',.6,.6,.7],['المتردد',1,1.2,.35],['الجريء',.7,.2,.95]];
const evil=r=>r=='wolf'||r=='spy';
const rnd=a=>a[Math.random()*a.length|0];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- منطق اللعبة والذكاء المحلي ---- */
function create(cfg){
 let deck=[];for(let i=0;i<cfg.wolves;i++)deck.push('wolf');for(let i=0;i<cfg.spies;i++)deck.push('spy');
 deck.push(...shuffle([...cfg.special]).slice(0,cfg.n-deck.length));while(deck.length<cfg.n)deck.push('villager');shuffle(deck);
 const names=shuffle([...NAMES]);
 return {level:cfg.level,votes:{},saved:true,poison:true,last:null,winner:null,
  p:deck.map((role,i)=>({i,role,name:i?names[i]:cfg.name,human:!i,alive:true,angel:role=='angel',type:rnd(TYPES),sus:Array(cfg.n).fill(0),known:{}}))};
}
const alive=g=>g.p.filter(x=>x.alive);
// تقدير الشك من منظور لاعب واحد: لا يقرأ إلا ما يحق له معرفته
function score(g,me,t){
 if(evil(me.role)&&evil(g.p[t].role))return -99;
 if(t in me.known)return me.known[t]?50:-50;
 return me.sus[t]+(Math.random()-.5)*me.type[1]*[4,2,.8][g.level];
}
const best=(g,me,list)=>list.map(t=>[score(g,me,t.i),t]).sort((a,b)=>b[0]-a[0])[0][1];
function hear(g,from,to,w){for(const b of alive(g))if(b.i!=from){
 if(b.i==to)b.sus[from]+=w*1.5;else b.sus[to]+=w*b.type[2]*(1-Math.max(-.5,Math.min(.8,b.sus[from]/5)))}}
// kill: يعيد قائمة الخارجين (الصياد الافتراضي ينتقم تلقائيًا)
function kill(g,x,out=[]){
 if(!x.alive)return out;
 if(x.angel){x.angel=false;return out}
 x.alive=false;out.push(x);
 if(x.role=='hunter'&&!x.human&&alive(g).length)kill(g,best(g,x,alive(g)),out);
 return out;
}
function check(g){
 const a=alive(g),e=a.filter(x=>evil(x.role)).length;
 if(!g.winner){if(!e)g.winner='village';else if(e>=a.length-e)g.winner='evil'}
 return g.winner;
}
function tally(g,votes){
 const c={};for(const [v,t] of Object.entries(votes))if(t!=null)c[t]=(c[t]||0)+(g.p[v].role=='mayor'?2:1);
 const s=Object.entries(c).sort((a,b)=>b[1]-a[1]);
 return !s.length||(s[1]&&s[1][1]==s[0][1])?null:g.p[s[0][0]];
}
if(typeof module!='undefined')module.exports={create,alive,best,kill,check,tally,hear,evil};
else ui();

/* ---- الواجهة ---- */
function ui(){
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
let save={name:'ضيف',av:'🧔',xp:0,games:0,wins:0,losses:0,mute:false,calm:false,coins:0,open:[],voice:false};
try{Object.assign(save,JSON.parse(localStorage.jasus||'{}'))}catch(e){}
const store=()=>{try{localStorage.jasus=JSON.stringify(save)}catch(e){}};
let ac;
function sound(...f){if(save.mute)return;try{ac=ac||new AudioContext();f.forEach((hz,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.18;o.frequency.value=hz;v.gain.setValueAtTime(.12,t);v.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.4)})}catch(e){}}
const show=h=>{app.innerHTML=h;scrollTo(0,0)};
const on=(id,f)=>$('#'+id).onclick=f;
const back='<button id="home" class="exit">خروج ✕</button>';
function screen(h){show(h+back);on('home',home)}
function home(){document.body.className='';document.body.classList.toggle('calm',save.calm);
 show(`<img class="logo" src="icon.svg" alt=""><h1>لعبة الجاسوس</h1><p lang="fr">Loup Garou</p><div class="menu"><button class="gold" id="play">🤖 العب ضد الكمبيوتر</button><button id="chars">🎭 الشخصيات</button><button id="how">📖 كيفية اللعب</button><button id="ach">🏆 الإنجازات</button><button id="set">⚙️ الإعدادات</button></div>`);
 on('play',setup);on('chars',()=>screen('<h2>الشخصيات</h2><div class="grid">'+Object.values(ROLES).map(r=>`<div class="card"><i>${r[0]}</i><b>${r[1]}</b>${r[2]}</div>`).join('')+'</div>'));
 on('how',()=>screen('<h2>كيفية اللعب</h2><p>في الليل تستعمل الشخصيات قدراتها. في النهار تُعلن الأحداث، ثم نقاش فتصويت، ويخرج صاحب أكثر الأصوات (عند التعادل لا يخرج أحد).</p><p>تفوز القرية بإخراج كل المستذئبين والجواسيس. يفوز الأشرار عندما يساوي عددهم عدد الباقين. المهرج يفوز إن أخرجه التصويت.</p>'));
 on('ach',()=>{const l=Math.floor(save.xp/100)+1,rank=['مبتدئ','محقق','خبير','سيّد القرية','أسطورة'][Math.min(4,(l-1)/3|0)];
  screen(`<h2>${save.av} ${esc(save.name)}</h2><p>المستوى ${l} (${rank})، ${save.xp} XP</p><p>المباريات ${save.games}، الانتصارات ${save.wins}، الهزائم ${save.losses}</p>`+[['🌙 أول مباراة',save.games>0],['🏅 أول فوز',save.wins>0],['🥇 عشرة انتصارات',save.wins>9],['👑 المستوى 10',l>9]].map(a=>`<p class="${a[1]?'':'dead'}">${a[0]}</p>`).join(''))});
 on('set',settings);window.menuExtra&&menuExtra()}
function settings(){screen(`<h2>الإعدادات</h2><p>الاسم <input id="nm" maxlength="15" value="${esc(save.name)}"></p><p>الصورة <select id="av">${['🧔','🧕','👳','👩','🧑','🦊'].map(a=>`<option ${a==save.av?'selected':''}>${a}</option>`).join('')}</select></p><p><label><input type="checkbox" id="mu" ${save.mute?'checked':''}> كتم الصوت</label></p><p><label><input type="checkbox" id="ca" ${save.calm?'checked':''}> تقليل المؤثرات</label></p><button class="gold" id="ok">حفظ</button>`);
 on('ok',()=>{save.name=$('#nm').value.trim()||'ضيف';save.av=$('#av').value;save.mute=$('#mu').checked;save.calm=$('#ca').checked;store();home()})}
const opts=(a,b,s,u='')=>{let h='';for(let i=a;i<=b;i++)h+=`<option value="${i}" ${i==s?'selected':''}>${i} ${u}</option>`;return h};
function setup(){screen(`<h2>مباراة جديدة</h2><p>اللاعبون <select id="n">${opts(5,20,8)}</select></p><p>المستذئبون <select id="w">${opts(1,6,1)}</select> الجواسيس <select id="s">${opts(0,3,0)}</select></p><p>الصعوبة <select id="l"><option value="0">سهل</option><option value="1" selected>متوسط</option><option value="2">صعب</option></select></p><p>النقاش <select id="d">${[30,60,120].map(x=>`<option>${x}</option>`).join('')}</select> التصويت <select id="v">${[20,40,60].map(x=>`<option>${x}</option>`).join('')}</select> ثانية</p><p>${SPECIAL.map(r=>`<label><input type="checkbox" value="${r}" checked> ${ROLES[r][1]}</label> `).join('')}</p><p id="err"></p><button class="gold" id="go">ابدأ المباراة</button>`);
 on('go',()=>{const c={n:+$('#n').value,wolves:+$('#w').value,spies:+$('#s').value,level:+$('#l').value,d:+$('#d').value,v:+$('#v').value,name:save.name,special:[...app.querySelectorAll('input:checked')].map(x=>x.value)};
  if(c.wolves+c.spies>=c.n/2)return $('#err').textContent='يجب أن يكون الأشرار أقل من نصف اللاعبين.';play(c)})}

async function play(cfg){
 const g=create(cfg),me=g.p[0];let log=[],timer;
 const say=t=>{log.push(t);window.speak&&speak(t);const l=$('#log');if(l){l.innerHTML+=`<div>${esc(t)}</div>`;l.scrollTop=l.scrollHeight}};
 const board=()=>'<div class="grid">'+g.p.map(x=>`<div class="card ${x.alive?'':'dead'}"><i>${x.human?save.av:x.alive?'👤':'💀'}</i><b>${x.i+1}. ${esc(x.name)}</b>${g.winner?ROLES[x.role][1]:x.human?'أنت':''}</div>`).join('')+'</div>';
 // شاشة واحدة لكل اختيار، مع عدّاد اختياري
 const ask=(title,list,sec,skip='تخطّي')=>new Promise(done=>{clearInterval(timer);
  show(`<h2>${title}</h2><p>${ROLES[me.role][0]} ${ROLES[me.role][1]} <span id="t"></span></p><div id="log">${log.map(t=>`<div>${esc(t)}</div>`).join('')}</div>${list.length?'<p>اضغط على الشخص المحدد بالدائرة الحمراء</p>':''}${stage(g,list,!document.body.classList.contains('day'))}<div><button class="gold" data-i="">${skip}</button></div><button id="quit" class="exit">خروج ✕</button>`);
  $('#log').scrollTop=1e5;on('quit',()=>location.reload());
  const end=v=>{clearInterval(timer);done(v)};
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>end(b.dataset.i===''?null:g.p[b.dataset.i]));
  if(sec){let s=sec;const f=()=>{$('#t').textContent='⏳ '+s;if(s--<=0)end(null)};f();timer=setInterval(f,1000)}});
 const out=async x=>{const dead=kill(g,x);for(const d of dead){say(`💀 خرج ${d.name}.`);
   if(d.human&&d.role=='hunter'){const t=await ask('اختر من يخرج معك',alive(g));if(t)await out(t)}}};
 show(`<h2>دورك السري</h2><div class="card flip"><i>${ROLES[me.role][0]}</i><h2>${ROLES[me.role][1]}</h2><p>${ROLES[me.role][2]}</p></div><button class="gold" id="ok">ابدأ الليل</button>`);
 sound(330,440,550);await new Promise(r=>on('ok',r));

 for(let day=1;!check(g);day++){
  document.body.classList.remove('day');sound(440,330,220);await scene('🌙 الليلة '+(ORD[day-1]||day),'نام أهل القرية... والذئب يراقبهم من بعيد',true,stage(g,[],true));say(`🌙 الليلة ${day}`);
  const has=r=>alive(g).find(x=>x.role==r),others=x=>alive(g).filter(y=>y!=x);
  // 1) الحارس
  let G=has('guard'),shield=null;
  if(G){const list=alive(g).filter(x=>x.i!=g.last);shield=G.human?await ask('من تحمي؟',list):rnd(list);g.last=shield?shield.i:null}
  // 2) الأشرار
  const prey=alive(g).filter(x=>!evil(x.role));let victim=me.alive&&evil(me.role)?await ask('🐺 أيها الذئب، من تقتل من الناس؟',prey):null;
  if(!victim){const lead=alive(g).find(x=>evil(x.role));victim=g.level?prey.map(x=>[x.sus.length*Math.random()-lead.sus[x.i],x]).sort((a,b)=>b[0]-a[0])[0][1]:rnd(prey)}
  // 3) العرّافة
  const S=has('seer');
  if(S){const list=others(S).filter(x=>!(x.i in S.known));if(list.length){const t=S.human?await ask('من تكشف؟',list):best(g,S,list);
    if(t){S.known[t.i]=t.role=='wolf';if(S.human)say(`🔮 ${t.name}: ${t.role=='wolf'?'مستذئب':'يبدو بريئًا'}`)}}}
  if(victim==shield)victim=null;
  // 4) الساحرة
  const W=has('witch');let poisoned=null;
  if(W){if(victim&&g.saved){const save_=W.human?await ask(`الضحية ${esc(victim.name)}. هل تنقذها؟`,[victim],0,'لا'):(victim==W||Math.random()<.4?victim:null);if(save_){victim=null;g.saved=false}}
   if(g.poison){let t=null;if(W.human)t=await ask('سمّ لاعبًا؟',others(W));else if(day>1){const c=best(g,W,others(W));if(c.sus&&W.sus[c.i]>2.5)t=c}if(t){poisoned=t;g.poison=false}}}
  g.votes={};const before=alive(g).length;
  document.body.classList.add('day');sound(330,440,660);await scene('☀️ طلع النهار',victim||poisoned?'وقع شيء في الليل...':'استيقظت القرية بسلام',false,stage(g,[],false,true));say(`☀️ النهار ${day}`);
  if(victim)await out(victim);if(poisoned)await out(poisoned);
  if(alive(g).length==before)say('مرّت الليلة بسلام.');
  if(check(g))break;
  // النقاش
  const lastVote=g.prev||{};
  for(const b of shuffle(alive(g).filter(x=>!x.human))){
   const t=best(g,b,alive(g).filter(x=>x!=b)),accuser=Object.keys(lastVote).find(v=>lastVote[v]==b.i&&g.p[v].alive);
   if(b.role=='seer'&&Object.entries(b.known).some(([i,e])=>e&&g.p[i].alive)){const i=Object.keys(b.known).find(i=>b.known[i]&&g.p[i].alive);say(`${b.name}: أنا متأكد من رقم ${+i+1}، صوّتوا عليه!`);hear(g,b.i,+i,2)}
   else if(accuser&&Math.random()<.5){say(`${b.name}: يا ${g.p[accuser].name}، لماذا صوّتّ ضدي؟`);hear(g,b.i,+accuser,.5)}
   else if(Math.random()<b.type[3]){say(`${b.name}: ${rnd(['أشك في اللاعب رقم','أعتقد أن الخطر هو رقم','تقلقني تصرفات رقم'])} ${t.i+1} (${t.name}).`);hear(g,b.i,t.i,1)}
   else say(`${b.name}: ${rnd(['يجب أن نفكر جيدًا قبل التصويت.','أعتقد أن الجاسوس بيننا.','لا أملك دليلًا بعد.'])}`);
  }
  if(me.alive){const t=await ask('النقاش: من تتهم؟',alive(g).filter(x=>x!=me),cfg.d);
   if(t){say(`${me.name}: أشك في رقم ${t.i+1}.`);hear(g,0,t.i,1.2);if(!t.human&&t.alive)say(`${t.name}: لست مذنبًا، راقبوا غيري.`)}}
  // التصويت
  const votes={};
  if(me.alive){const t=await ask('التصويت',alive(g).filter(x=>x!=me),cfg.v,'امتناع');if(t)votes[0]=t.i}
  for(const b of alive(g))if(!b.human)votes[b.i]=best(g,b,alive(g).filter(x=>x!=b)).i;
  sound(520,520);say('🗳️ '+Object.entries(votes).map(([v,t])=>`${g.p[v].name} ← ${g.p[t].name}`).join('، '));
  g.votes=g.prev=votes;
  for(const [v,t] of Object.entries(votes))if(g.p[t].alive)g.p[t].sus[v]+=.5;
  const x=tally(g,votes);
  if(!x)say('تعادل: لم يخرج أحد.');else{await out(x);if(x.role=='jester'&&!x.alive)g.winner='jester'}
  if(me.alive||g.winner||check(g))continue;
  await ask('خرجت من المباراة، تابع كمشاهد',[],0,'الليلة التالية');
 }
 const won=g.winner=='jester'?me.role=='jester':me.role!='jester'&&(g.winner=='evil')==evil(me.role);
 save.games++;save[won?'wins':'losses']++;save.xp+=won?60:20;save.coins+=won?50:20;store();
 won?sound(523,659,784,1046):sound(300,220,150);
 screen(`<h1 class="flip">${won?'🎉 فزت':'خسرت'}</h1><h2>الفائز: ${{village:'القرية',evil:'الأشرار',jester:'المهرج'}[g.winner]}</h2><p>+${won?60:20} XP، ناجون: ${alive(g).length} من ${g.p.length}</p>${board()}`);
}
window.J={save,store,show,screen,home,on,esc};
home();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
