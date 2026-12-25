خطوات النشر
1) في GitHub مستودع termuxvault: استبدل index.html و callback.html، وأضف config.js. لا تحذف terms.html و privacy.html وملف التحقق tiktok....txt
2) أنشئ حساب Vercel مجاني واستورد نفس المستودع، ثم في Settings > Environment Variables أضف:
   TIKTOK_CLIENT_KEY = مفتاح العميل
   TIKTOK_CLIENT_SECRET = سر العميل (لا ترسله لأحد ولا تضعه في GitHub)
3) انشر، وانسخ رابط Vercel، وضعه في config.js مكان API_BASE ثم حدّث الملف في GitHub.
4) جرّب زر Log in with TikTok من الموقع.
