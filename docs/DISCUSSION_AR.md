# المناقشة
- CI: دمج التعديلات والتحقق منها تلقائيًا. CD: تجهيز إصدار قابل للنشر (Delivery) أو نشره تلقائيًا (Deployment). مشروعنا ينشر تلقائيًا على main.
- Workflow: ملف YAML يحدد الأحداث والوظائف. Job: مجموعة خطوات على Runner. Step: أمر shell أو Action جاهزة. Runner: ماكينة التنفيذ؛ ubuntu-latest في المشروع.
- on: متى يبدأ التنفيذ. push على main، pull_request إلى main، workflow_dispatch للتشغيل اليدوي.
- uses: تشغيل Action جاهزة مثل checkout. run: تنفيذ أمر shell مثل npm test. with: مدخلات الـ Action. env: متغيرات البيئة.
- checkout: تنزيل الكود إلى الـ Runner. setup-node: تجهيز Node. npm ci: تثبيت مطابق لـ lockfile. هنا لا توجد مكتبات خارجية.
- jobs مستقلة وقد تعمل بالتوازي افتراضيًا. needs يجعل Build يعتمد على Test، وDeploy يعتمد على Build. فشل Test يمنع النشر.
- Build: يحول ملفات src إلى dist مع أسماء CSS وJS مبنية على hash، ويربط HTML بها ويتحقق من الملفات. Artifact: ناتج البناء الذي ينتقل إلى Job أخرى. الـ Runner الجديد لا يرث ملفات الـ Runner السابق.
- upload-pages-artifact: يرفع ملفات dist. deploy-pages: ينشر نفس الـ Artifact دون إعادة البناء.
- permissions: أقل صلاحيات لازمة. contents: read للقراءة، pages: write للنشر، id-token: write لطلب هوية OIDC مؤقتة. GITHUB_TOKEN تلقائي. Personal Access Token مختلف، يستخدم حسب الحاجة للوصول إلى GitHub، ولا يلزم للنشر هنا.
- Contexts: بيانات التشغيل مثل github.repository وgithub.ref وgithub.event_name. Expressions: صيغة GitHub لتقييم البيانات داخل YAML. Steps output: رابط النشر من steps.deployment.outputs.page_url.
- Environment: github-pages يربط النشر ببيئة الموقع ويعرض URL. Secrets تحفظ بيانات حساسة وتستدعى عند الحاجة؛ Variables للبيانات غير الحساسة. لا تطبع secrets في logs.
- لماذا لا ننشر PR؟ حتى لا ننشر كود لم يدمج في الفرع الرئيسي.
- هل هناك فرق بين CI/CD وGitHub Actions؟ CI/CD مفهوم ومنهج، وGitHub Actions أداة لتنفيذه.
- المشروع لا يعتمد على React أو Vite لأن اللغة والأدوات حرة حسب التكليف، واستخدمنا Node native test وbuild script حتى يسهل الفهم والتشغيل بدون dependencies خارجية.

## تقسيم مقترح
1. Almoataz: CI/CD, repository, triggers and demo.
2. Abdelrahman: runners, checkout, setup-node, test cases.
3. Ahmed: build, needs, artifacts, failure propagation.
4. Ali: deployment, permissions, OIDC, contexts, live URL.
كل طالب يجب أن يفهم الـ Workflow بالكامل.
