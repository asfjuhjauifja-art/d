# FLAG HUNTER

منصة CTF تعليمية مبنية بـ Next.js + Supabase. هذه حزمة مشروع قابلة للتشغيل والنشر، وليست موقعاً منشوراً بعد. لا يمكن إنشاء رابط عام أو تفعيل OAuth دون حساباتك ومفاتيح الخدمات.

## المتطلبات
- Node.js 20+
- مشروع Supabase
- Google Cloud project لتفعيل OAuth

## التشغيل المحلي
1. فك ضغط المشروع وافتح مجلده.
2. شغّل `npm install`.
3. انسخ `.env.example` إلى `.env.local` وأضف مفاتيح Supabase.
4. في Supabase SQL Editor نفّذ `supabase/schema.sql`.
5. فعّل Google provider في Supabase Authentication > Providers > Google.
6. في Google Cloud Console أنشئ OAuth Client ID من نوع Web application. أضف Authorized redirect URI:
   `https://YOUR_PROJECT.supabase.co/auth/v1/callback`
7. ضع Google Client ID وClient Secret في إعدادات Google provider داخل Supabase.
8. أضف Site URL وRedirect URL في Supabase Auth:
   - `http://localhost:3000/auth/callback`
   - رابط موقعك المنشور لاحقاً `/auth/callback`
9. شغّل `npm run dev` وافتح `http://localhost:3000`.

## النشر العام على Vercel
1. ارفع المجلد إلى مستودع GitHub خاص بك.
2. استورد المستودع في Vercel.
3. أضف متغيرات `.env.example` في Project Settings > Environment Variables.
4. انشر المشروع.
5. أضف رابط Vercel في Supabase Auth > URL Configuration كـ Site URL وRedirect URL.
6. حدّث Google OAuth Authorized redirect URI إلى عنوان Supabase callback المذكور أعلاه. لا تستخدم رابط Vercel كـ Google callback؛ Supabase هو وسيط OAuth هنا.

## الأمان قبل فتح التسجيل للعامة
- لا تضع `SUPABASE_SERVICE_ROLE_KEY` في متغير يبدأ بـ `NEXT_PUBLIC_`.
- غيّر جميع أعلام التحديات التجريبية قبل الإطلاق.
- أضف rate limiting على `/api/submit-flag` (مثلاً Upstash Redis أو WAF) ومراقبة محاولات التخمين.
- فعّل CAPTCHA/قيود التسجيل في Supabase Auth.
- أضف سياسة خصوصية وشروط استخدام.
- لا تشغّل تحديات الاستغلال على الخادم الرئيسي. التحديات العملية الخطرة يجب أن تعمل في حاويات مؤقتة معزولة، بلا أسرار أو وصول إلى الشبكة الداخلية، مع حدود CPU/RAM ووقت، وإعادة ضبط بعد كل جلسة.
- لوحة التحديات الحالية تعليمية: الشرح والتلميحات متاحة، والتحقق من Flags يتم server-side. لا تتضمن هذه النسخة حاويات استغلال فعلية أو تيرمنل نظام حقيقي.

## ملاحظة عن لوحة المتصدرين
الـ view يجمع نقاط اللاعبين. إذا رغبت بإظهار صورة/اسم المستخدم للعامة، راجع إعدادات الخصوصية وموافقة المستخدمين قبل الإطلاق.
