<div dir="rtl">

# مَدار — مخطط 2027

مخطط حياة لسنة 2027 في ملف HTML واحد. يشتغل أوفلاين، بدون حساب ولا سيرفر ولا مكتبات خارجية. عربي أولاً مع واجهة إنجليزية.

## وش فيه
- **اليوم:** حلقة الإنجاز، «فضّي راسك» (كتابة أو صوت)، العادات والسلسلة، الماء والنوم والحركة والقراءة، المزاج والطاقة، وعداد «من تركت».
- **الأسبوع:** جدول بالساعات يبدأ الأحد، كتابة طبيعية بالعربي والإنجليزي، سحب وإفلات، أوقات الصلاة (تدخلها يدوياً).
- **2027:** كلمة السنة، عجلة الحياة، الأهداف وخطواتها، سنتك بالأيام، وزر «خطط مع Claude» ينسخ برومبت جاهز.
- **الملاحظات:** بحث وتثبيت.
- **أنا:** 8 مظاهر، اللون والزجاج والزوايا، تصدير واستيراد JSON.
- تاريخ هجري مع الميلادي، بحث وأوامر بـ `Ctrl+K`، مراجعة أسبوعية، وتذكير بالنسخ الاحتياطي.

## التشغيل
افتح `index.html` في أي متصفح حديث. ما يحتاج تثبيت.

**كتطبيق ويب (PWA):** من الموقع المنشور (HTTPS) اضغط «تثبيت التطبيق» في تبويب «أنا»، أو من قائمة المتصفح «تثبيت التطبيق»، وفي آيفون: مشاركة ← «إضافة إلى الشاشة الرئيسية». يشتغل بعدها بدون إنترنت. ملفاته: `manifest.webmanifest` و`sw.js` والأيقونات `icon-*.png`.

## تفعيل GitHub Pages
1. أنشئ مستودع جديد في GitHub.
2. اختر **Add file ← Upload files** وارفع `index.html` و`manifest.webmanifest` و`sw.js` و`README.md` و`.gitignore` و`CNAME` ومجلد `worker` في جذر المستودع (الملف المخفي `.gitignore` ممكن ما يظهر في جهازك؛ فعّل عرض الملفات المخفية).
3. ادخل **Settings ← Pages**.
4. في **Source** اختر **Deploy from a branch**، ثم الفرع `main` والمجلد `/ (root)`، واضغط **Save**.
5. بعد دقيقة أو دقيقتين يظهر الرابط: `https://USERNAME.github.io/REPO/`

## الحساب والمزامنة (اختياري)
- الدخول عبر Clerk (إيميل وباسوورد أو Google) من دومين `clerk.marwanbarbood.com`، والمزامنة تشتغل من `https://madar.marwanbarbood.com` فقط.
- بدون حساب يشتغل المخطط أوفلاين كالمعتاد. عند الدخول تنرفع بياناتك تلقائياً بعد كل تعديل وتنسحب على أجهزتك الثانية.
- إذا عدّلت على جهازين قبل المزامنة يسألك: أي نسخة تبقى.
- الخادم: مجلد `worker/` (Cloudflare Worker اسمه `madar-api`) يتحقق من جلسة Clerk ويحفظ في جدول `madar_state` بقاعدة MARWAN's. التوكن `MARWANS_TOKEN` سرّ على الـ Worker فقط ولا يوجد في أي ملف هنا.
- نشر الـ Worker: `cd worker && npx wrangler deploy && npx wrangler secret put MARWANS_TOKEN`

## الدومين
ملف `CNAME` يحدد `madar.marwanbarbood.com`. أضف في DNS سجل CNAME للدومين الفرعي يشير إلى `USERNAME.github.io`، ثم فعّل **Enforce HTTPS** في Settings ← Pages.

## بياناتك
- تنحفظ في `localStorage` داخل متصفحك فقط، وما تنرسل لأي مكان.
- كل جهاز ومتصفح له بياناته. للنقل: صدّر JSON واستورده في الجهاز الثاني.
- مسح بيانات المتصفح يمسح المخطط، فخذ نسخة من فترة لفترة.

## ملاحظات
- الصوت يعتمد على دعم المتصفح وقد يحتاج إنترنت، وزره يختفي إذا ما كان مدعوماً.
- الخط: Noto Sans و Noto Sans Arabic مضمّنين في الملف، برخصة SIL Open Font License 1.1.

</div>

---

# Madar — 2027 Planner

A 2027 life planner in a single HTML file. Works offline: no account, no server, no external libraries. Arabic first, with an English interface.

## Features
- **Today:** progress ring, brain dump (type or speak), habits with streaks, water, sleep, movement, reading, mood and energy, "days since I quit" counters.
- **Week:** hourly grid starting Sunday, natural-language entry (Arabic and English), drag and drop, manually entered prayer times.
- **2027:** word of the year, wheel of life, goals with steps, year in days, and a "Plan with Claude" button that copies a ready prompt.
- **Notes:** search and pin.
- **Me:** 8 themes, accent, glass and corner controls, JSON export and import.
- Hijri and Gregorian dates, `Ctrl+K` search and commands, weekly review, backup reminder.

## Run
Open `index.html` in any modern browser. Nothing to install.

**As a web app (PWA):** from the published HTTPS site, press "Install app" in the Me tab or use the browser's install option; on iPhone use Share, then Add to Home Screen. It then works offline. Files: `manifest.webmanifest`, `sw.js`, `icon-*.png`.

## Enable GitHub Pages
1. Create a new GitHub repository.
2. Choose **Add file → Upload files** and upload `index.html`, `manifest.webmanifest`, `sw.js`, the `icon-*.png`, `maskable-512.png`, `apple-touch-icon.png` files, `README.md`, `.gitignore`, `CNAME` and `worker/` to the repository root (`.gitignore` is hidden on some systems; show hidden files).
3. Open **Settings → Pages**.
4. Under **Source** choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
5. After a minute or two your site is at `https://USERNAME.github.io/REPO/`

## Account and sync (optional)
- Sign-in uses Clerk (email and password) via `clerk.marwanbarbood.com`; sync works from `https://madar.marwanbarbood.com` only.
- Without an account the planner works offline as before. When signed in, changes upload automatically and pull on your other devices. If two devices diverge you choose which copy to keep.
- Backend: the `worker/` folder (Cloudflare Worker `madar-api`) verifies the Clerk session and stores data in the `madar_state` table of the MARWAN's database. `MARWANS_TOKEN` is a Worker secret and appears in no file here.
- Deploy: `cd worker && npx wrangler deploy && npx wrangler secret put MARWANS_TOKEN`

## Domain
`CNAME` sets `madar.marwanbarbood.com`. Add a DNS CNAME for the subdomain pointing to `USERNAME.github.io`, then enable **Enforce HTTPS** in Settings → Pages.

## Your data
Stored only in your browser's `localStorage`; nothing is sent anywhere. To move devices, export JSON and import it. Clearing browser data erases the planner, so back up now and then.

## Notes
- Voice input depends on browser support and may need internet; the button is hidden when unsupported.
- Fonts: Noto Sans and Noto Sans Arabic, embedded, under the SIL Open Font License 1.1.
