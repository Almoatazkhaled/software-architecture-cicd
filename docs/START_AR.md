# دليل التنفيذ — Software Architecture Engineering

## 1. تشغيل المشروع على Windows
1. فك الضغط وافتح الفولدر الذي يحتوي package.json في VS Code.
2. ثبت Node.js 22 LTS أو أحدث من https://nodejs.org وGit من https://git-scm.com إن لم يكونا موجودين. أغلق VS Code وافتحه بعد التثبيت.
3. افتح Terminal > New Terminal. نفذ `node -v` و`git --version`.
4. نفذ `npm.cmd ci` ثم `npm.cmd test` ثم `npm.cmd run build` ثم `node scripts/check-build.mjs` ثم `npm.cmd run dev`.
5. افتح http://localhost:5173. جرب 95 و75 و40 و120 وقيمة فارغة. Ctrl+C لإيقاف السيرفر.
ملحوظة: npm.cmd يعمل في PowerShell حتى لو كان تشغيل npm.ps1 ممنوعًا.

## 2. رفع المشروع
- افتح https://github.com/new وسجل الدخول. اسم المستودع software-architecture-cicd، Public، بدون README أو gitignore أو license لأن الملفات جاهزة محليًا.
- قبل رفع الكود، لو متاح، افتح Settings > Pages > Build and deployment > Source واختر GitHub Actions. لو الخيار غير متاح في مستودع فارغ، ارفع الكود أولًا ثم اختر المصدر وأعد تشغيل الـ Workflow.
- في Terminal داخل المشروع نفذ التالي (بدل YOUR_USERNAME باسم حسابك فقط):

```powershell
git init
git add .
git commit -m "Initial GradeLab CI/CD project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/software-architecture-cicd.git
git push -u origin main
```

لو Git طلب الهوية، نفذ `git config user.name "Your Name"` و`git config user.email "YOUR_EMAIL"` ثم أعد commit. تسجيل الدخول يتم عبر Git Credential Manager إن ظهر. لا تشارك التوكن أو كلمة المرور. لو origin موجود استخدم `git remote -v` للتأكد، ولا تغيره قبل التأكد.

## 3. التأكد من النشر
افتح Actions > GradeLab CI-CD > آخر تشغيل. Test ثم Build ثم Deploy. بعد النجاح افتح Settings > Pages أو رابط البيئة في Deploy. الرابط المتوقع للمستودع العادي https://YOUR_USERNAME.github.io/software-architecture-cicd/ لكنه لا يصبح حقيقيًا إلا بعد نجاح النشر.
لو فشل configure-pages تأكد من Settings > Pages > GitHub Actions ثم Re-run all jobs. لو لم تظهر Actions تأكد أن .github/workflows/ci-cd.yml موجود على main وأن Actions مسموح بها. لا تستخدم Deploy from a branch بالتوازي.

## 4. تجربة الامتحان
- افتح src/index.html وغيّر العنوان Student Grade Calculator إلى Student Grade Calculator - Demo.
- احفظ ثم `git add src/index.html` ثم `git commit -m "Update demo title"` ثم `git push`.
- افتح Actions وراقب الثلاث Jobs. بعد نجاح Deploy اعمل Ctrl+F5 للموقع. العنوان والـ Build commit يتحدثان.
- تجربة الفشل: في tests/grades.test.js غير التوقع الخاص بـ95 من Excellent إلى Fail. احفظ وارفع commit مستقل. Test يفشل وBuild وDeploy يتم تخطيهما، والموقع يحتفظ بآخر نسخة ناجحة. ثم نفذ `git revert --no-edit HEAD` و`git push` لإرجاع آخر commit (تأكد أنه commit الفشل). راقب نجاح الثلاث مراحل مجددًا.
- التشغيل اليدوي: Actions > GradeLab CI-CD > Run workflow > main.
- PR: أنشئ branch تجريبية وارفعها ثم Pull Request إلى main؛ Test وBuild يعملان لكن Deploy لا يعمل حتى الدمج إلى main.

## 5. الأدلة المطلوبة للتسليم
صور من الموقع الحقيقي، قائمة Actions، الـ graph بثلاث Jobs ناجحة، سجل الاختبارات، Artifact، رابط النشر، قبل وبعد تعديل العنوان، وحالة فشل الاختبار إن أمكن. لا تعتبر الصور المحلية إثباتًا للنشر.
