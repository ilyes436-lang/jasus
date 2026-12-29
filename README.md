# لعبة الجاسوس (Loup Garou)
## التشغيل
داخل المجلد: `python -m http.server 8000` ثم افتح http://localhost:8000
(فتح index.html مباشرة يشغّل اللعبة، لكن دون تثبيت PWA.)

## النشر المجاني
ارفع الملفات إلى مستودع GitHub عام، ثم Settings ← Pages ← Deploy from a branch.
حدود GitHub Pages التقريبية: حجم الموقع 1GB ونقل 100GB شهريًا.

## دون إنترنت
افتح الرابط مرة واحدة متصلًا، ثم "إضافة إلى الشاشة الرئيسية".
بعد أي تعديل غيّر `jasus-v1` في sw.js.

## لم يُنفَّذ بعد
اللعب أونلاين والغرف، الفرنسية والإنجليزية، رسوم البطاقات، صوت الرياح.

## تسجيل الدخول
1. أنشئ مشروعًا مجانيًا في console.firebase.google.com وأضف تطبيق Web.
2. انسخ الإعدادات إلى FIREBASE في extra.js.
3. فعّل من Authentication: Google وEmail وFacebook (يحتاج App ID من developers.facebook.com).
4. أضف نطاق موقعك في Authorized domains. لا يعمل بفتح الملف مباشرة.
