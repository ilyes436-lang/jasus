/* رسوم 2D مسطحة: تدرجات ناعمة، ليل أزرق وضوء دافئ، شخصيات بلا ملامح (بأسلوب maven-islamic-2d) */
const ROBE=['#3f7d78','#8a4f6d','#5b6fa8','#b3703a','#6d7f4a','#9b4440','#7a5aa0','#c29a4b','#4b6b8c'];
const WRAP=['#efe6d2','#d9a0a0','#e9e2d4','#f1d79a','#cfd8c0','#efe6d2','#d8c4e6','#f4efe4','#c9d9e8'];
const WOMEN=[1,5,6,7];
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 [['nsky','#0d1433','#3a4a7c'],['dsky','#7db4cf','#f6d9a4'],['dune','#e8b470','#a8683c'],['ndune','#3c4874','#1a2045'],['wall','#6b78a3','#3d466c'],['dwall','#e3ad72','#a46a45'],['door','#ffd98e','#e08a3a'],['dawn','#6b5a96','#ffb978']]
 .map(([i,a,b])=>`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')+
 '<linearGradient id="lit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#ffc98a" stop-opacity=".38"/></linearGradient>'+
 '<radialGradient id="glow"><stop offset="0" stop-color="#ffbf6a" stop-opacity=".75"/><stop offset="1" stop-color="#ffbf6a" stop-opacity="0"/></radialGradient></defs></svg>');

const svg=(body,vb='0 0 854 480',fit='xMidYMid slice')=>`<svg class="art" viewBox="${vb}" preserveAspectRatio="${fit}">${body}</svg>`;
/* مشاهد القرية: على الهاتف العمودي تظهر كاملة، والسماء والأرض تملآن الباقي */
const wide=(body,n=true)=>innerHeight>innerWidth?svg(`<rect x="-900" y="-1500" width="2700" height="1501" fill="${n?'#0d1433':'#7db4cf'}"/>`+body+`<rect x="-900" y="479" width="2700" height="1500" fill="${n?'#1a2045':'#a8683c'}"/>`,'120 0 614 480','xMidYMid meet'):svg(body);
const room=()=>'<rect x="-900" y="-1500" width="2700" height="3500" fill="url(#wall)"/>'+(innerHeight>innerWidth?'':'<rect x="-900" y="370" width="2700" height="1500" fill="#3a2b33"/>');
/* خانة واحدة في الشاشة المقسومة */
function cell(k,i,here){
 if(k=='s'&&innerHeight>innerWidth){ /* على الهاتف: سرير من الأعلى، الوجه واضح */
  const w=WRAP[i],f=WOMEN.includes(i),cover='M14 112Q65 92 116 112L120 214Q65 224 10 214Z';
  return svg(room()+glow(65,110,120)+'<rect x="6" y="26" width="118" height="196" rx="14" fill="#8c6a52"/><rect x="20" y="38" width="90" height="52" rx="18" fill="#efe6d2"/>'+
  (here?(f?`<ellipse cx="65" cy="80" rx="35" ry="38" fill="${w}"/>`:'')+`<ellipse cx="65" cy="82" rx="23" ry="27" fill="#d3a67f"/>`+(f||!(i%3)?'':'<path d="M46 90Q50 118 65 118Q80 118 84 90Q65 105 46 90Z" fill="#2b211d"/>')+
   `<path d="M39 76Q40 42 65 42Q90 42 91 76Q65 58 39 76Z" fill="${w}"/><path d="${cover}" fill="${ROBE[(i+3)%9]}"/><path d="${cover}" fill="url(#lit)"/><text class="zz" x="92" y="40" font-size="24" fill="#f4ead2">z z</text>`:''),'0 0 130 228','xMidYMid meet')}
 if(k=='s')return svg(room()+glow(230,260,220)+'<rect x="200" y="340" width="470" height="55" rx="18" fill="#8c6a52"/><rect x="215" y="318" width="100" height="45" rx="22" fill="#efe6d2"/>'+
  (here?at(470,345,1,`<g transform="rotate(-90) translate(0 -20) scale(1.5)">${man(i)}</g>`)+`<path d="M330 390Q340 290 450 300Q600 305 680 390Z" fill="${ROBE[(i+3)%9]}"/><path d="M330 390Q340 290 450 300Q600 305 680 390Z" fill="url(#lit)"/><text class="zz" x="300" y="260" font-size="60" fill="#f4ead2">z z</text>`:''),'195 190 500 230','xMidYMid meet');
 return svg(`<rect x="-900" y="-1500" width="2700" height="1900" fill="url(#dsky)"/><rect x="-900" y="390" width="2700" height="1500" fill="#d99c63"/>`+house(427,400,2.1,false,here)+(here?glow(427,310,150)+at(427,445,1.35,man(i),'step'):''),'285 120 284 345','xMidYMid meet')}
/* ساحة عمودية للهاتف */
const tallSquare=()=>svg('<rect width="480" height="854" fill="url(#dsky)"/><circle cx="390" cy="120" r="34" fill="#fff3c4"/><path d="M0 330Q120 270 260 320T480 300V854H0Z" fill="url(#dune)" opacity=".75"/><path d="M0 390Q160 350 300 385T480 370V854H0Z" fill="url(#dune)"/>'+house(90,345,.6,false)+house(230,325,.5,false)+house(385,340,.65,false)+
 '<ellipse cx="240" cy="560" rx="210" ry="190" fill="#7b4a2c" opacity=".22"/>'+glow(240,540,120)+at(240,565,1.1,fire),'0 0 480 854');
const glow=(x,y,r)=>`<circle class="flick" cx="${x}" cy="${y}" r="${r}" fill="url(#glow)"/>`;
/* شخص واقف؛ (0,0) بين قدميه، طوله نحو 170 */
function man(i){const c=ROBE[i],w=WRAP[i],f=WOMEN.includes(i),robe='M-22-112Q-40-60-38-6Q0 6 38-6Q40-60 22-112Q0-124-22-112Z';
 return `<ellipse rx="44" ry="7" opacity=".28"/><path d="${robe}" fill="${c}"/><path d="${robe}" fill="url(#lit)"/><path d="M-20-104Q-34-78-22-52M20-104Q34-78 22-52" stroke="${c}" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="-22" cy="-50" r="6" fill="#c49673"/><circle cx="22" cy="-50" r="6" fill="#c49673"/><path d="M-30-60Q0-52 30-60" stroke="#000" stroke-opacity=".3" stroke-width="7" fill="none"/>`+
 (f?`<path d="M-24-104Q-30-168 0-168Q30-168 24-104Q0-92-24-104Z" fill="${w}"/><ellipse cy="-136" rx="14" ry="17" fill="#d3a67f"/><path d="M-15-142Q0-160 15-142Q0-150-15-142Z" fill="${w}"/>`
   :`<ellipse cy="-134" rx="16" ry="19" fill="#c49673"/>${i%3?'<path d="M-13-130Q-10-104 0-105Q11-104 13-130Q0-118-13-130Z" fill="#2b211d"/>':''}<path d="M-19-142Q-18-166 0-166Q19-166 19-142Q0-150-19-142Z" fill="${w}"/><path d="M-17-150Q0-159 17-150" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/>`)}
const at=(x,y,s,h,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${h}</g></g>`;
const house=(x,y,s,night=true,open=false)=>at(x,y,s,
 `<rect x="-60" y="-118" width="120" height="118" fill="url(#${night?'wall':'dwall'})"/><rect x="-66" y="-128" width="132" height="12" rx="3" fill="${night?'#7d89b3':'#efc48a'}"/>`+
 [-36,0,36].map(v=>`<circle cx="${v}" cy="-103" r="4" fill="#2b2230"/>`).join('')+
 `<path d="M-22 0V-55A22 22 0 0 1 22-55V0Z" fill="${night||open?'url(#door)':'#6e452c'}"/><rect x="30" y="-80" width="18" height="18" fill="${night?'#ffd98e':'#6e452c'}"/>`+(night?glow(0,-40,80)+glow(39,-71,34):''));
const moon='<circle cx="730" cy="80" r="70" fill="#dfe6ff" opacity=".08"/><circle cx="730" cy="80" r="30" fill="#f4ead2"/><circle cx="716" cy="72" r="27" fill="#17214a"/>';
const stars=Array.from({length:60},(_,i)=>`<circle class="tw" style="animation-delay:${i%7*.4}s" cx="${Math.abs(Math.sin(i*12.9)*43758)%854|0}" cy="${Math.abs(Math.sin(i*78.2)*23421)%210|0}" r="${.7+i%3*.5}" fill="#f4ead2"/>`).join('');
const minaret=(x,y)=>at(x,y,1,'<path d="M-14 0V-170H14V0ZM-21-120H21V-112H-21ZM-10-200H10V-170H-10ZM-13-200L0-226 13-200Z" fill="#46537f"/><rect x="-4" y="-191" width="8" height="14" fill="#ffd98e"/>'+glow(0,-184,36));
const palm=(x,y,s,col)=>at(x,y,s,`<path d="M0 0Q14-70 6-140" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="${col}">`+
 [-160,-125,-90,-55,-20,15,-195].map(a=>`<path transform="translate(6 -140) rotate(${a})" d="M0 0Q34-20 76 8Q34-4 0 6Z"/>`).join('')+'</g>');
const sky=n=>n?'<rect width="854" height="480" fill="url(#nsky)"/>'+stars+moon:'<rect width="854" height="480" fill="url(#dsky)"/><circle cx="730" cy="80" r="80" fill="#fff3c4" opacity=".35"/><circle cx="730" cy="80" r="34" fill="#fff3c4"/>';
const land=(n,y=300)=>`<path d="M0 ${y}Q200 ${y-70} 430 ${y-10}T854 ${y-30}V480H0Z" fill="url(#${n?'ndune':'dune'})" opacity=".75"/><path d="M0 ${y+55}Q260 ${y-5} 520 ${y+50}T854 ${y+35}V480H0Z" fill="url(#${n?'ndune':'dune'})"/>`;
const hamlet=n=>sky(n)+(n?minaret(430,290):'')+land(n)+palm(60,350,1.1,n?'#141a38':'#5d6b3a')+palm(800,345,.9,n?'#141a38':'#5d6b3a')+house(180,345,.95,n)+house(330,325,.75,n)+house(550,330,.8,n)+house(700,355,1,n);
const wolfShape='<g fill="#10142c"><path d="M-95-55Q-130-80-118-105Q-105-78-70-72Q-20-95 35-72L52-108 66-84 80-106 86-74Q112-62 128-44L92-36Q66-22 52-28L58 0H42L30-30Q0-24-35-32L-45 0H-61L-56-38Q-70-20-78 0H-93L-84-42Z"/></g><circle class="tw" cx="80" cy="-62" r="4" fill="#ffc14d"/>';

const fire='<path d="M-30 4L26-10M-26-10L30 4" stroke="#5a3822" stroke-width="10" stroke-linecap="round"/><g class="fire"><path d="M-20-4Q-24-34 0-62Q4-34 20-30Q28-8 0-2Z" fill="#ff9a3c"/><path d="M-9-5Q-8-24 4-36Q16-14 0-4Z" fill="#ffe08a"/></g>';
function scene2d(n){const i=+n.slice(1);
 if(/^f\d$/.test(n))return svg(`<rect x="-90" y="-190" width="180" height="200" fill="url(#nsky)"/>${glow(30,-100,90)}${man(i)}`,'-55 -180 110 110');
 if(/^s\d$/.test(n))return cell('s',i,true);
 if(/^w\d$/.test(n))return cell('w',i,true);
 if((n=='square'||n=='circle')&&innerHeight>innerWidth)return tallSquare();
 if(n=='square'||n=='circle')return svg(sky(false)+land(false,190)+house(130,215,.6,false)+house(300,190,.5,false)+house(570,190,.5,false)+house(735,215,.65,false)+palm(30,260,1,'#5d6b3a')+palm(830,260,1,'#5d6b3a')+
  '<ellipse cx="427" cy="390" rx="300" ry="78" fill="#7b4a2c" opacity=".28"/>'+glow(427,375,110)+at(427,395,1,fire));
 if(n=='empty')return wide(hamlet(true));
 if(n=='night')return wide(hamlet(true)+at(90,460,.9,wolfShape,'prowl'));
 if(n=='hunt')return wide(hamlet(true)+'<rect width="854" height="480" fill="#7a1420" opacity=".18"/>'+at(200,455,1.7,wolfShape,'pounce2'));
 if(n=='door')return wide(sky(false)+land(false)+house(427,460,2.8,false,true)+glow(427,340,200)+'<rect class="leaf" x="366" y="250" width="62" height="210" fill="#6e452c"/><rect class="leaf r" x="427" y="250" width="62" height="210" fill="#5d3a26"/>');
 if(n=='win')return wide('<rect width="854" height="480" fill="url(#dawn)"/><circle class="rise" cx="427" cy="280" r="90" fill="#ffe7a6"/>'+land(false,330)+[0,1,2,3,4].map(k=>at(187+k*120,440,1,man(k*2%9),'step')).join(''),false);
 return wide(hamlet(true)+'<ellipse cx="427" cy="150" rx="300" ry="120" fill="#7a1420" opacity=".25"/>'+at(427,450,2,wolfShape));}
/* جالس حول النار */
const sitter=i=>`<svg viewBox="-55 -175 110 180">${man(i)}</svg>`;
