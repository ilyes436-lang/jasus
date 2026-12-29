const ORD=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة'];
/* مشهد سينمائي مع عواء وصوت الراوي */
window.banner=(title,text,howl,art='')=>new Promise(done=>{const d=document.createElement('div');d.id='scene';d.innerHTML=`<h1>${title}</h1><p>${text}</p><div style="width:min(420px,90vw);margin:auto">${art}</div><small>اضغط للمتابعة</small>`;document.body.append(d);
 if(window.speechSynthesis)speechSynthesis.cancel();speak(title+'. '+text,.5);
 if(howl&&!J.save.mute)try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(250,0);o.frequency.linearRampToValueAtTime(620,.8);o.frequency.linearRampToValueAtTime(330,2.4);g.gain.value=.12;g.gain.linearRampToValueAtTime(0,2.5);o.connect(g).connect(a.destination);o.start();o.stop(2.5)}catch(e){}
 const end=()=>{clearTimeout(t);d.remove();done()},t=setTimeout(end,4500);d.onclick=end});

/* عرض واحد للمضيف والصديق */
let heard=0;
function render(d,reply){if(d.log.length<heard)heard=0;d.log.slice(heard).forEach((l,i)=>speak(l,.7+(i%4)*.25));heard=d.log.length;
 J.screen(`<h2>${J.esc(d.title)}</h2><p>${J.esc(d.info)}</p><div id="log">${d.log.map(J.esc).join('<br>')}</div><p>${J.esc(d.ask||'بانتظار اللاعب الآخر...')}</p>${d.input?`<input id="h" maxlength="60">${J.save.voice?'<button id="mic">🎤 تكلم</button>':''}<button class="gold" id="ok">أرسل</button><p id="err"></p>`:''}${(d.btns||[]).map((b,i)=>`<button data-b="${i}">${J.esc(b)}</button>`).join('')}`);
 const l=document.querySelector('#log');l.scrollTop=1e5;
 document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>reply(+b.dataset.b));
 if(!d.input)return;const h=document.querySelector('#h');
 J.on('ok',()=>h.value.trim()&&reply(h.value.trim().slice(0,60)));
 if(J.save.voice)J.on('mic',()=>{const e=document.querySelector('#err'),R=window.SpeechRecognition||window.webkitSpeechRecognition,fail=()=>e.textContent='الميكروفون غير متاح، اكتب تلميحك.';if(!R)return fail();const r=new R();r.lang='ar-DZ';r.onresult=v=>h.value=v.results[0][0].transcript;r.onerror=fail;r.start();e.textContent='أستمع...'})}

async function round(ci,conn,friend){const [title,...words]=CATS[ci],w=rnd(words),humans=conn?2:1,log=[];
 const names=[J.save.name,...(conn?[friend+' (صديق)']:[]),...shuffle([...NAMES]).slice(0,5-humans)],out=Math.random()*5|0;
 const data=(p,x)=>({title,log,info:out==p?'🤫 أنت برا السالفة! خمّن من التلميحات.':'الكلمة السرية: '+w[0],...x});
 const ask=(p,x)=>new Promise(done=>{const other=data(1-p,{});if(p){render(other);conn.once('data',done);conn.send(data(1,x))}else{if(conn)conn.send(other);render(data(0,x),done)}});
 const lv=J.save.slv??2,MIN=[2,3,3,4,5][lv],MAX=MIN+3;
 /* لكل لاعب درجة شك مبنية على الكلام العلني فقط */
 const sus=[0,0,0,0,0],heardH=[],used=new Set,mine=w.slice(1),alien=words.filter(x=>x!=w).flatMap(x=>x.slice(1)).filter(h=>!mine.includes(h));
 const say=h=>{const f=['شيء له علاقة بـ«#»','يخطر ببالي: #','#، وأظنكم فهمتم','فكروا في «#»','أنا أقول: #','#... هذا يكفي'],free=f.filter(t=>!used.has(t+h)),t=rnd(free.length?free:f);used.add(t+h);return t.replace('#',h)};
 const vague=()=>rnd(['أعرفه منذ صغري','رأيته أكثر من مرة','الكل سمع به','لا أريد أن أفضحه','تلميحي قريب من الذي قبلي','ليس صعبًا إن فكرتم']);
 let r=0;
 for(;r<MAX;r++){await banner('الجولة '+(ORD[r]||r+1),'أعطوا تلميحاتكم');
  for(let i=0;i<5;i++){let t,h;
   if(i<humans){t=String(await ask(i,{ask:'دورك: تلميح دون ذكر الكلمة',input:true,btns:['⏭ تخطّي']})).replace(/^0$/,'(تخطّى)');
    h=[...mine,...alien].find(x=>t.includes(x));if(!h&&t!='(تخطّى)')heardH.push(t.slice(0,25))}
   else if(i==out){/* لا يعرف الكلمة: يعيد ما سمعه، وقد يخطئ */
    if(Math.random()<[.5,.35,.22,.12,.06][lv])h=rnd(alien);else if(heardH.length&&Math.random()<[.5,.65,.75,.85,.9][lv])h=rnd(heardH);
    t=h?say(h):vague()}
   else{if(Math.random()<[.1,.15,.25,.3,.35][lv])t=vague();else{h=rnd(mine);t=say(h)}}
   if(h){heardH.push(h);sus[i]+=mine.includes(h)?-1:alien.includes(h)?3:0}else sus[i]+=.5;
   log.push(`${names[i]}: ${t}`)}
  if(r+1<MIN)continue;
  let yes=0;for(let p=0;p<humans;p++)if(await ask(p,{ask:'نصوّت الآن؟ (يكفي موافقة الأغلبية)',btns:['🗳️ نصوت','➡️ نكمل جولة أخرى']})===0)yes++;
  for(let i=humans;i<5;i++)if(Math.random()<.35+(r+1-MIN)*.25)yes++;
  if(yes>=3)break;
  if(r+1<MAX)log.push(`الموافقون على التصويت: ${yes} من 5، نكمل.`)}
 const c=[0,0,0,0,0],others=i=>[0,1,2,3,4].filter(x=>x!=i),noise=[8,5,3,1.5,.8][lv];
 for(let i=0;i<5;i++){let v;
  if(i<humans){const o=others(i);v=o[await ask(i,{ask:'من برا السالفة؟',btns:o.map(x=>names[x])})]}
  else v=others(i).map(x=>[sus[x]+Math.random()*noise,x]).sort((p,q)=>q[0]-p[0])[0][1];
  c[v]++;log.push(`🗳️ ${names[i]} ← ${names[v]}`)}
 const top=Math.max(...c);let caught=c[out]==top&&c.filter(x=>x==top).length==1,saved=false;
 if(caught){if(out>=humans)saved=Math.random()<[.05,.15,.25,.4,.55][lv];else{const o=shuffle(words.map(x=>x[0]));saved=o[await ask(out,{ask:'انكشفت! خمّن الكلمة',btns:o})]==w[0]}}
 log.push(`برا السالفة: ${names[out]}، والكلمة: ${w[0]}`);
 if(caught&&!saved){const said=log.filter(l=>l.startsWith(names[out]+': ')).pop();log.push('😂 الجميع: هههههههه!');await banner('😂 هههههههه',J.esc(names[out]+' برا السالفة! '+(said||'')))}
 const win=p=>(p==out)==(!caught||saved),text=p=>win(p)?'🎉 فزت +20 🪙':'خسرت +10 🪙';
 reward(win(0));
 if(conn){conn.send(data(1,{ask:text(1),win:win(1)}))}
 render(data(0,{ask:text(0),btns:['جولة جديدة']}),()=>round(ci,conn,friend))}
function reward(win){J.save.coins+=win?20:10;J.save.games++;J.save[win?'wins':'losses']++;J.store()}

/* اللعب مع صديق (اتصال مباشر PeerJS) */
const loadPeer=()=>new Promise((ok,no)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
const note=t=>J.screen(`<p>${t}</p>`);
async function invite(ci){if(!location.protocol.startsWith('http'))return note('لمشاركة رابط يجب نشر الموقع أولًا (انظر README).');
 note('جارٍ إنشاء الغرفة...');try{await loadPeer()}catch(e){return note('تعذر الاتصال، تحقق من الإنترنت.')}
 const peer=new Peer();peer.on('error',()=>note('تعذر إنشاء الغرفة، أعد المحاولة.'));
 peer.on('open',id=>{const url=location.href.split(/[?#]/)[0]+'?room='+id;
  J.screen(`<h2>ادعُ صديقك</h2><p style="word-break:break-all">${url}</p><button class="gold" id="share">📤 مشاركة الرابط</button><p>أبقِ هذه الصفحة مفتوحة حتى ينضم.</p>`);
  J.on('share',()=>navigator.share?navigator.share({title:'لعبة الجاسوس',url}).catch(()=>{}):navigator.clipboard.writeText(url).then(()=>document.querySelector('#share').textContent='نُسخ الرابط'))});
 let taken=false;peer.on('connection',conn=>{if(taken)return conn.close();taken=true;conn.once('data',n=>round(ci,conn,String(n).slice(0,15)));conn.on('close',()=>note('انقطع اتصال صديقك.'))})}
async function join(id){note('جارٍ الانضمام...');try{await loadPeer()}catch(e){return note('تعذر الاتصال بالإنترنت.')}
 const peer=new Peer();peer.on('error',()=>note('الغرفة غير موجودة أو أُغلقت.'));
 peer.on('open',()=>{const c=peer.connect(id,{reliable:true});c.on('open',()=>{c.send(J.save.name);note('انضممت، بانتظار المضيف...')});
  c.on('data',d=>{if('win'in d)reward(d.win);render(d,v=>{c.send(v);render({...d,ask:'',btns:[],input:false})})});c.on('close',()=>note('أغلق المضيف الغرفة.'))})}
addEventListener('load',()=>{const id=new URLSearchParams(location.search).get('room');if(id)join(id)});
