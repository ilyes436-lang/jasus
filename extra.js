/* كلمة:تلميح:تلميح — أول 5 أقسام مفتوحة */
const CATS=`حيوانات|أسد:له لبدة:يزأر|فيل:ضخم جدًا:له خرطوم|جمل:يصبر على العطش:له سنام|قط:يحب النوم:يموء|زرافة:رقبة طويلة:بقع|قرد:يحب الموز:يقلد|ذئب:يعوي:قطيع|أرنب:أذنان طويلتان:يقفز|تمساح:نهر:فكّ قوي|حصان:سباق:صهيل|خروف:صوف:العيد|دب:عسل:ينام شتاءً
ملابس|برنوس:يلبس شتاءً:له غطاء رأس|قفطان:للأعراس:مطرز|حذاء:زوج:تحت القدم|قبعة:تقي من الشمس:فوق الرأس|سروال:له رجلان:بجيوب|قميص:أزرار:ياقة|جلابة:طويلة:تقليدية|حايك:أبيض:تراثي|جورب:زوج:داخل الحذاء|حزام:على الخصر:إبزيم|قفاز:لليدين:البرد|معطف:ثقيل:الشتاء
لاعبو كرة|ميسي:أرجنتيني:قصير القامة|رونالدو:برتغالي:قفزته عالية|محرز:جزائري:يساره ساحرة|مبابي:فرنسي:سريع جدًا|نيمار:برازيلي:مراوغ|صلاح:مصري:ليفربول|بلماضي:مدرب:2019|بنزيما:الكرة الذهبية:ريال|هالاند:نرويجي:قوي|زيدان:نطحة:أنيق|ماجر:الكعب:1987|مودريتش:كرواتي:وسط الميدان
أكلات|كسكس:يوم الجمعة:حبيبات|شوربة:في رمضان:ساخنة|بوراك:مقرمش:ملفوف|بيتزا:دائرية:فيها جبن|رشتة:خيوط:مرق أبيض|شخشوخة:عجين مقطع:حارة|مطلوع:خبز:الطاجين|دولمة:محشوة:خضر|محاجب:رقيقة:حارة|غراتان:فرن:جبن
فواكه|تمر:نفطر به:من النخلة|بطيخ:صيفي:كبير وأحمر من الداخل|موز:أصفر:نقشره|رمان:حبات كثيرة:أحمر|تفاح:أحمر أو أخضر:شجرة|برتقال:عصير:فيتامين|عنب:عناقيد:صغير|تين:الخريف:حلو جدًا|فراولة:حمراء:بذور خارجها|خوخ:زغب:نواة
خضر|جزر:برتقالي:يحبه الأرنب|بصل:يبكينا:طبقات|طماطم:حمراء:للصلصة|بطاطا:نقليها:تحت التراب
مهن|طبيب:مئزر أبيض:يعالج|معلم:السبورة:يشرح|خباز:يستيقظ باكرًا:الفرن|شرطي:صفارة:ينظم
دول|الجزائر:صحراء واسعة:شمال إفريقيا|مصر:الأهرام:النيل|اليابان:جزر:تقنية|البرازيل:الأمازون:كرة القدم
مدن|سطيف:عين الفوارة:باردة|وهران:الباهية:البحر|قسنطينة:الجسور:الصخر|غرداية:وادي ميزاب:جنوبية
رياضات|سباحة:ماء:نظارات|ملاكمة:قفازات:حلبة|تنس:مضرب:شبكة|جري:مضمار:أحذية خفيفة
أثاث|سرير:للنوم:وسادة|طاولة:أربعة أرجل:نأكل عليها|خزانة:أبواب:للثياب|أريكة:للجلوس:مريحة
مواصلات|طائرة:أجنحة:مطار|قطار:سكة:عربات|دراجة:دواستان:توازن|سفينة:بحر:ميناء
المطبخ|ملعقة:للحساء:صغيرة|قدر:على النار:غطاء|سكين:حاد:يقطع|مقلاة:للزيت:لها مقبض
المدرسة|محفظة:على الظهر:ثقيلة|ممحاة:تصلح الخطأ:صغيرة|مسطرة:خط مستقيم:أرقام|دفتر:أوراق:نكتب فيه
طيور|ديك:الفجر:عرف|ببغاء:يقلد الكلام:ملون|نسر:يحلق عاليًا:جارح|بطريق:لا يطير:البرد
بحريات|قرش:أسنان:مخيف|أخطبوط:ثمانية أذرع:حبر|دلفين:ذكي:يقفز|سردين:صغير:معلب
حشرات|نحلة:عسل:تلسع|نملة:منظمة:صغيرة جدًا|فراشة:ألوان:يرقة|ناموسة:ليل:طنين
حلويات|زلابية:عسل:رمضان|مقروط:سميد:تمر|قلب اللوز:مربعات:سهرة|شوكولاتة:كاكاو:تذوب
مشروبات|قهوة:مرة:الصباح|شاي:نعناع:الصحراء|لبن:أبيض:مع الكسكس|عصير:فواكه:بارد
أجهزة|هاتف:في الجيب:يرن|ثلاجة:باردة:المطبخ|تلفاز:شاشة:جهاز تحكم|غسالة:تدور:ملابس
أماكن|مسجد:مئذنة:صلاة|سوق:زحام:بيع|مستشفى:مرضى:أسرّة|مكتبة:هدوء:كتب
رمضان|فانوس:نور:زينة|مدفع:صوت:الإفطار|سحور:قبل الفجر:أكل|تراويح:بعد العشاء:جماعة
فضاء|قمر:الليل:هلال|شمس:حارة:النهار|المريخ:أحمر:كوكب|صاروخ:انطلاق:وقود
آلات موسيقية|عود:أوتار:شرقي|طبل:نقر:صاخب|ناي:نفخ:قصب|بيانو:مفاتيح:كبير
الجسم|عين:ترى:رمش|قلب:ينبض:صدر|يد:خمس أصابع:نمسك بها|أنف:نشم:وسط الوجه`.split('\n').map(l=>l.split('|').map((x,i)=>i?x.split(':'):x));

/* موسيقى أصلية هادئة وغامضة */
let mc,mi=0;addEventListener('click',()=>{if(mc)return;mc=new AudioContext();const N=[220,262,330,311,294,262,247,208];
setInterval(()=>{if(J.save.mute||document.hidden){mi++;return}mc.resume();for(const[f,v,d]of[[N[mi%8]*2,.035,1.2],...(mi%4?[]:[[N[mi%8]/2,.05,2.6]])]){const o=mc.createOscillator(),g=mc.createGain(),t=mc.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mc.destination);o.start();o.stop(t+d)}mi++},650)});

window.speak=(t,pitch=1)=>{if(!J.save.voice||J.save.mute||!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.rate=.9;const L=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('ar')),a=L.find(v=>/natural|neural|google/i.test(v.name))||L[0];if(a)u.voice=a;u.pitch=pitch;speechSynthesis.speak(u)};

window.menuExtra=()=>{if(!J.save.v3){J.save.voice=true;J.save.v3=1;J.store()}const m=document.querySelector('.menu');m.insertAdjacentHTML('afterbegin',`<p>🪙 ${J.save.coins}</p><button class="gold" id="salfa">🗣️ برا السالفة</button><button id="friend">👥 العب مع صديق</button>`);
 m.insertAdjacentHTML('beforeend',`<button id="voice">${J.save.voice?'🎙️ الوضع: صوت':'⌨️ الوضع: كتابة'}</button><button id="ad">📺 إعلان تجريبي +100 🪙</button><button id="login">🔐 تسجيل الدخول</button>`);
 J.on('salfa',()=>cats());J.on('friend',()=>cats(true));J.on('login',loginScreen);
 J.on('voice',()=>{J.save.voice=!J.save.voice;J.store();J.home()});
 J.on('ad',()=>{let s=15;J.show('<h2>إعلان تجريبي</h2><p>لعبة الجاسوس: اجمع أصدقاءك الليلة!</p><p id="c"></p>');const t=setInterval(()=>{const c=document.querySelector('#c');if(!c)return clearInterval(t);c.textContent=s;if(!s--){clearInterval(t);J.save.coins+=100;J.store();J.home()}},1000)})};

function cats(f){const go=f?invite:round;J.screen(`<h2>اختر القسم</h2><p>🪙 ${J.save.coins}</p><p>الصعوبة: <select id="slv">${['سهل جدًا','سهل','متوسط','صعب','صعب جدًا'].map((n,i)=>`<option value="${i}" ${i==(J.save.slv??2)?'selected':''}>${n}</option>`).join('')}</select></p><p id="err"></p><div class="grid">${CATS.map((c,i)=>`<button data-c="${i}">${J.save.open.includes(i)||i<5?'':'🔒 500<br>'}${c[0]}</button>`).join('')}</div>`);
 document.querySelector('#slv').onchange=e=>{J.save.slv=+e.target.value;J.store()};
 document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const i=+b.dataset.c;if(i<5||J.save.open.includes(i))return go(i);
  if(J.save.coins<500)return document.querySelector('#err').textContent='تحتاج إلى 500 عملة.';
  if(confirm('فتح القسم بـ500 عملة؟')){J.save.coins-=500;J.save.open.push(i);J.store();cats(f)}})}

/* تسجيل الدخول: ضع إعدادات Firebase هنا */
const FIREBASE=null; // {apiKey:'',authDomain:'',projectId:'',appId:''}
function loginScreen(){J.screen(`<h2>تسجيل الدخول</h2><div class="menu"><button data-p="g">Google</button><button data-p="f">Facebook</button><input id="em" type="email" placeholder="البريد الإلكتروني"><input id="pw" type="password" placeholder="كلمة السر (6 أحرف)"><button data-p="in">دخول بالبريد</button><button data-p="up">حساب جديد</button><button data-p="x">👤 ضيف</button></div><p id="err"></p>`);
 document.querySelectorAll('[data-p]').forEach(b=>b.onclick=async()=>{const p=b.dataset.p,err=document.querySelector('#err');if(p=='x')return(J.next||J.home)();
  if(!FIREBASE)return err.textContent='هذه الطريقة تحتاج إلى إعداد Firebase أولًا (انظر README). العب كضيف حاليًا.';
  const em=document.querySelector('#em').value,pw=document.querySelector('#pw').value,u='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  try{const {initializeApp,getApps}=await import(u+'app.js'),A=await import(u+'auth.js');const a=A.getAuth(getApps()[0]||initializeApp(FIREBASE));
   const r=await(p=='g'?A.signInWithPopup(a,new A.GoogleAuthProvider):p=='f'?A.signInWithPopup(a,new A.FacebookAuthProvider):p=='in'?A.signInWithEmailAndPassword(a,em,pw):A.createUserWithEmailAndPassword(a,em,pw));
   J.save.name=(r.user.displayName||r.user.email||'لاعب').split('@')[0].slice(0,15);J.store();(J.next||J.home)()}catch(e){err.textContent='تعذر الدخول: '+(e.code||e.message)}})}

/* إعلانات بمكافأة: Google AdSense H5 Games Ads. ضع معرّف الناشر هنا بعد قبولك */
const ADSENSE=''; // مثال: 'ca-pub-0000000000000000'
if(ADSENSE){window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=o=>adsbygoogle.push(o);
 const t=document.createElement('script');t.async=true;t.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADSENSE;t.dataset.adClient=ADSENSE;
 if(location.hostname=='localhost')t.dataset.adbreakTest='on';document.head.append(t);adConfig({preloadAdBreaks:'on',sound:'on'})}
function rewardAd(){const say=t=>{const m=document.querySelector('#adm');if(m)m.textContent=t};
 if(!ADSENSE)return say('الإعلانات غير مفعّلة بعد.');say('جارٍ تحميل الإعلان...');
 adBreak({type:'reward',name:'coins40',beforeReward:show=>show(),adDismissed:()=>say('أكمل الإعلان لتحصل على العملات.'),
  adViewed:()=>{J.save.coins+=40;J.store();J.home()},adBreakDone:i=>{if(i.breakStatus!='viewed'&&i.breakStatus!='dismissed')say('لا يوجد إعلان متاح الآن.')}})}

/* قناة يوتيوب: ضع رابط قناتك هنا ليظهر الزر في الشاشة الرئيسية */
const YOUTUBE='https://www.youtube.com/@bassira-hikayat';
addEventListener('DOMContentLoaded',()=>{const old=window.menuExtra;window.menuExtra=()=>{old();if(YOUTUBE)document.querySelector('.menu').insertAdjacentHTML('beforeend',`<a href="${YOUTUBE}" target="_blank" rel="noopener"><button>▶️ تابع قناتنا على يوتيوب</button></a>`)};J.home()});
