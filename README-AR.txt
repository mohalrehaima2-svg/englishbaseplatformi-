ربط «خطوة بخطوة» بقاعدة Cloudflare D1
مهم: الرفع بالسحب والإفلات من لوحة Cloudflare لا يدعم مجلد functions. يجب استخدام Wrangler (أمر واحد).
1) ثبّت Node.js ثم افتح الطرفية داخل هذا المجلد
2) npx wrangler login
3) npx wrangler d1 create english-steps   ← انسخ database_id إلى wrangler.toml
4) npx wrangler d1 execute english-steps --remote --file=sql/schema.sql
5) npx wrangler pages project create english-steps --production-branch main
6) npx wrangler pages secret put TEACHER_KEY --project-name english-steps   ← اختر مفتاحًا طويلًا لك أنت
7) npx wrangler pages deploy
8) (إن كنت شغّلت النسخة السابقة من schema.sql: نفّذ sql/migration-add-restore.sql بنفس أمر الخطوة 4)
9) افتح /teacher.html وادخل بالمفتاح وأنشئ رمز شعبة وأعطه لطلابك
10) الطالب: إنجازاتي > الربط بأستاذك > الاسم + رمز الشعبة
ملاحظات: لا تشارك TEACHER_KEY. بيانات الطلاب شخصية، أخبرهم بما يُحفظ. لا يوجد حدّ لمحاولات تخمين رمز الشعبة، فاجعله طويلًا.
الاستعادة: عند الربط يظهر للطالب رمز استعادة (12 خانة). على جهاز جديد يكتبه في «استعادة تقدّمي» فيعود تقدّمه، ويتوقف الجهاز القديم عن المزامنة.
