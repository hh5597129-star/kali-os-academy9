 // ==========================================
// KALI-OS ULTIMATE ENGINE (CLEAN & UNIFIED)
// ==========================================
let currentLang = "ar";
let activeTopicKey = "networking";
let cyberGems = Number(localStorage.getItem('kalios_gems')) || 50;
let quizScore = 0;
let answeredSet = new Set();
let completedMissions = new Set();
let currentDir = "/root";
let exploitExecutable = false;

// 1. خلفية Matrix Rain
const mCanvas = document.getElementById('matrixCanvas');
if (mCanvas) {
  const mCtx = mCanvas.getContext('2d');
  mCanvas.width = window.innerWidth;
  mCanvas.height = window.innerHeight;
  const chars = "01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const drops = Array(Math.floor(mCanvas.width / 14)).fill(1);
  setInterval(() => {
    mCtx.fillStyle = "rgba(3, 6, 10, 0.08)";
    mCtx.fillRect(0, 0, mCanvas.width, mCanvas.height);
    mCtx.fillStyle = "#10b981";
    mCtx.font = "14px monospace";
    for (let i = 0; i < drops.length; i++) {
      mCtx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 14, drops[i] * 14);
      if (drops[i] * 14 > mCanvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 45);
}

// 2. المرشد الصوتي بالإنجليزية الواضحة
function speakExplanation(title, text) {
  const statusEl = document.getElementById('mentorStatus');
  if (statusEl) statusEl.innerHTML = `🎙️ Cipher Mentor speaking (EN)...`;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const cleanTitle = title.replace(/[^\x00-\x7F]/g, '').trim() || "Cybersecurity Topic";
    const u = new SpeechSynthesisUtterance(`Let us review ${cleanTitle}. Practice its commands in the Kali terminal lab.`);
    u.lang = 'en-US';
    u.rate = 0.95;
    u.onend = () => { if (statusEl) statusEl.innerHTML = `✅ Finished: <b>${cleanTitle}</b>`; };
    window.speechSynthesis.speak(u);
  }
}

function stopVoice() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// 3. الوحدات التعليمية الست + المخططات التوضيحية
const ACADEMY_TOPICS = {
  networking: {
    title: "🌐 1. الشبكات العميقة (Networking Deep-Dive)",
    diagramTitle: "📊 مخطط رحلة البيانات (Client → DNS → Firewall → Server)",
    diagramSVG: `<svg viewBox="0 0 720 110" style="width:100%;max-width:680px;height:auto;"><rect x="10" y="25" width="130" height="55" rx="8" fill="#0b192c" stroke="#38bdf8" stroke-width="2"/><text x="75" y="50" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">💻 Client</text><text x="75" y="68" fill="#94a3b8" font-size="10" text-anchor="middle">192.168.1.10</text><line x1="140" y1="52" x2="205" y2="52" stroke="#10b981" stroke-width="2"/><rect x="205" y="25" width="130" height="55" rx="8" fill="#0b192c" stroke="#a855f7" stroke-width="2"/><text x="270" y="50" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">📖 DNS</text><text x="270" y="68" fill="#94a3b8" font-size="10" text-anchor="middle">Domain -> IP</text><line x1="335" y1="52" x2="400" y2="52" stroke="#10b981" stroke-width="2"/><rect x="400" y="25" width="130" height="55" rx="8" fill="#1e0b16" stroke="#f43f5e" stroke-width="2"/><text x="465" y="50" fill="#fb7185" font-size="12" font-weight="bold" text-anchor="middle">🔥 Firewall</text><text x="465" y="68" fill="#94a3b8" font-size="10" text-anchor="middle">Ports Filter</text><line x1="530" y1="52" x2="585" y2="52" stroke="#10b981" stroke-width="2"/><rect x="585" y="25" width="125" height="55" rx="8" fill="#081f18" stroke="#10b981" stroke-width="2"/><text x="647" y="50" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">🖥️ Server</text><text x="647" y="68" fill="#94a3b8" font-size="10" text-anchor="middle">Port 443 / 22</text></svg>`,
    cards: [
      { title: "نموذج OSI ذو الطبقات السبع (OSI Model)", desc: "يشرح كيفية انتقال البيانات من الكابلات الفيزيائية (Layer 1) مروراً بعنوان IP ومنافذ TCP/UDP وصولاً إلى التطبيقات (Layer 7).", example: "Layer 1 -> Layer 7" },
      { title: "الفرق بين TCP و UDP", desc: "بروتوكول TCP يضمن وصول البيانات كاملة وبالترتيب (المواقع)، بينما UDP يركز على السرعة القصوى (البث والألعاب).", example: "TCP vs UDP" },
      { title: "عنوان MAC وبروتوكول ARP", desc: "عنوان MAC هو الهوية الفيزيائية لبطاقة الشبكة، و ARP يربط IP المحلي بعنوان MAC.", example: "arp -a | ip link" },
      { title: "المنافذ الحساسة (Critical Ports)", desc: "المنفذ 21 لـ FTP، المنفذ 22 للتحكم المشفر SSH، المنفذ 80 لـ HTTP، والمنفذ 443 لـ HTTPS.", example: "21 | 22 | 80 | 443" }
    ]
  },
  os_linux: {
    title: "🐧 2. أنظمة التشغيل ولينكس (OS & Linux)",
    diagramTitle: "🌲 شجرة ملفات لينكس (Linux Root / Hierarchy)",
    diagramSVG: `<svg viewBox="0 0 720 110" style="width:100%;max-width:680px;height:auto;"><rect x="315" y="5" width="90" height="30" rx="6" fill="#081f18" stroke="#10b981"/><text x="360" y="25" fill="#34d399" font-size="13" font-weight="bold" text-anchor="middle">/ (Root)</text><rect x="40" y="55" width="130" height="45" rx="6" fill="#0b192c" stroke="#38bdf8"/><text x="105" y="82" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">/home/kali</text><rect x="210" y="55" width="130" height="45" rx="6" fill="#0b192c" stroke="#f59e0b"/><text x="275" y="82" fill="#fbbf24" font-size="12" font-weight="bold" text-anchor="middle">/etc/passwd</text><rect x="380" y="55" width="130" height="45" rx="6" fill="#0b192c" stroke="#a855f7"/><text x="445" y="82" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">/bin & /usr</text><rect x="550" y="55" width="130" height="45" rx="6" fill="#0b192c" stroke="#f43f5e"/><text x="615" y="82" fill="#fb7185" font-size="12" font-weight="bold" text-anchor="middle">/var/log</text></svg>`,
    cards: [
      { title: "النواة (Kernel) والصدفة (Shell)", desc: "النواة تتحكم في المعالج والعتاد، و Bash Shell يترجم أوامرك من التيرمينال إلى النواة.", example: "uname -r | echo $SHELL" },
      { title: "ملفات الحسابات (/etc/passwd)", desc: "تُحفظ حسابات المستخدمين في /etc/passwd وكلمات المرور المشفرة في /etc/shadow.", example: "cat /etc/passwd" },
      { title: "حساب الصلاحيات (Chmod Math)", desc: "القراءة = 4، الكتابة = 2، التشغيل = 1. الرقم 7 يعني كل الصلاحيات (rwx).", example: "chmod 755 script.sh" },
      { title: "مدير الحزم (APT Manager)", desc: "تحديث النظام وتثبيت أدوات الاختراق في كالي لينكس بسطر واحد.", example: "sudo apt update && sudo apt install nmap" }
    ]
  },
  commands: {
    title: "⌨️ 3. قاموس أوامر لينكس (Linux Commands)",
    diagramTitle: "⚡ الأنابيب والتوجيه (Pipes | & Redirection >)",
    diagramSVG: `<svg viewBox="0 0 720 80" style="width:100%;max-width:680px;height:auto;"><rect x="40" y="15" width="180" height="45" rx="8" fill="#081f18" stroke="#10b981"/><text x="130" y="42" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">cat auth.log</text><text x="255" y="45" fill="#38bdf8" font-size="22" font-weight="bold" text-anchor="middle">|</text><rect x="290" y="15" width="180" height="45" rx="8" fill="#0b192c" stroke="#38bdf8"/><text x="380" y="42" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">grep "failed"</text><text x="505" y="45" fill="#f59e0b" font-size="22" font-weight="bold" text-anchor="middle">&gt;</text><rect x="540" y="15" width="140" height="45" rx="8" fill="#1c1508" stroke="#f59e0b"/><text x="610" y="42" fill="#fbbf24" font-size="12" font-weight="bold" text-anchor="middle">alerts.txt</text></svg>`,
    cards: [
      { title: "التنقل والاستكشاف (pwd, ls, cd)", desc: "pwd يحدد مكانك، ls -la يعرض كل الملفات والمخفية، و cd للتنقل.", example: "pwd | ls -la | cd ~" },
      { title: "البحث الذكي (grep)", desc: "يبحث عن أي كلمة أو نمط داخل الملفات الضخمة بسرعة فائقة.", example: "grep \"failed\" auth.log" },
      { title: "البحث في النظام (find)", desc: "البحث عن الملفات بالاسم أو الصلاحيات في كامل النظام.", example: "find / -name \"*.conf\"" },
      { title: "أوامر الشبكة (curl, netstat)", desc: "curl يجلب صفحات الويب و netstat يعرض المنافذ النشطة.", example: "netstat -tulnp" }
    ]
  },
  kali_tools: {
    title: "🛡️ 4. ترسانة أدوات كالي (Kali Tools)",
    diagramTitle: "🎯 فحص المنافذ بأداة Nmap",
    diagramSVG: `<svg viewBox="0 0 720 90" style="width:100%;max-width:680px;height:auto;"><rect x="30" y="20" width="150" height="50" rx="8" fill="#081f18" stroke="#10b981"/><text x="105" y="50" fill="#34d399" font-size="13" font-weight="bold" text-anchor="middle">🐉 Kali Nmap</text><rect x="260" y="20" width="200" height="50" rx="8" fill="#0b192c" stroke="#38bdf8"/><text x="360" y="50" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">Port 22 (SSH) & 80 (HTTP) OPEN</text><rect x="520" y="20" width="170" height="50" rx="8" fill="#1e0b16" stroke="#f43f5e"/><text x="605" y="50" fill="#fb7185" font-size="12" font-weight="bold" text-anchor="middle">Port 3306 CLOSED</text></svg>`,
    cards: [
      { title: "أداة الفحص Nmap", desc: "اكتشاف الأجهزة، المنافذ المفتوحة، وإصدارات الخدمات (-sV).", example: "nmap -sV 10.10.10.5" },
      { title: "اكتشاف المسارات Gobuster", desc: "البحث عن الصفحات والمجلدات المخفية في المواقع.", example: "gobuster 10.10.10.5" },
      { title: "فحص قواعد البيانات SQLmap", desc: "اكتشاف واستغلال ثغرات SQL Injection آلياً.", example: "sqlmap target.com" },
      { title: "اختبار كلمات المرور Hydra", desc: "اختبار قوة كلمات المرور على خدمات SSH و HTTP.", example: "hydra 10.10.10.5" }
    ]
  },
  web_sec: {
    title: "🕸️ 5. ثغرات الويب (OWASP Top 10)",
    diagramTitle: "⚠️ ثغرة حقن قواعد البيانات (SQL Injection)",
    diagramSVG: `<svg viewBox="0 0 720 80" style="width:100%;max-width:680px;height:auto;"><rect x="30" y="15" width="200" height="50" rx="8" fill="#1e0b16" stroke="#f43f5e"/><text x="130" y="45" fill="#fb7185" font-size="12" font-weight="bold" text-anchor="middle">Input: ' OR '1'='1</text><rect x="270" y="15" width="210" height="50" rx="8" fill="#0b192c" stroke="#38bdf8"/><text x="375" y="45" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">SQL Query Bypassed</text><rect x="520" y="15" width="170" height="50" rx="8" fill="#081f18" stroke="#10b981"/><text x="605" y="45" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">Admin Access 🔓</text></svg>`,
    cards: [
      { title: "حقن قواعد البيانات (SQL Injection)", desc: "تجاوز تسجيل الدخول أو سحب البيانات عند عدم تنظيف مدخلات المستخدم.", example: "' OR '1'='1' --" },
      { title: "حقن الأكواد (XSS)", desc: "زرع كود JavaScript خبيث داخل صفحات الويب.", example: "alert(1)" },
      { title: "فحص الكود المصدري", desc: "استخدام Ctrl+U أو F12 لاكتشاف التعليقات والروابط المخفية.", example: "Ctrl + U | F12" },
      { title: "الحماية من التخمين", desc: "تقييد عدد المحاولات (Rate Limiting) وتفعيل التحقق بخطوتين.", example: "2FA + Rate Limit" }
    ]
  },
  methodology: {
    title: "🧭 6. خطوات اختبار الاختراق",
    diagramTitle: "🔄 دورة حياة الاختراق الأخلاقي (5 مراحل)",
    diagramSVG: `<svg viewBox="0 0 720 80" style="width:100%;max-width:680px;height:auto;"><rect x="20" y="15" width="125" height="45" rx="6" fill="#0b192c" stroke="#38bdf8"/><text x="82" y="42" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">1. Recon</text><rect x="160" y="15" width="125" height="45" rx="6" fill="#0b192c" stroke="#a855f7"/><text x="222" y="42" fill="#c084fc" font-size="11" font-weight="bold" text-anchor="middle">2. Scan</text><rect x="300" y="15" width="125" height="45" rx="6" fill="#1e0b16" stroke="#f43f5e"/><text x="362" y="42" fill="#fb7185" font-size="11" font-weight="bold" text-anchor="middle">3. Exploit</text><rect x="440" y="15" width="125" height="45" rx="6" fill="#1c1508" stroke="#f59e0b"/><text x="502" y="42" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">4. PrivEsc</text><rect x="580" y="15" width="120" height="45" rx="6" fill="#081f18" stroke="#10b981"/><text x="640" y="42" fill="#34d399" font-size="11" font-weight="bold" text-anchor="middle">5. Report</text></svg>`,
    cards: [
      { title: "1. الاستطلاع (Reconnaissance)", desc: "جمع المعلومات المتاحة علناً عن النطاقات وعناوين IP.", example: "whois target.com" },
      { title: "2. الفحص (Scanning)", desc: "فحص المنافذ والخدمات باستخدام Nmap و Gobuster.", example: "nmap -sV 10.10.10.5" },
      { title: "3 و 4. الاستغلال ورفع الصلاحيات", desc: "اختبار الثغرة ثم الوصول إلى صلاحية الجذر Root.", example: "sudo -l" },
      { title: "5. كتابة التقرير الأمني", desc: "توثيق الثغرات وكيفية إصلاحها للمبرمجين.", example: "Security Report" }
    ]
  }
};
// ==========================================
// 4. نظام التنقل بين التبويبات (جميع التبويبات الـ 7)
// ==========================================
function switchMode(mode) {
  stopVoice();
  const sections = {
    guide: 'guideSection',
    learn: 'learnSection',
    quiz: 'quizSection',
    lab: 'labSection',
    comms: 'commsSection',
    shop: 'shopSection',
    arcade: 'arcadeSection'
  };
  const buttons = {
    guide: 'btnGuideMode',
    learn: 'btnLearnMode',
    quiz: 'btnQuizMode',
    lab: 'btnLabMode',
    comms: 'btnCommsMode',
    shop: 'btnShopMode',
    arcade: 'btnArcadeMode'
  };

  for (const key in sections) {
    const el = document.getElementById(sections[key]);
    if (el) el.style.display = (key === mode) ? (key === 'learn' || key === 'lab' ? 'grid' : 'block') : 'none';
    const btn = document.getElementById(buttons[key]);
    if (btn) btn.classList.toggle('active', key === mode);
  }

  if (mode === 'guide') renderGuide();
  if (mode === 'quiz') renderQuiz();
  if (mode === 'lab') { renderMissions(); document.getElementById('termInput')?.focus(); }
  if (mode === 'shop') updateGemsUI();
}

// ==========================================
// 5. عرض الدروس + دليل المبتدئ + الترجمة (6 لغات)
// ==========================================
const UI_DICT = {
  ar: { dir: "rtl", jump: "💻 انتقلي للتطبيق العملي", listen: "🔊 استمع للشرح", copy: "📋 نسخ الأمر", guideTitle: "🗺️ خريطة ودليل المبتدئ من الصفر" },
  en: { dir: "ltr", jump: "💻 Jump to Terminal Lab", listen: "🔊 Listen (EN)", copy: "📋 Copy Command", guideTitle: "🗺️ Beginner's Roadmap & Guide" },
  fr: { dir: "ltr", jump: "💻 Aller au Terminal", listen: "🔊 Écouter (EN)", copy: "📋 Copier", guideTitle: "🗺️ Feuille de Route Débutant" },
  es: { dir: "ltr", jump: "💻 Ir a la Terminal", listen: "🔊 Escuchar (EN)", copy: "📋 Copiar", guideTitle: "🗺️ Guía para Principiantes" },
  ru: { dir: "ltr", jump: "💻 Перейти в Терминал", listen: "🔊 Слушать (EN)", copy: "📋 Копировать", guideTitle: "🗺️ Руководство новичка" },
  zh: { dir: "ltr", jump: "💻 前往终端实战", listen: "🔊 听讲解 (EN)", copy: "📋 复制命令", guideTitle: "🗺️ 零基础学习指南" }
};

function renderGuide() {
  const box = document.getElementById('guideContent');
  if (!box) return;
  const d = UI_DICT[currentLang] || UI_DICT.en;
  box.innerHTML = `
    <div class="lesson-header"><h2>${d.guideTitle}</h2></div>
    <div class="cards-grid">
      <div class="info-card"><h3>1️⃣ ما هو KALI-OS؟</h3><p>محاكي تفاعلي آمن لنظام <b>Kali Linux</b> لتعلم الشبكات والاختراق الأخلاقي من الصفر.</p></div>
      <div class="info-card"><h3>2️⃣ الدروس والرسومات</h3><p>اقرئي الوحدات الست واستمعي للشرح الإنجليزي لفهم الأساسيات والمنافذ.</p></div>
      <div class="info-card"><h3>3️⃣ الاختبار والألعاب</h3><p>أجيبي على الأسئلة الـ 15 والعبي ألعاب الهاكر لربح الجواهر <b>💎</b>.</p></div>
      <div class="info-card"><h3>4️⃣ التيرمينال والشهادة</h3><p>استخدمي زر <b>📋 نسخ الأمر</b> لحل التحديات الـ 15 والحصول على شهادة التخرج!</p></div>
    </div>`;
}

function loadTopic(topicKey, btnEl) {
  activeTopicKey = topicKey;
  const data = ACADEMY_TOPICS[topicKey] || ACADEMY_TOPICS.networking;
  if (btnEl) {
    document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }
  const d = UI_DICT[currentLang] || UI_DICT.ar;
  const viewer = document.getElementById('lessonContent');
  if (!viewer) return;

  viewer.innerHTML = `
    <div class="lesson-header">
      <h2>${data.title}</h2>
      <button class="practice-jump-btn" onclick="switchMode('lab')">${d.jump}</button>
    </div>
    <div class="diagram-box">
      <div class="diagram-title">${data.diagramTitle}</div>
      ${data.diagramSVG}
    </div>
    <div class="cards-grid">
      ${data.cards.map(c => `
        <div class="info-card">
          <div><h3>${c.title}</h3><p>${c.desc}</p></div>
          <div class="card-footer-row">
            <span class="cmd-badge">${c.example}</span>
            <button class="listen-btn" onclick="speakExplanation('${c.title.replace(/'/g, "")}', '')">${d.listen}</button>
          </div>
        </div>
      `).join('')}
    </div>`;
}

function changeLanguage(lang) {
  currentLang = lang;
  const d = UI_DICT[lang] || UI_DICT.en;
  document.documentElement.dir = d.dir;
  loadTopic(activeTopicKey, null);
  renderGuide();
  renderMissions();
}

// ==========================================
// 6. الاختبار التفاعلي (15 سؤال + ربح 25 جوهرة لكل إجابة)
// ==========================================
const QUIZ_QUESTIONS = [
  { q: "1. ما هو المنفذ الافتراضي للمواقع المشفرة HTTPS؟", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
  { q: "2. أي أمر في لينكس يُظهر الملفات المخفية؟", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
  { q: "3. أين تُحفظ كلمات المرور المشفرة في لينكس؟", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
  { q: "4. ماذا تعني صلاحية الرقم 7 في chmod؟", opts: ["قراءة فقط", "قراءة وكتابة وتشغيل (rwx)", "كتابة فقط", "منع الوصول"], ans: 1 },
  { q: "5. ما الأداة المستخدمة لفحص المنافذ المفتوحة؟", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
  { q: "6. أي رمز يمرر مخرجات أمر إلى أمر آخر (Pipe)؟", opts: [">", "&", "|", "#"], ans: 2 },
  { q: "7. ما اسم ثغرة حقن أوامر قواعد البيانات؟", opts: ["XSS", "SQL Injection", "DDoS", "ARP"], ans: 1 },
  { q: "8. ما أول مرحلة في اختبار الاختراق الأخلاقي؟", opts: ["التقرير", "رفع الصلاحيات", "الاستطلاع وجمع المعلومات", "مسح السجلات"], ans: 2 },
  { q: "9. أي أداة تحلل حزم الشبكة لحظة بلحظة؟", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
  { q: "10. ما الأمر المستخدم للبحث عن كلمة داخل ملف؟", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
  { q: "11. أي خيار في Nmap يكشف إصدار الخدمات؟", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
  { q: "12. أي ثغرة تحقن كود JavaScript في صفحات الويب؟", opts: ["SQLi", "XSS", "SSH", "ARP"], ans: 1 },
  { q: "13. أي أداة تعمل كوسيط (Proxy) لطلبات الويب؟", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
  { q: "14. ماذا يفعل الأمر chmod +x script.sh؟", opts: ["يحذف الملف", "يعطي صلاحية التشغيل", "ينسخ الملف", "يغلق النظام"], ans: 1 },
  { q: "15. ما هو المنفذ الافتراضي لـ SSH؟", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
];

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  if (!container) return;
  container.innerHTML = QUIZ_QUESTIONS.map((item, qIdx) => `
    <div class="quiz-q-card">
      <h4>${item.q}</h4>
      <div class="quiz-options">
        ${item.opts.map((opt, oIdx) => `<button class="quiz-opt-btn" id="q-${qIdx}-${oIdx}" onclick="checkAnswer(${qIdx}, ${oIdx})">${opt}</button>`).join('')}
      </div>
    </div>
  `).join('');
}

function checkAnswer(qIdx, oIdx) {
  if (answeredSet.has(qIdx)) return;
  answeredSet.add(qIdx);
  const correctIdx = QUIZ_QUESTIONS[qIdx].ans;
  const chosen = document.getElementById(`q-${qIdx}-${oIdx}`);
  const right = document.getElementById(`q-${qIdx}-${correctIdx}`);
  if (oIdx === correctIdx) {
    chosen?.classList.add('correct');
    quizScore++;
    addGems(25);
  } else {
    chosen?.classList.add('wrong');
    right?.classList.add('correct');
  }
  const badge = document.getElementById('quizScoreBadge');
  if (badge) badge.textContent = `${quizScore} / ${QUIZ_QUESTIONS.length}`;
}

// ==========================================
// 7. تيرمينال الاختراق (15 تحدي + شهادة التخرج + رسالة الشكر)
// ==========================================
const LAB_MISSIONS = [
  { id: 1, title: "1. التحقق من الهوية", cmd: "whoami" },
  { id: 2, title: "2. كشف الملفات المخفية", cmd: "ls -la" },
  { id: 3, title: "3. قراءة ملف الأهداف", cmd: "cat targets.txt" },
  { id: 4, title: "4. فحص الاتصال", cmd: "ping 10.10.10.5" },
  { id: 5, title: "5. فحص المنافذ بـ Nmap", cmd: "nmap -sV 10.10.10.5" },
  { id: 6, title: "6. كشف المسارات بـ Gobuster", cmd: "gobuster 10.10.10.5" },
  { id: 7, title: "7. كسر كلمة المرور بـ Hydra", cmd: "hydra 10.10.10.5" },
  { id: 8, title: "8. قراءة العلم السري", cmd: "cat .root_flag" },
  { id: 9, title: "9. البحث في السجلات", cmd: "grep failed auth.log" },
  { id: 10, title: "10. فحص الاتصالات", cmd: "netstat -tulnp" },
  { id: 11, title: "11. فك التشفير", cmd: "base64 -d secret.enc" },
  { id: 12, title: "12. منح صلاحية التشغيل", cmd: "chmod +x exploit.sh" },
  { id: 13, title: "13. تشغيل الأداة", cmd: "./exploit.sh" },
  { id: 14, title: "14. فحص ثغرة SQLi", cmd: "sqlmap target.com" },
  { id: 15, title: "15. التخرج واستخراج الشهادة", cmd: "graduate" }
];

function copyMissionCmd(cmd) {
  const inp = document.getElementById('termInput');
  if (inp) { inp.value = cmd; inp.focus(); }
}

function renderMissions() {
  const box = document.getElementById('missionsContainer');
  if (!box) return;
  const copyTxt = (UI_DICT[currentLang] || UI_DICT.ar).copy;
  box.innerHTML = LAB_MISSIONS.map(m => `
    <div class="mission-box ${completedMissions.has(m.id) ? 'done' : ''}">
      <strong>${completedMissions.has(m.id) ? '✅' : '🔹'} ${m.title}</strong>
      <button class="copy-cmd-btn" onclick="copyMissionCmd('${m.cmd}')">${copyTxt}</button>
    </div>
  `).join('');
}

function printTerm(text, cls = "term-out") {
  const out = document.getElementById('termOutput');
  if (!out) return;
  const div = document.createElement('div');
  div.className = cls;
  div.textContent = text;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

function completeChallenge(id) {
  if (!completedMissions.has(id)) {
    completedMissions.add(id);
    addGems(50, `اجتياز التحدي #${id}`);
  }
  renderMissions();
  if (completedMissions.size === 15) setTimeout(showGraduationCertificate, 600);
}

function executeKaliCommand() {
  const input = document.getElementById('termInput');
  if (!input) return;
  const raw = input.value.trim();
  if (!raw) return;
  printTerm(`root@kali-os:${currentDir}# ${raw}`, "term-out");
  input.value = "";
  const lower = raw.toLowerCase();

  if (lower === "clear") { document.getElementById('termOutput').innerHTML = ""; return; }
  if (lower === "help") { printTerm("Commands: whoami | ls -la | cat targets.txt | ping 10.10.10.5 | nmap -sV 10.10.10.5 | gobuster 10.10.10.5 | hydra 10.10.10.5 | cat .root_flag | grep failed auth.log | netstat -tulnp | base64 -d secret.enc | chmod +x exploit.sh | ./exploit.sh | sqlmap target.com | graduate"); return; }
  if (lower === "whoami") { printTerm("root (Superuser)"); completeChallenge(1); return; }
  if (lower === "ls -la") { printTerm("-rw------- .root_flag\n-rw-r--r-- targets.txt\n-rw-r--r-- auth.log\n-rw-r--r-- secret.enc\n-rw-r--r-- exploit.sh"); completeChallenge(2); return; }
  if (lower === "cat targets.txt") { printTerm("TARGET_IP = 10.10.10.5"); completeChallenge(3); return; }
  if (lower === "ping 10.10.10.5") { printTerm("64 bytes from 10.10.10.5: icmp_seq=1 ttl=64 time=12ms [ALIVE]", "term-ok"); completeChallenge(4); return; }
  if (lower === "nmap -sv 10.10.10.5") { printTerm("22/tcp open ssh\n80/tcp open http", "term-ok"); completeChallenge(5); return; }
  if (lower === "gobuster 10.10.10.5") { printTerm("/admin (403) | /backup_keys (200 FOUND)", "term-ok"); completeChallenge(6); return; }
  if (lower === "hydra 10.10.10.5") { printTerm("[ssh] login: root password: toor2026 [SUCCESS]", "term-ok"); completeChallenge(7); return; }
  if (lower === "cat .root_flag") { printTerm("FLAG{KALI_CYBER_ENGINEER_2026}", "term-ok"); completeChallenge(8); return; }
  if (lower === "grep failed auth.log") { printTerm("Failed password for root from 185.220.101.4", "term-ok"); completeChallenge(9); return; }
  if (lower === "netstat -tulnp") { printTerm("tcp 0.0.0.0:22 LISTEN | tcp 0.0.0.0:80 LISTEN", "term-ok"); completeChallenge(10); return; }
  if (lower === "base64 -d secret.enc") { printTerm("DECODED: CYBER_SHIELD_ACCESS_GRANTED", "term-ok"); completeChallenge(11); return; }
  if (lower === "chmod +x exploit.sh") { exploitExecutable = true; printTerm("Permissions updated (+x).", "term-ok"); completeChallenge(12); return; }
  if (lower === "./exploit.sh") {
    if (!exploitExecutable) return printTerm("Permission denied (run chmod +x exploit.sh first)", "term-err");
    printTerm("Exploit executed successfully!", "term-ok"); completeChallenge(13); return;
  }
  if (lower === "sqlmap target.com") { printTerm("Parameter 'id' is VULNERABLE to SQLi!", "term-ok"); completeChallenge(14); return; }
  if (lower === "graduate") { completeChallenge(15); showGraduationCertificate(); return; }

  printTerm(`bash: ${raw}: command not found (click Copy button on the side!)`, "term-err");
}

document.getElementById('termInput')?.addEventListener('keypress', e => { if (e.key === 'Enter') executeKaliCommand(); });

function addGems(amount, reason = "") {
  cyberGems += amount;
  localStorage.setItem('kalios_gems', cyberGems);
  updateGemsUI();
  if (reason) printTerm(`💎 [+${amount} Gems] ${reason}`, "term-ok");
}

function updateGemsUI() {
  const hud = document.getElementById('hudGemsCount');
  const big = document.getElementById('walletBalanceBig');
  if (hud) hud.textContent = cyberGems;
  if (big) big.textContent = cyberGems;

  const shopViewer = document.querySelector('#shopSection .lesson-viewer');
  if (!shopViewer) return;
  let lb = document.getElementById('leaderboardCard');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'leaderboardCard';
    lb.style.cssText = "margin-top:20px; background:#040811; border:1px solid #f59e0b; border-radius:14px; padding:16px;";
    shopViewer.appendChild(lb);
  }
  const me = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  const list = [
    { name: "👑 Alex_Root (RU)", gems: 850 },
    { name: "🐉 DragonMaster (CN)", gems: 720 },
    { name: `${typeof selectedAvatarEmoji !== 'undefined' ? selectedAvatarEmoji : '🐉'} ${me} (YOU)`, gems: cyberGems, isMe: true },
    { name: "🦊 Elena_Sec (ES)", gems: 310 }
  ].sort((a, b) => b.gems - a.gems);

  lb.innerHTML = `<h3 style="color:#fbbf24;margin-bottom:10px;">🏆 لوحة المتصدرين العالمية</h3>` + list.map((l, i) => `
    <div style="display:flex;justify-content:space-between;padding:8px 12px;margin-bottom:5px;border-radius:8px;background:${l.isMe ? 'rgba(16,185,129,0.2)' : 'rgba(15,23,42,0.8)'};border:1px solid ${l.isMe ? '#10b981' : '#1e293b'};">
      <strong style="color:${l.isMe ? '#34d399' : '#e2e8f0'};">#${i + 1} ${l.name}</strong>
      <span style="color:#38bdf8;font-weight:800;">${l.gems} 💎</span>
    </div>`).join('');
}

function buyShopReward(item, cost, emoji, spec) {
  if (cyberGems < cost) return alert(`رصيدك غير كافٍ! تحتاجين ${cost} 💎`);
  cyberGems -= cost;
  localStorage.setItem('kalios_gems', cyberGems);
  updateGemsUI();
  if (emoji) {
    if (typeof selectedAvatarEmoji !== 'undefined') selectedAvatarEmoji = emoji;
    document.getElementById('hudAvatar').textContent = emoji;
    alert(`🎉 تم تفعيل الأفاتار ${emoji} بنجاح!`);
  } else {
    document.querySelector('.kali-header').style.borderColor = item === 'theme_red' ? '#ef4444' : '#a855f7';
    alert("🎨 تم تغيير ثيم الواجهة بنجاح!");
  }
}

let secretPin = "4819";
function resetPinGame() {
  secretPin = ['0','1','2','3','4','5','6','7','8','9'].sort(() => Math.random() - 0.5).slice(0, 4).join('');
  const log = document.getElementById('pinGameLog');
  if (log) log.innerHTML = "🔒 تم توليد رمز سري من 4 أرقام!";
}
resetPinGame();

function checkPinGuess() {
  const inp = document.getElementById('pinGuessInput');
  const g = inp.value.trim();
  const log = document.getElementById('pinGameLog');
  if (!/^\d{4}$/.test(g)) return;
  inp.value = "";
  if (g === secretPin) {
    log.innerHTML = `<div style="color:#34d399;">🔓 صحيح (${secretPin})! +45 💎</div>` + log.innerHTML;
    addGems(45); resetPinGame(); return;
  }
  let h = "";
  for (let i = 0; i < 4; i++) h += (g[i] === secretPin[i]) ? "🟩" : (secretPin.includes(g[i]) ? "🟨" : "⬛");
  log.innerHTML = `<div>${g} ➔ ${h}</div>` + log.innerHTML;
}

function spinCyberWheel() {
  const disp = document.getElementById('spinWheelDisplay');
  const prizes = Array.of(15, 25, 40, 60, 100, 150);
  const won = prizes[Math.floor(Math.random() * prizes.length)];
  disp.textContent = `🎉 +${won} 💎!`;
  addGems(won);
}

let malwareTimerObj = null;
function startMalwareGame() {
  clearInterval(malwareTimerObj);
  const arena = document.getElementById('malwareArena');
  let t = 12, hits = 0;
  document.getElementById('malwareTimer').textContent = t;
  document.getElementById('malwareHits').textContent = hits;
  function spawn() {
    arena.innerHTML = "";
    const b = document.createElement('button');
    b.textContent = "🦠";
    b.style.cssText = `position:absolute;left:${Math.random()*80}%;top:${Math.random()*60}%;font-size:1.6rem;background:none;border:none;cursor:pointer;`;
    b.onclick = () => { hits++; document.getElementById('malwareHits').textContent = hits; spawn(); };
    arena.appendChild(b);
  }
  spawn();
  malwareTimerObj = setInterval(() => {
    t--; document.getElementById('malwareTimer').textContent = t;
    if (t <= 0) {
      clearInterval(malwareTimerObj);
      arena.innerHTML = `<div style="padding-top:30px;color:#34d399;font-weight:bold;">ربحت +${hits * 5} 💎!</div>`;
      if (hits > 0) addGems(hits * 5);
    }
  }, 1000);
}

function showGraduationCertificate() {
  const name = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  document.getElementById('certAgentName').textContent = name;
  document.getElementById('certDetailsBox').textContent = `MISSIONS: ${completedMissions.size} / 15 • GEMS: ${cyberGems} 💎`;
  const certCard = document.querySelector('#certOverlay .cert-frame');
  if (certCard && !document.getElementById('finalFounderThanks')) {
    const tBox = document.createElement('div');
    tBox.id = 'finalFounderThanks';
    tBox.style.cssText = "margin-top:12px;padding:10px;background:rgba(168,85,247,0.15);border:1px solid #c084fc;border-radius:10px;font-size:0.85rem;color:#f3e8ff;";
    tBox.textContent = "💌 شكراً لشغفك بالتعلم! نتمنى لك مستقبلاً مشرقاً في عالم الأمن السيبراني. — مؤسِّسة الأكاديمية: حنان ✨";
    certCard.appendChild(tBox);
  }
  document.getElementById('certOverlay').style.display = 'flex';
}

let mqttClient = null;
const SQUAD_TOPIC = 'kali_os_global_squad_2026_live';
if (typeof mqtt !== 'undefined') {
  mqttClient = mqtt.connect('wss://broker.emqx.io:8084/mqtt');
  mqttClient.on('connect', () => mqttClient.subscribe(SQUAD_TOPIC));
  mqttClient.on('message', (topic, msg) => {
    if (topic === SQUAD_TOPIC) {
      try {
        const m = JSON.parse(msg.toString());
        const feed = document.getElementById('squadChatFeed');
        if (feed) {
          const div = document.createElement('div');
          div.style.cssText = "background:rgba(16,185,129,0.12);padding:8px 10px;border-radius:8px;border-right:3px solid #10b981;";
          div.innerHTML = `<strong style="color:#34d399;">${m.avatar} ${m.name}:</strong> <span style="color:#e2e8f0;">${m.text}</span>`;
          feed.appendChild(div);
          feed.scrollTop = feed.scrollHeight;
        }
      } catch (e) {}
    }
  });
}

function sendSquadMsg() {
  const inp = document.getElementById('squadChatInput');
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  inp.value = "";
  const name = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  const payload = { avatar: typeof selectedAvatarEmoji !== 'undefined' ? selectedAvatarEmoji : '🐉', name, text };
  if (mqttClient && mqttClient.connected) mqttClient.publish(SQUAD_TOPIC, JSON.stringify(payload));

  const lower = text.toLowerCase();
  if (lower.includes('nmap') || lower.includes('ماب')) {
    setTimeout(() => {
      if (mqttClient && mqttClient.connected) {
        mqttClient.publish(SQUAD_TOPIC, JSON.stringify({ avatar: "🤖", name: "Cipher Bot", text: "🛡️ Nmap (ماب): أداة فحص الشبكات والمنافذ المفتوحة. جربها في التيرمينال: nmap -sV 10.10.10.5" }));
      }
    }, 400);
  }
}

document.getElementById('squadChatInput')?.addEventListener('keypress', e => { if (e.key === 'Enter') sendSquadMsg(); });

loadTopic('networking');
updateGemsUI();
// ==========================================
// محرك الترجمة الشاملة لكل الصفحات والدروس والاختبارات (v8.5)
// ==========================================
const FULL_UI_LANGS = {
  ar: {
    dir: "rtl", sub: "منصة التدريب التفاعلية للشبكات، لينكس، والأمن السيبراني",
    nav: ["🗺️ دليل المبتدئ", "📚 الدروس (6)", "🧠 الاختبار (15)", "💻 التيرمينال (15)", "🎙️ غرفة الصوت", "🛒 المتجر", "🎮 ألعاب الهاكر"],
    unitsTitle: "📂 وحدات التدريب (6 أقسام)",
    units: ["1. الشبكات العميقة", "2. أنظمة التشغيل ولينكس", "3. قاموس أوامر لينكس", "4. ترسانة أدوات كالي", "5. ثغرات الويب (OWASP)", "6. خطوات اختبار الاختراق"],
    quizTitle: "🧠 اختبار تقييم المستوى (15 سؤال)", labTitle: "🎯 التحديات العملية (15)", ph: "اكتبي الأمر هنا أو اضغطي نسخ..."
  },
  en: {
    dir: "ltr", sub: "Interactive Cybersecurity, Networking & Kali Linux Training Platform",
    nav: ["🗺️ Guide", "📚 Modules (6)", "🧠 Quiz (15)", "💻 Terminal (15)", "🎙️ Live Squad", "🛒 VIP Shop", "🎮 Arcade"],
    unitsTitle: "📂 Training Modules (6 Units)",
    units: ["1. Deep Networking", "2. OS & Linux Internals", "3. Linux Commands", "4. Kali Linux Arsenal", "5. Web Security (OWASP)", "6. Pentest Methodology"],
    quizTitle: "🧠 Cybersecurity Assessment (15 Questions)", labTitle: "🎯 Practical Terminal Challenges", ph: "Type command or click Copy..."
  },
  fr: {
    dir: "ltr", sub: "Plateforme Interactive de Cybersécurité, Réseaux et Kali Linux",
    nav: ["🗺️ Guide", "📚 Cours (6)", "🧠 Quiz (15)", "💻 Terminal (15)", "🎙️ Vocal Live", "🛒 Boutique", "🎮 Arcade"],
    unitsTitle: "📂 Modules de Formation (6)",
    units: ["1. Réseaux Profonds", "2. Système Linux", "3. Commandes Linux", "4. Outils Kali Linux", "5. Failles Web (OWASP)", "6. Méthodologie Pentest"],
    quizTitle: "🧠 Évaluation Cybersécurité (15 Questions)", labTitle: "🎯 Défis Pratiques Terminal", ph: "Tapez une commande ou Copier..."
  },
  es: {
    dir: "ltr", sub: "Plataforma Interactiva de Ciberseguridad, Redes y Kali Linux",
    nav: ["🗺️ Guía", "📚 Módulos (6)", "🧠 Examen (15)", "💻 Terminal (15)", "🎙️ Sala Voz", "🛒 Tienda VIP", "🎮 Arcade"],
    unitsTitle: "📂 Módulos de Entrenamiento",
    units: ["1. Redes Profundas", "2. Sistemas y Linux", "3. Comandos Linux", "4. Herramientas Kali", "5. Seguridad Web (OWASP)", "6. Metodología Pentest"],
    quizTitle: "🧠 Evaluación de Ciberseguridad (15 Preguntas)", labTitle: "🎯 Retos Prácticos Terminal", ph: "Escribe comando o Copiar..."
  },
  ru: {
    dir: "ltr", sub: "Интерактивная платформа по кибербезопасности, сетям и Kali Linux",
    nav: ["🗺️ Гид", "📚 Курсы (6)", "🧠 Тест (15)", "💻 Терминал (15)", "🎙️ Голос Чат", "🛒 Магазин", "🎮 Аркада"],
    unitsTitle: "📂 Учебные модули (6)",
    units: ["1. Компьютерные сети", "2. Устройство Linux", "3. Команды Linux", "4. Инструменты Kali", "5. Веб-уязвимости", "6. Этапы пентеста"],
    quizTitle: "🧠 Тест по кибербезопасности (15 вопросов)", labTitle: "🎯 Практические задания", ph: "Введите команду или Копировать..."
  },
  zh: {
    dir: "ltr", sub: "交互式网络安全、计算机网络与 Kali Linux 实战训练平台",
    nav: ["🗺️ 新手指南", "📚 课程 (6)", "🧠 测验 (15)", "💻 终端 (15)", "🎙️ 语音房", "🛒 商店", "🎮 街机游戏"],
    unitsTitle: "📂 核心训练模块 (6个单元)",
    units: ["1. 计算机网络", "2. Linux 操作系统", "3. Linux 核心命令", "4. Kali 安全工具", "5. Web 安全漏洞", "6. 渗透测试流程"],
    quizTitle: "🧠 网络安全综合测验 (15题)", labTitle: "🎯 终端实战挑战 (15)", ph: "输入命令或点击复制..."
  }
};

const EN_TOPICS_DATA = {
  networking: {
    title: "🌐 1. Deep Networking Fundamentals",
    diagramTitle: "📊 Data Flow Diagram (Client → DNS → Firewall → Server)",
    cards: [
      { title: "OSI 7-Layer Model", desc: "Explains how data travels from physical cables (Layer 1) through IP and TCP/UDP ports up to applications (Layer 7).", example: "Layer 1 -> Layer 7" },
      { title: "TCP vs UDP Protocols", desc: "TCP ensures reliable, ordered packet delivery (Web), while UDP prioritizes raw speed (Streaming & Gaming).", example: "TCP vs UDP" },
      { title: "MAC Address & ARP", desc: "MAC is the permanent hardware ID of a network card, and ARP maps local IP addresses to MAC addresses.", example: "arp -a | ip link" },
      { title: "Critical Network Ports", desc: "Port 21 (FTP), Port 22 (SSH), Port 80 (HTTP), and Port 443 (Secure HTTPS).", example: "21 | 22 | 80 | 443" }
    ]
  },
  os_linux: {
    title: "🐧 2. OS & Linux Internals",
    diagramTitle: "🌲 Linux File System Tree (Root /)",
    cards: [
      { title: "Kernel vs Bash Shell", desc: "The Kernel controls CPU and hardware, while Bash Shell translates your terminal commands to the Kernel.", example: "uname -r | echo $SHELL" },
      { title: "Account Files (/etc/passwd)", desc: "User accounts are stored in /etc/passwd and encrypted password hashes are protected in /etc/shadow.", example: "cat /etc/passwd" },
      { title: "Numeric Permissions (Chmod)", desc: "Read = 4, Write = 2, Execute = 1. Number 7 grants full permissions (rwx).", example: "chmod 755 script.sh" },
      { title: "APT Package Manager", desc: "Update Kali Linux and install security tools directly from the terminal in one command.", example: "sudo apt update && sudo apt install nmap" }
    ]
  },
  commands: {
    title: "⌨️ 3. Linux Commands Dictionary",
    diagramTitle: "⚡ Pipes (|) & Redirection (>)",
    cards: [
      { title: "Navigation (pwd, ls, cd)", desc: "pwd shows current path, ls -la reveals hidden files, and cd changes directories.", example: "pwd | ls -la | cd ~" },
      { title: "Smart Search (grep)", desc: "Filters large log files for specific keywords instantaneously.", example: "grep \"failed\" auth.log" },
      { title: "System Search (find)", desc: "Searches the entire file system by filename, extension, or permissions.", example: "find / -name \"*.conf\"" },
      { title: "Network Tools (curl, netstat)", desc: "curl fetches web pages in terminal and netstat displays active network ports.", example: "netstat -tulnp" }
    ]
  },
  kali_tools: {
    title: "🛡️ 4. Kali Linux Arsenal",
    diagramTitle: "🎯 Scanning Open Ports with Nmap",
    cards: [
      { title: "Nmap Scanner", desc: "Discovers live hosts, open ports, and running service versions (-sV).", example: "nmap -sV 10.10.10.5" },
      { title: "Gobuster Directory Finder", desc: "Discovers hidden web directories and admin panels using wordlists.", example: "gobuster 10.10.10.5" },
      { title: "SQLmap Automated SQLi", desc: "Automatically detects and exploits SQL injection vulnerabilities.", example: "sqlmap target.com" },
      { title: "Hydra Password Cracker", desc: "Tests password strength on remote services like SSH and HTTP.", example: "hydra 10.10.10.5" }
    ]
  },
  web_sec: {
    title: "🕸️ 5. Web Vulnerabilities (OWASP Top 10)",
    diagramTitle: "⚠️ SQL Injection Attack Flow",
    cards: [
      { title: "SQL Injection (SQLi)", desc: "Bypassing login screens or extracting data when user input is not sanitized.", example: "' OR '1'='1' --" },
      { title: "Cross-Site Scripting (XSS)", desc: "Injecting malicious JavaScript payloads into vulnerable web pages.", example: "alert(1)" },
      { title: "Source Code Inspection", desc: "Using Ctrl+U or F12 to uncover hidden developer comments and endpoints.", example: "Ctrl + U | F12" },
      { title: "Brute Force Defense", desc: "Mitigating automated login attacks using Rate Limiting and 2FA.", example: "2FA + Rate Limit" }
    ]
  },
  methodology: {
    title: "🧭 6. Penetration Testing Methodology",
    diagramTitle: "🔄 5 Phases of Ethical Hacking",
    cards: [
      { title: "1. Reconnaissance", desc: "Gathering public intelligence about target domains and IP addresses.", example: "whois target.com" },
      { title: "2. Scanning", desc: "Mapping open ports and services using Nmap and Gobuster.", example: "nmap -sV 10.10.10.5" },
      { title: "3 & 4. Exploitation & PrivEsc", desc: "Validating vulnerabilities and escalating privileges to Root.", example: "sudo -l" },
      { title: "5. Security Reporting", desc: "Documenting findings and remediation steps for developers.", example: "Security Report" }
    ]
  }
};

const EN_QUIZ_LIST = [
  { q: "1. What is the default port for secure HTTPS websites?", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
  { q: "2. Which Linux command reveals hidden files?", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
  { q: "3. Where are encrypted user passwords stored in Linux?", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
  { q: "4. What does permission number 7 mean in chmod?", opts: ["Read only", "Read, Write & Execute (rwx)", "Write only", "No access"], ans: 1 },
  { q: "5. Which tool scans servers for open ports?", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
  { q: "6. Which symbol pipes output from one command to another?", opts: [">", "&", "|", "#"], ans: 2 },
  { q: "7. Which vulnerability injects database commands via inputs?", opts: ["XSS", "SQL Injection", "DDoS", "ARP"], ans: 1 },
  { q: "8. What is the first phase of ethical penetration testing?", opts: ["Reporting", "Privilege Escalation", "Reconnaissance", "Clearing Logs"], ans: 2 },
  { q: "9. Which tool captures and analyzes live network packets?", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
  { q: "10. Which command searches for a keyword inside a file?", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
  { q: "11. Which Nmap flag detects running service versions?", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
  { q: "12. Which flaw injects malicious JavaScript into web pages?", opts: ["SQLi", "XSS", "SSH", "ARP"], ans: 1 },
  { q: "13. Which tool acts as an intercepting proxy for web requests?", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
  { q: "14. What does chmod +x script.sh do?", opts: ["Deletes file", "Grants execute permission", "Copies file", "Reboots"], ans: 1 },
  { q: "15. What is the default port for encrypted SSH?", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
];

const EN_MISSION_TITLES = [
  "1. Check Identity", "2. Reveal Hidden Files", "3. Read Targets File", "4. Test Connectivity",
  "5. Scan Ports (Nmap)", "6. Find Paths (Gobuster)", "7. Brute Force (Hydra)", "8. Capture Root Flag",
  "9. Search Logs (grep)", "10. Active Ports (netstat)", "11. Decode Secret", "12. Grant Execute (+x)",
  "13. Run Exploit Script", "14. Test SQLi (SQLmap)", "15. Graduate & Certificate"
];

loadTopic = function(topicKey, btnEl) {
  activeTopicKey = topicKey;
  const sourceObj = (currentLang === 'ar') ? ACADEMY_TOPICS : EN_TOPICS_DATA;
  const data = sourceObj[topicKey] || sourceObj.networking;
  const svgSource = ACADEMY_TOPICS[topicKey]?.diagramSVG || "";
  if (btnEl) {
    document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }
  const d = UI_DICT[currentLang] || UI_DICT.en;
  const viewer = document.getElementById('lessonContent');
  if (!viewer) return;

  viewer.innerHTML = `
    <div class="lesson-header">
      <h2>${data.title}</h2>
      <button class="practice-jump-btn" onclick="switchMode('lab')">${d.jump}</button>
    </div>
    <div class="diagram-box">
      <div class="diagram-title">${data.diagramTitle}</div>
      ${svgSource}
    </div>
    <div class="cards-grid">
      ${data.cards.map(c => `
        <div class="info-card">
          <div><h3>${c.title}</h3><p>${c.desc}</p></div>
          <div class="card-footer-row">
            <span class="cmd-badge">${c.example}</span>
            <button class="listen-btn" onclick="speakExplanation('${c.title.replace(/'/g, "")}', '')">${d.listen}</button>
          </div>
        </div>
      `).join('')}
    </div>`;
};

renderQuiz = function() {
  const container = document.getElementById('quizContainer');
  if (!container) return;
  const qList = (currentLang === 'ar') ? QUIZ_QUESTIONS : EN_QUIZ_LIST;
  container.innerHTML = qList.map((item, qIdx) => `
    <div class="quiz-q-card">
      <h4>${item.q}</h4>
      <div class="quiz-options">
        ${item.opts.map((opt, oIdx) => `<button class="quiz-opt-btn" id="q-${qIdx}-${oIdx}" onclick="checkAnswer(${qIdx}, ${oIdx})">${opt}</button>`).join('')}
      </div>
    </div>
  `).join('');
};

renderMissions = function() {
  const box = document.getElementById('missionsContainer');
  if (!box) return;
  const copyTxt = (UI_DICT[currentLang] || UI_DICT.en).copy;
  box.innerHTML = LAB_MISSIONS.map((m, i) => `
    <div class="mission-box ${completedMissions.has(m.id) ? 'done' : ''}">
      <strong>${completedMissions.has(m.id) ? '✅' : '🔹'} ${currentLang === 'ar' ? m.title : EN_MISSION_TITLES[i]}</strong>
      <button class="copy-cmd-btn" onclick="copyMissionCmd('${m.cmd}')">${copyTxt}</button>
    </div>
  `).join('');
};

renderGuide = function() {
  const box = document.getElementById('guideContent');
  if (!box) return;
  const d = UI_DICT[currentLang] || UI_DICT.en;
  if (currentLang === 'ar') {
    box.innerHTML = `
      <div class="lesson-header"><h2>${d.guideTitle}</h2></div>
      <div class="cards-grid">
        <div class="info-card"><h3>1️⃣ ما هو KALI-OS؟</h3><p>محاكي تفاعلي آمن لنظام <b>Kali Linux</b> لتعلم الشبكات والاختراق الأخلاقي من الصفر.</p></div>
        <div class="info-card"><h3>2️⃣ الدروس والرسومات</h3><p>اقرئي الوحدات الست واستمعي للشرح الإنجليزي لفهم الأساسيات والمنافذ.</p></div>
        <div class="info-card"><h3>3️⃣ الاختبار والألعاب</h3><p>أجيبي على الأسئلة الـ 15 والعبي ألعاب الهاكر لربح الجواهر <b>💎</b>.</p></div>
        <div class="info-card"><h3>4️⃣ التيرمينال والشهادة</h3><p>استخدمي زر <b>📋 نسخ الأمر</b> لحل التحديات الـ 15 والحصول على شهادة التخرج!</p></div>
      </div>`;
  } else {
    box.innerHTML = `
      <div class="lesson-header"><h2>${d.guideTitle}</h2></div>
      <div class="cards-grid">
        <div class="info-card"><h3>1️⃣ What is KALI-OS?</h3><p>A safe, browser-based <b>Kali Linux</b> simulator to master networking and ethical hacking from scratch.</p></div>
        <div class="info-card"><h3>2️⃣ Visual Modules & Audio</h3><p>Explore the 6 core modules with SVG architecture diagrams and English voice explanations.</p></div>
        <div class="info-card"><h3>3️⃣ Quiz & Cyber Arcade</h3><p>Pass the 15-question assessment and play mini-games to earn <b>💎 Gems</b> for the VIP Shop.</p></div>
        <div class="info-card"><h3>4️⃣ Hands-On Terminal</h3><p>Use the <b>📋 Copy Command</b> helper on all 15 challenges to unlock your Graduation Certificate!</p></div>
      </div>`;
  }
};

changeLanguage = function(lang) {
  currentLang = lang;
  const ui = FULL_UI_LANGS[lang] || FULL_UI_LANGS.en;
  document.documentElement.dir = ui.dir;
  document.getElementById('subHeaderText').textContent = ui.sub;

  const btnIds = ['btnGuideMode', 'btnLearnMode', 'btnQuizMode', 'btnLabMode', 'btnCommsMode', 'btnArcadeMode'];
  btnIds.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (el && ui.nav[idx]) el.textContent = ui.nav[idx];
  });

  document.getElementById('sidebarUnitsTitle').textContent = ui.unitsTitle;
  ['nav-net', 'nav-os', 'nav-cmd', 'nav-tools', 'nav-web', 'nav-meth'].forEach((id, idx) => {
    const el = document.getElementById(id);
    if (el && ui.units[idx]) el.textContent = ui.units[idx];
  });

  document.getElementById('quizHeaderTitle').textContent = ui.quizTitle;
  document.getElementById('labSidebarTitle').textContent = ui.labTitle;
  document.getElementById('termInput').placeholder = ui.ph;

  loadTopic(activeTopicKey, null);
  renderGuide();
  renderQuiz();
  renderMissions();
};
// ==========================================
// ترجمة الأسئلة الـ 15 والدليل والدروس بالفرنسية والإسبانية والروسية والصينية
// ==========================================
const NATIVE_QUIZZES = {
  fr: [
    { q: "1. Quel est le port par défaut pour HTTPS ?", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
    { q: "2. Quelle commande Linux affiche les fichiers cachés ?", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
    { q: "3. Où sont stockés les mots de passe chiffrés sous Linux ?", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
    { q: "4. Que signifie la permission 7 dans chmod ?", opts: ["Lecture seule", "Lecture, Écriture, Exécution (rwx)", "Écriture seule", "Aucun accès"], ans: 1 },
    { q: "5. Quel outil scanne les ports ouverts d'un serveur ?", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
    { q: "6. Quel symbole relie la sortie d'une commande à une autre (Pipe) ?", opts: [">", "&", "|", "#"], ans: 2 },
    { q: "7. Quelle faille injecte des requêtes SQL via un formulaire ?", opts: ["XSS", "SQL Injection", "DDoS", "ARP"], ans: 1 },
    { q: "8. Quelle est la première étape d'un test d'intrusion ?", opts: ["Rapport", "Élévation privilèges", "Reconnaissance", "Effacer logs"], ans: 2 },
    { q: "9. Quel outil capture le trafic réseau en direct ?", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
    { q: "10. Quelle commande cherche un mot-clé dans un fichier ?", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
    { q: "11. Quelle option Nmap détecte la version des services ?", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
    { q: "12. Quelle faille injecte du JavaScript malveillant ?", opts: ["SQLi", "XSS", "SSH", "ARP"], ans: 1 },
    { q: "13. Quel outil agit comme proxy pour intercepter le trafic Web ?", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
    { q: "14. Que fait la commande chmod +x script.sh ?", opts: ["Supprime", "Rend exécutable", "Copie", "Redémarre"], ans: 1 },
    { q: "15. Quel est le port par défaut pour SSH ?", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
  ],
  es: [
    { q: "1. ¿Cuál es el puerto predeterminado para HTTPS?", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
    { q: "2. ¿Qué comando de Linux muestra los archivos ocultos?", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
    { q: "3. ¿Dónde se guardan las contraseñas cifradas en Linux?", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
    { q: "4. ¿Qué significa el permiso 7 en chmod?", opts: ["Solo lectura", "Lectura, Escritura y Ejecución (rwx)", "Solo escritura", "Sin acceso"], ans: 1 },
    { q: "5. ¿Qué herramienta escanea puertos abiertos?", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
    { q: "6. ¿Qué símbolo pasa la salida de un comando a otro (Pipe)?", opts: [">", "&", "|", "#"], ans: 2 },
    { q: "7. ¿Qué vulnerabilidad inyecta comandos SQL?", opts: ["XSS", "SQL Injection", "DDoS", "ARP"], ans: 1 },
    { q: "8. ¿Cuál es la primera fase del pentesting?", opts: ["Reporte", "Escalada privilegios", "Reconocimiento", "Borrar logs"], ans: 2 },
    { q: "9. ¿Qué herramienta analiza paquetes de red en vivo?", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
    { q: "10. ¿Qué comando busca una palabra dentro de un archivo?", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
    { q: "11. ¿Qué opción de Nmap detecta versiones de servicios?", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
    { q: "12. ¿Qué fallo inyecta JavaScript malicioso en páginas web?", opts: ["SQLi", "XSS", "SSH", "ARP"], ans: 1 },
    { q: "13. ¿Qué herramienta intercepta peticiones web como proxy?", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
    { q: "14. ¿Qué hace chmod +x script.sh?", opts: ["Borra archivo", "Da permiso de ejecución", "Copia", "Reinicia"], ans: 1 },
    { q: "15. ¿Cuál es el puerto predeterminado para SSH?", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
  ],
  ru: [
    { q: "1. Какой порт используется по умолчанию для HTTPS?", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
    { q: "2. Какая команда Linux показывает скрытые файлы?", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
    { q: "3. Где хранятся зашифрованные пароли в Linux?", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
    { q: "4. Что означает право доступа 7 в команде chmod?", opts: ["Только чтение", "Чтение, запись и выполнение (rwx)", "Только запись", "Нет доступа"], ans: 1 },
    { q: "5. Какой инструмент сканирует открытые порты?", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
    { q: "6. Какой символ передает вывод одной команды другой (Pipe)?", opts: [">", "&", "|", "#"], ans: 2 },
    { q: "7. Какая уязвимость внедряет SQL-запросы через формы?", opts: ["XSS", "SQL Injection", "DDoS", "ARP"], ans: 1 },
    { q: "8. Какой первый этап этичного пентеста?", opts: ["Отчет", "Повышение прав", "Разведка (Recon)", "Очистка логов"], ans: 2 },
    { q: "9. Какой инструмент перехватывает сетевой трафик?", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
    { q: "10. Какая команда ищет слово внутри файла?", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
    { q: "11. Какой флаг Nmap определяет версии служб?", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
    { q: "12. Какая уязвимость внедряет вредоносный JavaScript?", opts: ["SQLi", "XSS", "SSH", "ARP"], ans: 1 },
    { q: "13. Какой инструмент работает как прокси для веб-запросов?", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
    { q: "14. Что делает команда chmod +x script.sh?", opts: ["Удаляет файл", "Дает право на запуск", "Копирует", "Перезагружает"], ans: 1 },
    { q: "15. Какой порт используется по умолчанию для SSH?", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
  ],
  zh: [
    { q: "1. 安全网站 HTTPS 的默认端口号是多少？", opts: ["Port 21", "Port 80", "Port 443", "Port 22"], ans: 2 },
    { q: "2. 哪个 Linux 命令可以显示隐藏文件？", opts: ["pwd", "ls -la", "cat", "mkdir"], ans: 1 },
    { q: "3. Linux 系统中加密的用户密码存储在哪里？", opts: ["/home/kali", "/bin/bash", "/etc/shadow", "/var/log"], ans: 2 },
    { q: "4. chmod 命令中的数字 7 代表什么权限？", opts: ["只读", "读取、写入和执行 (rwx)", "只写", "禁止访问"], ans: 1 },
    { q: "5. 哪个工具用于扫描服务器并发现开放端口？", opts: ["Nmap", "Hydra", "SQLmap", "Nano"], ans: 0 },
    { q: "6. 哪个符号用于将一个命令的输出传递给另一个命令（管道）？", opts: [">", "&", "|", "#"], ans: 2 },
    { q: "7. 通过输入框注入数据库指令的漏洞叫什么？", opts: ["XSS", "SQL Injection (SQL注入)", "DDoS", "ARP"], ans: 1 },
    { q: "8. 道德黑客渗透测试的第一阶段是什么？", opts: ["编写报告", "权限提升", "信息收集与侦察", "清除日志"], ans: 2 },
    { q: "9. 哪个工具用于实时捕获和分析网络数据包？", opts: ["Wireshark", "Gobuster", "Hydra", "John"], ans: 0 },
    { q: "10. 哪个命令用于在文件中搜索特定关键词？", opts: ["touch", "grep", "chmod", "ping"], ans: 1 },
    { q: "11. Nmap 的哪个参数用于探测运行服务的版本？", opts: ["nmap -p", "nmap -sV", "nmap -L", "nmap -x"], ans: 1 },
    { q: "12. 哪种漏洞会在网页中注入恶意 JavaScript 代码？", opts: ["SQLi", "XSS (跨站脚本)", "SSH", "ARP"], ans: 1 },
    { q: "13. 哪个工具作为代理拦截和修改网页请求？", opts: ["Burp Suite", "Netcat", "Aircrack", "Ping"], ans: 0 },
    { q: "14. chmod +x script.sh 命令的作用是什么？", opts: ["删除文件", "赋予执行权限", "复制文件", "重启系统"], ans: 1 },
    { q: "15. 加密远程连接 SSH 的默认端口是多少？", opts: ["Port 21", "Port 22", "Port 53", "Port 8080"], ans: 1 }
  ]
};
const NATIVE_MISSIONS = {
  fr: ["1. Identité (whoami)", "2. Fichiers cachés (ls -la)", "3. Lire targets.txt", "4. Ping cible", "5. Scan Nmap", "6. Gobuster", "7. Hydra SSH", "8. Flag Root", "9. Logs grep", "10. Ports netstat", "11. Décoder base64", "12. Chmod +x", "13. Lancer exploit", "14. Test SQLmap", "15. Certificat"],
  es: ["1. Identidad (whoami)", "2. Archivos ocultos (ls -la)", "3. Leer targets.txt", "4. Ping objetivo", "5. Escaneo Nmap", "6. Gobuster", "7. Hydra SSH", "8. Bandera Root", "9. Logs grep", "10. Puertos netstat", "11. Decodificar base64", "12. Chmod +x", "13. Ejecutar exploit", "14. Prueba SQLmap", "15. Certificado"],
  ru: ["1. Проверка прав (whoami)", "2. Скрытые файлы (ls -la)", "3. Чтение targets.txt", "4. Пинг цели", "5. Скан Nmap", "6. Поиск Gobuster", "7. Взлом Hydra", "8. Флаг Root", "9. Поиск grep", "10. Порты netstat", "11. Декод base64", "12. Права chmod +x", "13. Запуск эксплойта", "14. Тест SQLmap", "15. Сертификат"],
  zh: ["1. 查看身份 (whoami)", "2. 隐藏文件 (ls -la)", "3. 读取目标文件", "4. 测试连通 (ping)", "5. 扫描端口 (Nmap)", "6. 探测目录 (Gobuster)", "7. 爆破密码 (Hydra)", "8. 获取 Flag", "9. 搜索日志 (grep)", "10. 活动端口 (netstat)", "11. 解码文件 (base64)", "12. 赋予权限 (chmod +x)", "13. 运行脚本", "14. 注入检测 (SQLmap)", "15. 毕业证书"]
};

renderQuiz = function() {
  const container = document.getElementById('quizContainer');
  if (!container) return;
  let qList = QUIZ_QUESTIONS;
  if (currentLang === 'en') qList = EN_QUIZ_LIST;
  else if (NATIVE_QUIZZES[currentLang]) qList = NATIVE_QUIZZES[currentLang];

  container.innerHTML = qList.map((item, qIdx) => `
    <div class="quiz-q-card">
      <h4>${item.q}</h4>
      <div class="quiz-options">
        ${item.opts.map((opt, oIdx) => `<button class="quiz-opt-btn" id="q-${qIdx}-${oIdx}" onclick="checkAnswer(${qIdx}, ${oIdx})">${opt}</button>`).join('')}
      </div>
    </div>
  `).join('');
};

renderMissions = function() {
  const box = document.getElementById('missionsContainer');
  if (!box) return;
  const copyTxt = (UI_DICT[currentLang] || UI_DICT.en).copy;
  const mArr = NATIVE_MISSIONS[currentLang] || (currentLang === 'ar' ? null : EN_MISSION_TITLES);
  box.innerHTML = LAB_MISSIONS.map((m, i) => `
    <div class="mission-box ${completedMissions.has(m.id) ? 'done' : ''}">
      <strong>${completedMissions.has(m.id) ? '✅' : '🔹'} ${mArr ? mArr[i] : m.title}</strong>
      <button class="copy-cmd-btn" onclick="copyMissionCmd('${m.cmd}')">${copyTxt}</button>
    </div>
  `).join('');
};

renderQuiz();
renderMissions();
// ==========================================
// ترجمة شاملة لغرفة التواصل، المتجر، والألعاب بجميع اللغات الست (v9.0)
// ==========================================
const EXTRA_SECTIONS_I18N = {
  ar: {
    shopBtn: "🛒 المتجر",
    commsTitle: "🎙️ غرفة التواصل الصوتي والنصي (Live Cyber Squad)",
    voiceH3: "قناة الصوت المباشرة",
    voiceP: "افتحي قناة الصوت الجماعية وتحدثي بالمايك مع صديقاتك أو المتدربين أثناء حل تحديات التيرمينال!",
    voiceBtn: "🎙️ فتح المايك والانضمام للصوت",
    chatHead: "💬 دردشة المتدربين المباشرة (#kali-general)",
    chatPh: "اكتبي رسالتك للفريق...",
    sendBtn: "إرسال",
    shopTitle: "💎 المحفظة الرقمية ومتجر الامتيازات (VIP Shop)",
    arcadeTitle: "🎮 صالة ألعاب الهاكر المصغرة (Cyber Arcade)"
  },
  en: {
    shopBtn: "🛒 Shop",
    commsTitle: "🎙️ Live Voice & Squad Comms Room",
    voiceH3: "Live Voice Channel",
    voiceP: "Join the group voice channel and talk via mic with trainees while solving terminal challenges!",
    voiceBtn: "🎙️ Open Mic & Join Voice",
    chatHead: "💬 Live Trainee Chat (#kali-general)",
    chatPh: "Type a message to the squad...",
    sendBtn: "Send",
    shopTitle: "💎 Cyber Wallet & VIP Rewards Shop",
    arcadeTitle: "🎮 Cyber Arcade Mini-Games (Earn 💎)"
  },
  fr: {
    shopBtn: "🛒 Boutique",
    commsTitle: "🎙️ Salon Vocal et Discussion en Direct",
    voiceH3: "Canal Vocal en Direct",
    voiceP: "Rejoignez le canal vocal et discutez au micro avec les autres membres pendant les défis !",
    voiceBtn: "🎙️ Ouvrir le Micro et Rejoindre",
    chatHead: "💬 Chat en Direct (#kali-general)",
    chatPh: "Écrivez votre message...",
    sendBtn: "Envoyer",
    shopTitle: "💎 Portefeuille Cyber et Boutique VIP",
    arcadeTitle: "🎮 Mini-Jeux Cyber Arcade (Gagnez des 💎)"
  },
  es: {
    shopBtn: "🛒 Tienda",
    commsTitle: "🎙️ Sala de Voz y Chat en Vivo (Live Squad)",
    voiceH3: "Canal de Voz en Directo",
    voiceP: "¡Únete al canal de voz grupal y habla por micrófono mientras resuelves los retos de la terminal!",
    voiceBtn: "🎙️ Abrir Micrófono y Unirse",
    chatHead: "💬 Chat en Vivo (#kali-general)",
    chatPh: "Escribe tu mensaje al equipo...",
    sendBtn: "Enviar",
    shopTitle: "💎 Billetera Digital y Tienda VIP",
    arcadeTitle: "🎮 Sala de Juegos Hacker (Gana 💎)"
  },
  ru: {
    shopBtn: "🛒 Магазин",
    commsTitle: "🎙️ Голосовой и текстовый чат (Live Squad)",
    voiceH3: "Голосовой канал",
    voiceP: "Подключайтесь к голосовому каналу и общайтесь по микрофону во время решения задач!",
    voiceBtn: "🎙️ Включить микрофон и войти",
    chatHead: "💬 Живой чат участников (#kali-general)",
    chatPh: "Введите сообщение команде...",
    sendBtn: "Отправить",
    shopTitle: "💎 Кибер-кошелек и VIP Магазин",
    arcadeTitle: "🎮 Мини-игры хакера (Заработай 💎)"
  },
  zh: {
    shopBtn: "🛒 商店",
    commsTitle: "🎙️ 实时语音与团队聊天室 (Live Squad)",
    voiceH3: "实时语音频道",
    voiceP: "加入群组语音频道，在解决终端挑战的同时与其他学员实时语音交流！",
    voiceBtn: "🎙️ 打开麦克风并加入语音",
    chatHead: "💬 学员实时聊天 (#kali-general)",
    chatPh: "输入发送给团队的消息...",
    sendBtn: "发送",
    shopTitle: "💎 数字钱包与 VIP 特权商店",
    arcadeTitle: "🎮 黑客街机小游戏 (赢取 💎)"
  }
};

const prevLangAll = changeLanguage;
changeLanguage = function(lang) {
  prevLangAll(lang);
  const t = EXTRA_SECTIONS_I18N[lang] || EXTRA_SECTIONS_I18N.en;

  // 1. زر المتجر في الشريط العلوي
  const shopBtn = document.getElementById('btnShopMode');
  if (shopBtn) shopBtn.innerHTML = `${t.shopBtn} (<span id="hudGemsCount">${cyberGems}</span> 💎)`;

  // 2. غرفة الصوت والدردشة
  const commsH2 = document.querySelector('#commsSection h2');
  if (commsH2) commsH2.textContent = t.commsTitle;
  const voiceH3 = document.querySelector('#commsSection h3');
  if (voiceH3) voiceH3.textContent = t.voiceH3;
  const voiceP = document.querySelector('#commsSection p');
  if (voiceP) voiceP.textContent = t.voiceP;
  const voiceA = document.querySelector('#commsSection a.launch-btn');
  if (voiceA) voiceA.textContent = t.voiceBtn;
  const chatInput = document.getElementById('squadChatInput');
  if (chatInput) chatInput.placeholder = t.chatPh;
  const sendBtn = document.querySelector('#commsSection button.practice-jump-btn');
  if (sendBtn) sendBtn.textContent = t.sendBtn;

  // 3. المتجر وصالة الألعاب
  const shopH2 = document.querySelector('#shopSection h2');
  if (shopH2) shopH2.textContent = t.shopTitle;
  const arcadeH2 = document.querySelector('#arcadeSection h2');
  if (arcadeH2) arcadeH2.textContent = t.arcadeTitle;
};

changeLanguage(currentLang);
// ==========================================
// الإصلاح الشامل v10.0: ترجمة 100% لكل البطاقات + إصلاح الأزرار + الدردشة الفورية
// ==========================================
const COMPLETE_CARDS_I18N = {
  ar: {
    arcadeNav: "🎮 ألعاب الهاكر",
    shopSub: "اربح الجواهر عبر الاختبارات (+25 💎) والتيرمينال (+50 💎) واستبدلها بامتيازات حصرية!",
    shopCards: [
      { h: "👑 أفاتار الأسطورة (Cyber King)", p: "افتحي الأفاتار الملكي النادر ليظهر بجانب اسمكِ في الشريط والدردشة.", b: "شراء بـ 100 💎" },
      { h: "👽 أفاتار الفضائي (Alien Hacker)", p: "أفاتار الغموض الفضائي لمحترفي فك التشفير والشبكات العميقة.", b: "شراء بـ 150 💎" },
      { h: "🔴 ثيم الفريق الأحمر (Red Team)", p: "غيّري ألوان النظام بالكامل إلى الأحمر القرمزي الهجومي.", b: "تفعيل الثيم بـ 120 💎" },
      { h: "🟣 ثيم النيون البنفسجي (Neon)", p: "حوّلي الواجهة إلى ألوان النيون البنفسجية الساحرة والمضيئة.", b: "تفعيل الثيم بـ 120 💎" }
    ],
    arcadeCards: [
      { h: "🔐 1. كسر القفل الرقمي (PIN Cracker)", p: "خمّن الرمز السري من 4 أرقام مختلفة. 🟩 = مكان صحيح، 🟨 = رقم صحيح بمكان خاطئ.", b1: "فحص الرمز", b2: "🔄 جديد" },
      { h: "🎡 2. عجلة الحظ السيبرانية (Cyber Spin)", p: "أدِر عجلة الحظ السيبرانية وجرّب حظك لربح جواهر مجانية فورية!", b1: "🎡 تدوير العجلة الآن" },
      { h: "👾 3. صائد الفيروسات (12 ثانية)", p: "اضغط على الفيروس 🦠 بأقصى سرعة قبل انتهاء الوقت لربح +5 💎!", b1: "🚀 ابدأ الصيد" }
    ]
  },
  en: {
    arcadeNav: "🎮 Cyber Arcade",
    shopSub: "Earn gems from Quizzes (+25 💎) and Terminal Labs (+50 💎), and unlock exclusive VIP perks!",
    shopCards: [
      { h: "👑 Cyber King Avatar", p: "Unlock the rare royal avatar to display next to your codename and in chat.", b: "Buy for 100 💎" },
      { h: "👽 Alien Hacker Avatar", p: "Unlock the mysterious alien avatar for cryptography masters.", b: "Buy for 150 💎" },
      { h: "🔴 Red Team Theme", p: "Switch the entire interface accent to offensive Red Team crimson.", b: "Activate for 120 💎" },
      { h: "🟣 Cyberpunk Neon Theme", p: "Transform the interface into glowing purple cyberpunk neon.", b: "Activate for 120 💎" }
    ],
    arcadeCards: [
      { h: "🔐 1. PIN Cracker Game", p: "Guess the secret 4-digit code. 🟩 = exact spot, 🟨 = wrong spot.", b1: "Crack PIN", b2: "🔄 Reset" },
      { h: "🎡 2. Cyber Fortune Wheel", p: "Spin the cyber wheel and test your luck for instant free gems!", b1: "🎡 Spin Wheel Now" },
      { h: "👾 3. Malware Hunter (12s)", p: "Click the virus 🦠 as fast as possible before time runs out (+5 💎 each)!", b1: "🚀 Start Hunt" }
    ]
  },
  fr: {
    arcadeNav: "🎮 Jeux Arcade",
    shopSub: "Gagnez des gemmes via les Quiz (+25 💎) et le Terminal (+50 💎) pour débloquer des bonus !",
    shopCards: [
      { h: "👑 Avatar Cyber King", p: "Débloquez l'avatar royal rare pour votre profil et le chat.", b: "Acheter (100 💎)" },
      { h: "👽 Avatar Alien Hacker", p: "Débloquez l'avatar mystérieux des experts en cryptographie.", b: "Acheter (150 💎)" },
      { h: "🔴 Thème Red Team", p: "Passez toute l'interface en rouge offensif Red Team.", b: "Activer (120 💎)" },
      { h: "🟣 Thème Néon Violet", p: "Transformez l'interface avec un style néon violet.", b: "Activer (120 💎)" }
    ],
    arcadeCards: [
      { h: "🔐 1. Craqueur de Code PIN", p: "Devinez le code secret à 4 chiffres. 🟩 = bonne place, 🟨 = mauvaise place.", b1: "Tester", b2: "🔄 Nouveau" },
      { h: "🎡 2. Roue de la Fortune", p: "Tournez la roue cyber pour gagner des gemmes gratuites !", b1: "🎡 Tourner la roue" },
      { h: "👾 3. Chasseur de Virus (12s)", p: "Cliquez sur le virus 🦠 rapidement (+5 💎 par virus) !", b1: "🚀 Commencer" }
    ]
  },
  es: {
    arcadeNav: "🎮 Juegos Arcade",
    shopSub: "¡Gana gemas en los Exámenes (+25 💎) y la Terminal (+50 💎) y desbloquea premios VIP!",
    shopCards: [
      { h: "👑 Avatar Cyber King", p: "Desbloquea el avatar real para tu perfil y el chat en vivo.", b: "Comprar (100 💎)" },
      { h: "👽 Avatar Alien Hacker", p: "Desbloquea el avatar alienígena para maestros de redes.", b: "Comprar (150 💎)" },
      { h: "🔴 Tema Red Team", p: "Cambia los colores del sistema al rojo ofensivo Red Team.", b: "Activar (120 💎)" },
      { h: "🟣 Tema Neón Púrpura", p: "Transforma la interfaz con brillo neón púrpura.", b: "Activar (120 💎)" }
    ],
    arcadeCards: [
      { h: "🔐 1. Descifrador de PIN", p: "Adivina el código secreto de 4 dígitos. 🟩 = lugar exacto, 🟨 = lugar incorrecto.", b1: "Probar", b2: "🔄 Nuevo" },
      { h: "🎡 2. Ruleta Cibernética", p: "¡Gira la ruleta y gana gemas gratis al instante!", b1: "🎡 Girar Ruleta" },
      { h: "👾 3. Cazador de Virus (12s)", p: "¡Haz clic en el virus 🦠 rápido (+5 💎 por cada uno)!", b1: "🚀 Iniciar Caza" }
    ]
  },
  ru: {
    arcadeNav: "🎮 Игры Хакера",
    shopSub: "Зарабатывайте кристаллы в тестах (+25 💎) и терминале (+50 💎) и открывайте VIP-награды!",
    shopCards: [
      { h: "👑 Аватар Cyber King", p: "Откройте редкий королевский аватар для профиля и чата.", b: "Купить за 100 💎" },
      { h: "👽 Аватар Alien Hacker", p: "Откройте таинственный аватар мастера криптографии.", b: "Купить за 150 💎" },
      { h: "🔴 Тема Red Team", p: "Переключите интерфейс в красный стиль атакующей команды.", b: "Включить за 120 💎" },
      { h: "🟣 Неоновая Тема", p: "Преобразите интерфейс в яркий фиолетовый неон.", b: "Включить за 120 💎" }
    ],
    arcadeCards: [
      { h: "🔐 1. Взлом PIN-кода", p: "Угадайте 4-значный код. 🟩 = точное место, 🟨 = не то место.", b1: "Проверить", b2: "🔄 Сброс" },
      { h: "🎡 2. Кибер-Колесо Удачи", p: "Крутите колесо и выигрывайте бесплатные кристаллы!", b1: "🎡 Крутить колесо" },
      { h: "👾 3. Охотник на вирусы (12с)", p: "Нажимайте на вирус 🦠 как можно быстрее (+5 💎)!", b1: "🚀 Начать охоту" }
    ]
  },
  zh: {
    arcadeNav: "🎮 黑客街机",
    shopSub: "通过测验 (+25 💎) 和终端实战 (+50 💎) 赢取宝石，解锁专属 VIP 特权！",
    shopCards: [
      { h: "👑 传奇国王头像 (Cyber King)", p: "解锁稀有皇室头像，显示在顶部栏和聊天室中。", b: "100 💎 购买" },
      { h: "👽 外星黑客头像 (Alien Hacker)", p: "专为密码学与深层网络大师打造的神秘头像。", b: "150 💎 购买" },
      { h: "🔴 红队攻击主题 (Red Team)", p: "将整个系统界面切换为红队攻防专属深红色。", b: "120 💎 激活" },
      { h: "🟣 赛博霓虹紫主题 (Neon)", p: "将界面转换为炫酷发光的赛博朋克霓虹紫色。", b: "120 💎 激活" }
    ],
    arcadeCards: [
      { h: "🔐 1. PIN 码破解器", p: "猜出4位不重复密码。🟩 = 位置正确，🟨 = 数字正确但位置错误。", b1: "验证密码", b2: "🔄 重置" },
      { h: "🎡 2. 赛博幸运转盘", p: "转动幸运转盘，立即赢取免费宝石奖励！", b1: "🎡 立即旋转" },
      { h: "👾 3. 极速病毒猎手 (12秒)", p: "在倒计时结束前快速点击病毒 🦠（每个 +5 💎）！", b1: "🚀 开始狩猎" }
    ]
  }
};

// 1. ترجمة كل بطاقات المتجر والألعاب + تصحيح زر الألعاب في الشريط العلوي
const superLangFix = changeLanguage;
changeLanguage = function(lang) {
  superLangFix(lang);
  const cData = COMPLETE_CARDS_I18N[lang] || COMPLETE_CARDS_I18N.en;

  const arcBtn = document.getElementById('btnArcadeMode');
  if (arcBtn) arcBtn.textContent = cData.arcadeNav;

  const shopSub = document.querySelector('#shopSection p');
  if (shopSub) shopSub.textContent = cData.shopSub;

  const sCards = document.querySelectorAll('#shopSection .info-card');
  sCards.forEach((card, i) => {
    if (cData.shopCards[i]) {
      card.querySelector('h3').textContent = cData.shopCards[i].h;
      card.querySelector('p').textContent = cData.shopCards[i].p;
      card.querySelector('button').textContent = cData.shopCards[i].b;
    }
  });

  const aCards = document.querySelectorAll('#arcadeSection .info-card');
  aCards.forEach((card, i) => {
    if (cData.arcadeCards[i]) {
      card.querySelector('h3').textContent = cData.arcadeCards[i].h;
      card.querySelector('p').textContent = cData.arcadeCards[i].p;
      const btns = card.querySelectorAll('button');
      if (btns[0] && cData.arcadeCards[i].b1) btns[0].textContent = cData.arcadeCards[i].b1;
      if (btns[1] && cData.arcadeCards[i].b2) btns[1].textContent = cData.arcadeCards[i].b2;
    }
  });
};

// 2. إصلاح الدردشة بحيث تظهر الرسالة فوراً في الشاشة لحظة الإرسال (بدون انتظار السيرفر)
sendSquadMsg = function() {
  const inp = document.getElementById('squadChatInput');
  const feed = document.getElementById('squadChatFeed');
  if (!inp || !feed) return;
  const text = inp.value.trim();
  if (!text) return;
  inp.value = "";

  const name = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  const av = (typeof selectedAvatarEmoji !== 'undefined') ? selectedAvatarEmoji : '🐉';

  // طباعة الرسالة فوراً في شاشة الدردشة
  const div = document.createElement('div');
  div.style.cssText = "background:rgba(16,185,129,0.14);padding:8px 10px;border-radius:8px;border-right:3px solid #10b981;";
  div.innerHTML = `<strong style="color:#34d399;">${av} ${name}:</strong> <span style="color:#e2e8f0;">${text}</span>`;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;

  // رد البوت المساعد فوراً عند كتابة nmap أو ماب
  const lower = text.toLowerCase();
  if (lower.includes('nmap') || lower.includes('ماب')) {
    setTimeout(() => {
      const botDiv = document.createElement('div');
      botDiv.style.cssText = "background:rgba(168,85,247,0.16);padding:8px 10px;border-radius:8px;border-right:3px solid #a855f7;";
      botDiv.innerHTML = `<strong style="color:#c084fc;">🤖 Cipher Bot:</strong> <span style="color:#f3e8ff;">🛡️ Nmap: أداة فحص الشبكات واكتشاف المنافذ المفتوحة. جربيها في التيرمينال: <code>nmap -sV 10.10.10.5</code></span>`;
      feed.appendChild(botDiv);
      feed.scrollTop = feed.scrollHeight;
    }, 350);
  }
};

changeLanguage(currentLang);
 // ==========================================
// إصلاح عجلة الحظ لتدور وتوقف على رقم واحد نظيف فقط (مع بقاء المتجر كاملاً)
// ==========================================
spinCyberWheel = function() {
  const disp = document.getElementById('spinWheelDisplay');
  const btn = document.getElementById('spinBtn');
  if (!disp || !btn) return;
  btn.disabled = true;

  const prizes = Array.of(15, 25, 40, 60, 100, 150);
  let count = 0;
  const timer = setInterval(() => {
    const temp = prizes[Math.floor(Math.random() * prizes.length)];
    disp.textContent = `+${temp} 💎`;
    count++;
    if (count >= 12) {
      clearInterval(timer);
      const finalPrize = prizes[Math.floor(Math.random() * prizes.length)];
      disp.textContent = `+${finalPrize} 💎`;
      addGems(finalPrize);
      btn.disabled = false;
    }
  }, 70);
};
// ==========================================
// محرك المؤثرات الصوتية السيبرانية (Cyber Sound FX Engine - Web Audio API)
// ==========================================
let soundFxEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playCyberTone(freq, type = 'sine', duration = 0.08, vol = 0.08) {
  if (!soundFxEnabled) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function playSuccessSound() {
  playCyberTone(523.25, 'triangle', 0.1, 0.1);
  setTimeout(() => playCyberTone(659.25, 'triangle', 0.12, 0.1), 80);
  setTimeout(() => playCyberTone(783.99, 'triangle', 0.2, 0.12), 160);
}

function playErrorSound() {
  playCyberTone(180, 'sawtooth', 0.18, 0.09);
  setTimeout(() => playCyberTone(140, 'sawtooth', 0.22, 0.09), 110);
}

// إضافة زر تشغيل/كتم المؤثرات الصوتية في الشريط العلوي
(function addSoundToggleBtn() {
  const modeSwitch = document.querySelector('.mode-switch');
  if (!modeSwitch) return;
  const sBtn = document.createElement('button');
  sBtn.className = 'mode-btn';
  sBtn.style.padding = '8px 12px';
  sBtn.textContent = '🔊';
  sBtn.title = 'تفعيل / كتم المؤثرات الصوتية';
  sBtn.onclick = () => {
    soundFxEnabled = !soundFxEnabled;
    sBtn.textContent = soundFxEnabled ? '🔊' : '🔇';
    if (soundFxEnabled) playCyberTone(600, 'sine', 0.08, 0.08);
  };
  modeSwitch.appendChild(sBtn);
})();

// ربط صوت النقرة بكل الأزرار في الصفحة
document.addEventListener('click', (e) => {
  if (e.target.closest('button') || e.target.closest('a')) {
    playCyberTone(680, 'sine', 0.05, 0.05);
  }
});

// ربط صوت الكيبورد بالتيرمينال
document.getElementById('termInput')?.addEventListener('keydown', () => {
  playCyberTone(420 + Math.random() * 120, 'square', 0.03, 0.03);
});

// ربط رنة الفوز بربح الجواهر
const origAddGemsSound = addGems;
addGems = function(amount, reason = "") {
  origAddGemsSound(amount, reason);
  playSuccessSound();
};

// ربط صوت الخطأ بالإجابات الخاطئة
const origCheckAnsSound = checkAnswer;
checkAnswer = function(qIdx, oIdx) {
  const before = quizScore;
  origCheckAnsSound(qIdx, oIdx);
  if (quizScore === before) playErrorSound();
};
// ==========================================
// ميزة المدح والتشجيع الصوتي التلقائي بلغة المستخدم (Voice Praise Engine)
// ==========================================
const VOICE_PRAISE_DATA = {
  ar: {
    lang: "ar-SA",
    phrases: [
      "أحسنت! عمل رائع، استمر بهذا التفوق!",
      "ممتاز! خطوة ذكية جداً نحو الاحتراف!",
      "برافو! لقد اجتزت التحدي بنجاح باهر!",
      "رائع جداً! مهاراتك في تطور مستمر!"
    ],
    grad: "ألف مبروك التخرج! لقد أثبتّ جدارتك في الأمن السيبراني!"
  },
  en: {
    lang: "en-US",
    phrases: [
      "Awesome job! Keep up the great hacking spirit!",
      "Impressive work! You nailed that challenge!",
      "Brilliant! One step closer to becoming a cyber pro!",
      "Well done! Your Linux skills are leveling up fast!"
    ],
    grad: "Congratulations on graduating! You are now a certified Cyber Hero!"
  },
  fr: {
    lang: "fr-FR",
    phrases: [
      "Excellent travail ! Continuez comme ça !",
      "Bravo ! Défi relevé avec succès !",
      "Impressionnant ! Vos compétences progressent vite !",
      "Félicitations ! C'était parfaitement exécuté !"
    ],
    grad: "Félicitations pour votre diplôme de cybersécurité !"
  },
  es: {
    lang: "es-ES",
    phrases: [
      "¡Excelente trabajo! ¡Sigue así!",
      "¡Impresionante! ¡Superaste el desafío con éxito!",
      "¡Genial! ¡Tus habilidades están mejorando rápido!",
      "¡Muy bien hecho! ¡Eres un gran talento!"
    ],
    grad: "¡Felicidades por graduarte en la academia cibernética!"
  },
  ru: {
    lang: "ru-RU",
    phrases: [
      "Отличная работа! Так держать!",
      "Великолепно! Вы успешно справились с заданием!",
      "Браво! Ваши навыки растут с каждой минутой!",
      "Потрясающе! Вы настоящий профи!"
    ],
    grad: "Поздравляем с окончанием академии кибербезопасности!"
  },
  zh: {
    lang: "zh-CN",
    phrases: [
      "做得太棒了！继续保持这种势头！",
      "非常出色！你成功完成了这项挑战！",
      "太厉害了！你的黑客技能正在飞速提升！",
      "干得漂亮！完美执行了命令！"
    ],
    grad: "恭喜你顺利毕业！你已经成为一名优秀的网络安全专家！"
  }
};

function speakPraise(isGraduation = false) {
  if (!soundFxEnabled || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const pack = VOICE_PRAISE_DATA[currentLang] || VOICE_PRAISE_DATA.en;
    const msg = isGraduation
      ? pack.grad
      : pack.phrases[Math.floor(Math.random() * pack.phrases.length)];

    const utter = new SpeechSynthesisUtterance(msg);
    utter.lang = pack.lang;
    utter.rate = 1.0;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
  } catch (e) {}
}

// ربط المدح الصوتي بإتمام كل تحدٍ في التيرمينال
const origCompletePraise = completeChallenge;
completeChallenge = function(id) {
  const wasNew = !completedMissions.has(id);
  origCompletePraise(id);
  if (wasNew) {
    setTimeout(() => speakPraise(completedMissions.size === 15), 350);
  }
};
// ==========================================
// ضبط صوت المدح للنهاية فقط (15/15) + كتم فوري عند الضغط على 🔇
// ==========================================
completeChallenge = function(id) {
  if (!completedMissions.has(id)) {
    completedMissions.add(id);
    addGems(50, `اجتياز التحدي #${id}`);
  }
  renderMissions();

  // ينطق صوت المدح والشكر فقط عند إنهاء جميع المهام الـ 15 في النهاية!
  if (completedMissions.size === 15) {
    setTimeout(() => {
      speakPraise(true);
      showGraduationCertificate();
    }, 500);
  }
};

// ربط زر كتم الصوت الفوري لإيقاف أي كلام أو مؤثرات فوراً
document.querySelectorAll('.mode-btn').forEach(btn => {
  if (btn.textContent.includes('🔊') || btn.textContent.includes('🔇')) {
    btn.onclick = () => {
      soundFxEnabled = !soundFxEnabled;
      btn.textContent = soundFxEnabled ? '🔊' : '🔇';
      if (!soundFxEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      } else {
        playCyberTone(600, 'sine', 0.08, 0.08);
      }
    };
  }
});
// ==========================================
// تبديل صوت الكلافي إلى نقرة ميكانيكية ناعمة ومريحة للأذن
// ==========================================
const oldTermInput = document.getElementById('termInput');
if (oldTermInput) {
  const newTermInput = oldTermInput.cloneNode(true);
  oldTermInput.parentNode.replaceChild(newTermInput, oldTermInput);

  newTermInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') executeKaliCommand();
  });

  newTermInput.addEventListener('keydown', () => {
    if (!soundFxEnabled) return;
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine'; // موجة ناعمة جداً غير مزعجة
      osc.frequency.setValueAtTime(160 + Math.random() * 30, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(55, audioCtx.currentTime + 0.025);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.025);
    } catch (e) {}
  });
}
// ==========================================
// لوحة ما بعد التخرج الفخمة (Post-Graduation Cyber Hub - الأفكار الـ 4 مدمجة)
// ==========================================
function renderPostGraduationHub() {
  if (document.getElementById('postGradHub')) return;

  const hub = document.createElement('section');
  hub.id = 'postGradHub';
  hub.style.cssText = "max-width: 1150px; margin: 24px auto 40px; padding: 24px; background: linear-gradient(145deg, rgba(11,17,33,0.95), rgba(24,11,38,0.95)); border: 2px solid #a855f7; border-radius: 20px; box-shadow: 0 15px 50px rgba(168,85,247,0.22);";

  hub.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid rgba(168,85,247,0.3); padding-bottom:14px; margin-bottom:20px;">
      <h2 style="color:#e879f9; font-size:1.35rem;">🎖️ نادي خريجي النخبة (Post-Graduation Elite Hub)</h2>
      <span class="ver-tag" style="border-color:#e879f9; color:#f5d0fe;">ALL 4 ELITE MODES UNLOCKED</span>
    </div>

    <div class="cards-grid">
      <!-- 1. تحدي الزعيم العشوائي -->
      <div class="info-card" style="border-color:#f43f5e;">
        <h3>♾️ 1. تحدي الزعيم العشوائي (+100 💎)</h3>
        <p id="bossQuestText">اضغطي لتوليد مهمة اختراق أخلاقي عشوائية سريعة ومضاعفة جواهرك!</p>
        <button class="launch-btn" style="margin-top:10px; font-size:0.86rem; background:linear-gradient(90deg,#e11d48,#9333ea);" onclick="startRandomBossQuest()">⚡ توليد تحدي عشوائي الآن</button>
      </div>

      <!-- 2. وضع المحترفين بدون نسخ (Hardcore Mode) -->
      <div class="info-card" style="border-color:#f59e0b;">
        <h3>🔥 2. وضع المحترفين (Hardcore Mode)</h3>
        <p>أعيدي التحديات الـ 15 <b>بدون أزرار النسخ</b> لاختبار حفظك الحقيقي لأوامر لينكس!</p>
        <button class="launch-btn" style="margin-top:10px; font-size:0.86rem; background:linear-gradient(90deg,#d97706,#b45309);" onclick="activateHardcoreMode()">💀 تفعيل وضع المحترفين</button>
      </div>

      <!-- 3. خارطة العالم الحقيقي -->
      <div class="info-card" style="border-color:#38bdf8;">
        <h3>🚀 3. الخطوة التالية في العالم الحقيقي</h3>
        <p>طبّقي مهاراتك على أشهر منصات التدريب القانونية العالمية:</p>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
          <a href="https://tryhackme.com" target="_blank" class="listen-btn" style="text-decoration:none;">TryHackMe ↗</a>
          <a href="https://overthewire.org" target="_blank" class="listen-btn" style="text-decoration:none;">OverTheWire ↗</a>
          <a href="https://hackthebox.com" target="_blank" class="listen-btn" style="text-decoration:none;">HackTheBox ↗</a>
        </div>
      </div>

      <!-- 4. جدار الخريجين وتوقيع الأبطال -->
      <div class="info-card" style="border-color:#10b981;">
        <h3>✍️ 4. جدار الخريجين (Wall of Fame)</h3>
        <div id="wallOfFameList" style="max-height:95px; overflow-y:auto; font-size:0.8rem; color:#cbd5e1; margin-bottom:8px; display:flex; flex-direction:column; gap:4px;">
          <div>👑 <b>Hanane (Founder):</b> فخورة بكل من وصل إلى هنا! ✨</div>
          <div>🐉 <b>Alex_Root:</b> أفضل محاكي لتعلم أوامر لينكس!</div>
        </div>
        <div style="display:flex; gap:6px;">
          <input type="text" id="wallSignInput" placeholder="اكتبي ذكرى أو نصيحة..." style="flex:1; background:#03060c; border:1px solid #10b981; color:#fff; padding:5px 8px; border-radius:6px; font-family:'Cairo',sans-serif; font-size:0.8rem;">
          <button class="practice-jump-btn" style="padding:5px 10px; font-size:0.8rem;" onclick="signWallOfFame()">توقيع</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(hub);
  hub.scrollIntoView({ behavior: 'smooth' });
}

function startRandomBossQuest() {
  const quests = [
    { q: "🔥 مهمة سريعة: افحصي السيرفر 10.10.10.5 بأداة Nmap!", cmd: "nmap -sv 10.10.10.5" },
    { q: "🔥 مهمة سريعة: فكّي تشفير الملف السري secret.enc!", cmd: "base64 -d secret.enc" },
    { q: "🔥 مهمة سريعة: افحصي ثغرة SQLi في موقع target.com!", cmd: "sqlmap target.com" }
  ];
  const pick = quests[Math.floor(Math.random() * quests.length)];
  document.getElementById('bossQuestText').innerHTML = `<strong style="color:#fbbf24;">${pick.q}</strong><br><small>انتقلي للتيرمينال ونفّذيها لربح +100 💎!</small>`;
  switchMode('lab');
  printTerm(`[BOSS CHALLENGE] ${pick.q}`, "term-ok");
  addGems(100, "مكافأة قبول تحدي الزعيم!");
}

function activateHardcoreMode() {
  completedMissions.clear();
  switchMode('lab');
  document.querySelectorAll('.copy-cmd-btn').forEach(b => b.style.display = 'none');
  printTerm("💀 [HARDCORE MODE ACTIVATED] تم إخفاء أزرار النسخ! اعتمدي على ذاكرتك الآن!", "term-err");
}

function signWallOfFame() {
  const inp = document.getElementById('wallSignInput');
  const note = inp.value.trim();
  if (!note) return;
  inp.value = "";
  const me = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  const av = (typeof selectedAvatarEmoji !== 'undefined') ? selectedAvatarEmoji : '🐉';
  const list = document.getElementById('wallOfFameList');
  const item = document.createElement('div');
  item.innerHTML = `${av} <b style="color:#34d399;">${me}:</b> ${note}`;
  list.prepend(item);
  playSuccessSound();
}

// إظهار نادي خريجي النخبة تلقائياً عند إغلاق شهادة التخرج (أو عند التخرج)
const origShowCertHub = showGraduationCertificate;
showGraduationCertificate = function() {
  origShowCertHub();
  renderPostGraduationHub();
};
// ==========================================
// تحسين أمر help ليطبع قائمة تعليمية منظمة مع شرح وظيفة كل أمر
// ==========================================
const origExecHelp = executeKaliCommand;
executeKaliCommand = function() {
  const input = document.getElementById('termInput');
  if (input && input.value.trim().toLowerCase() === 'help') {
    printTerm(`root@kali-os:${currentDir}# help`, "term-out");
    input.value = "";
    printTerm(`📘 دليل أوامر التيرمينال (Command Reference Guide):
----------------------------------------------------------------------
  1. whoami                   ➔ معرفة اسم المستخدم وصلاحياتك الحالية
  2. ls -la                   ➔ عرض جميع الملفات (بما فيها الملفات المخفية)
  3. cat targets.txt          ➔ قراءة محتوى ملف الأهداف لمعرفة الـ IP
  4. ping 10.10.10.5          ➔ فحص الاتصال بالسيرفر والتأكد أنه شغال
  5. nmap -sV 10.10.10.5      ➔ فحص المنافذ المفتوحة وإصدار الخدمات
  6. gobuster 10.10.10.5      ➔ البحث عن الصفحات والمجلدات المخفية
  7. hydra 10.10.10.5         ➔ اختبار قوة كلمة مرور خدمة SSH
  8. cat .root_flag           ➔ قراءة ملف العلم السري المخفي
  9. grep failed auth.log     ➔ البحث عن محاولات الدخول الفاشلة في السجل
 10. netstat -tulnp           ➔ عرض المنافذ والاتصالات النشطة حالياً
 11. base64 -d secret.enc     ➔ فك تشفير الرسالة السرية
 12. chmod +x exploit.sh      ➔ منح صلاحية التشغيل للملف البرمجي
 13. ./exploit.sh             ➔ تشغيل الأداة البرمجية بعد منحها الصلاحية
 14. sqlmap target.com        ➔ فحص ثغرات حقن قواعد البيانات SQLi
 15. graduate                 ➔ إنهاء التدريب واستخراج شهادة التخرج
----------------------------------------------------------------------`, "term-ok");
    return;
  }
  origExecHelp();
};
// ==========================================
// ترجمة قائمة help في التيرمينال بجميع اللغات الست (AR, EN, FR, ES, RU, ZH)
// ==========================================
const HELP_DESCRIPTIONS_I18N = {
  ar: [
    "معرفة اسم المستخدم وصلاحياتك", "عرض جميع الملفات (بما فيها المخفية)", "قراءة ملف الأهداف لمعرفة الـ IP",
    "فحص الاتصال بالسيرفر", "فحص المنافذ المفتوحة وإصدار الخدمات", "البحث عن المجلدات المخفية",
    "اختبار قوة كلمة مرور SSH", "قراءة ملف العلم السري المخفي", "البحث عن محاولات الدخول الفاشلة",
    "عرض المنافذ والاتصالات النشطة", "فك تشفير الرسالة السرية", "منح صلاحية التشغيل للملف",
    "تشغيل الأداة البرمجية", "فحص ثغرات حقن قواعد البيانات SQLi", "إنهاء التدريب واستخراج الشهادة"
  ],
  en: [
    "Show current user identity", "List all files including hidden ones", "Read targets file to find target IP",
    "Test network connectivity to server", "Scan open ports and service versions", "Discover hidden web directories",
    "Brute-force SSH password strength", "Read the hidden secret root flag", "Search failed login attempts in logs",
    "Display active network ports", "Decode the encrypted secret message", "Grant execute permission to script",
    "Execute the exploit script", "Scan for SQL Injection vulnerabilities", "Finish lab & generate certificate"
  ],
  fr: [
    "Afficher l'utilisateur actuel", "Lister tous les fichiers (y compris cachés)", "Lire le fichier cible IP",
    "Tester la connexion au serveur", "Scanner les ports ouverts (Nmap)", "Trouver les dossiers cachés",
    "Tester le mot de passe SSH", "Lire le drapeau secret root", "Chercher les échecs de connexion",
    "Afficher les ports actifs", "Décoder le message secret", "Rendre le script exécutable",
    "Lancer le script d'exploitation", "Tester les failles SQLi", "Obtenir le certificat de fin"
  ],
  es: [
    "Mostrar identidad del usuario", "Listar archivos incluidos ocultos", "Leer archivo de objetivos IP",
    "Probar conexión al servidor", "Escanear puertos abiertos (Nmap)", "Buscar directorios ocultos",
    "Probar fuerza de contraseña SSH", "Leer la bandera secreta root", "Buscar intentos fallidos en logs",
    "Mostrar puertos activos", "Decodificar mensaje secreto", "Dar permiso de ejecución",
    "Ejecutar script de prueba", "Detectar vulnerabilidades SQLi", "Graduarse y obtener certificado"
  ],
  ru: [
    "Показать текущего пользователя", "Показать все файлы (включая скрытые)", "Прочитать IP цели в targets.txt",
    "Проверить связь с сервером", "Сканировать открытые порты", "Найти скрытые директории сайта",
    "Проверить пароль SSH (Hydra)", "Прочитать секретный флаг root", "Найти неудачные входы в логах",
    "Показать активные порты", "Расшифровать секретный файл", "Дать права на запуск скрипта",
    "Запустить эксплойт-скрипт", "Проверить сайт на SQL-инъекции", "Завершить курс и получить сертификат"
  ],
  zh: [
    "查看当前用户身份与权限", "列出所有文件（包括隐藏文件）", "读取目标文件获取服务器 IP",
    "测试与目标服务器的网络连通性", "扫描开放端口与运行服务版本", "探测网站隐藏目录与后台",
    "测试 SSH 远程登录密码强度", "读取隐藏的 Root 机密 Flag", "在日志中搜索失败的登录尝试",
    "查看当前活动的网络端口", "解码加密的机密文件", "赋予脚本可执行权限 (+x)",
    "运行漏洞测试脚本", "检测目标网站的 SQL 注入漏洞", "完成所有实战并生成结业证书"
  ]
};

const prevExecMultiHelp = executeKaliCommand;
executeKaliCommand = function() {
  const input = document.getElementById('termInput');
  if (input && input.value.trim().toLowerCase() === 'help') {
    printTerm(`root@kali-os:${currentDir}# help`, "term-out");
    input.value = "";
    const descs = HELP_DESCRIPTIONS_I18N[currentLang] || HELP_DESCRIPTIONS_I18N.en;
    const lines = LAB_MISSIONS.map((m, i) => `  ${String(i + 1).padStart(2, ' ')}. ${m.cmd.padEnd(24, ' ')} ➔ ${descs[i]}`).join('\n');
    printTerm(`📘 Command Reference Guide (${currentLang.toUpperCase()}):\n----------------------------------------------------------------------\n${lines}\n----------------------------------------------------------------------`, "term-ok");
    return;
  }
  prevExecMultiHelp();
};
// ==========================================
// ترجمة شهادة التخرج ورسالة الشكر ونادي الخريجين بجميع اللغات الست (v11.0)
// ==========================================
const CERT_FULL_I18N = {
  ar: {
    badge: "🏆 شهادة رسمية في الأمن السيبراني ولينكس 🏆",
    title: "شهادة اجتياز أكاديمية KALI-OS",
    body: "تُمنح هذه الشهادة المعتمدة إلى المتدرب/ة المتميز/ة:",
    print: "🖨️ طباعة / حفظ الشهادة (PDF)",
    close: "✖ إغلاق",
    thanks: "💌 شكراً لشغفك بالتعلم! نتمنى لك مستقبلاً مشرقاً في عالم الأمن السيبراني. — مؤسِّسة الأكاديمية: حنان ✨"
  },
  en: {
    badge: "🏆 OFFICIAL CYBERSECURITY & LINUX CERTIFICATE 🏆",
    title: "KALI-OS Academy Graduation Certificate",
    body: "This official certificate is proudly awarded to:",
    print: "🖨️ Print / Save Certificate (PDF)",
    close: "✖ Close",
    thanks: "💌 Thank you for your passion for learning! Wishing you a brilliant future in Cybersecurity. — Founder: Hanane ✨"
  },
  fr: {
    badge: "🏆 CERTIFICAT OFFICIEL DE CYBERSÉCURITÉ 🏆",
    title: "Certificat de Réussite KALI-OS Academy",
    body: "Ce certificat officiel est décerné avec distinction à :",
    print: "🖨️ Imprimer / Enregistrer (PDF)",
    close: "✖ Fermer",
    thanks: "💌 Merci pour votre passion d'apprendre ! Tous nos vœux de réussite en cybersécurité. — Fondatrice : Hanane ✨"
  },
  es: {
    badge: "🏆 CERTIFICADO OFICIAL DE CIBERSEGURIDAD 🏆",
    title: "Certificado de Graduación KALI-OS Academy",
    body: "Se otorga este certificado oficial con honores a:",
    print: "🖨️ Imprimir / Guardar (PDF)",
    close: "✖ Cerrar",
    thanks: "💌 ¡Gracias por tu pasión por aprender! Te deseamos un futuro brillante en ciberseguridad. — Fundadora: Hanane ✨"
  },
  ru: {
    badge: "🏆 ОФИЦИАЛЬНЫЙ СЕРТИФИКАТ ПО КИБЕРБЕЗОПАСНОСТИ 🏆",
    title: "Сертификат об окончании KALI-OS Academy",
    body: "Настоящий официальный сертификат с гордостью вручается:",
    print: "🖨️ Печать / Сохранить (PDF)",
    close: "✖ Закрыть",
    thanks: "💌 Спасибо за вашу страсть к знаниям! Желаем блестящего будущего в кибербезопасности. — Основатель: Hanane ✨"
  },
  zh: {
    badge: "🏆 网络安全与 Linux 官方结业证书 🏆",
    title: "KALI-OS 学院官方结业证书",
    body: "特此向表现卓越的学员颁发此官方认证证书：",
    print: "🖨️ 打印 / 保存证书 (PDF)",
    close: "✖ 关闭",
    thanks: "💌 感谢您的学习热情！祝您在网络安全领域拥有光明的未来。—— 创始人：Hanane ✨"
  }
};

showGraduationCertificate = function() {
  const c = CERT_FULL_I18N[currentLang] || CERT_FULL_I18N.en;
  const name = document.getElementById('agentNameInput')?.value.trim() || "Cyber Hero";
  const av = (typeof selectedAvatarEmoji !== 'undefined') ? selectedAvatarEmoji : '🐉';

  document.getElementById('certTopBadge').textContent = c.badge;
  document.getElementById('certAvatar').textContent = av;
  document.getElementById('certMainTitle').textContent = c.title;
  document.getElementById('certBodyText').textContent = c.body;
  document.getElementById('certAgentName').textContent = name;
  document.getElementById('certDetailsBox').textContent = `MISSIONS: ${completedMissions.size} / 15 • GEMS: ${cyberGems} 💎`;

  const certCard = document.querySelector('#certOverlay .cert-frame');
  if (certCard) {
    const printBtn = certCard.querySelector('.launch-btn');
    const closeBtn = certCard.querySelector('.mode-btn');
    if (printBtn) printBtn.textContent = c.print;
    if (closeBtn) closeBtn.textContent = c.close;

    let tBox = document.getElementById('finalFounderThanks');
    if (!tBox) {
      tBox = document.createElement('div');
      tBox.id = 'finalFounderThanks';
      tBox.style.cssText = "margin-top:12px;padding:10px;background:rgba(168,85,247,0.15);border:1px solid #c084fc;border-radius:10px;font-size:0.85rem;color:#f3e8ff;";
      certCard.appendChild(tBox);
    }
    tBox.textContent = c.thanks;
  }

  document.getElementById('certOverlay').style.display = 'flex';
  renderPostGraduationHub();
};
// ==========================================
// ترجمة نادي خريجي النخبة (Post-Graduation Hub) بجميع اللغات الست (v12.0 FINAL)
// ==========================================
const HUB_FULL_I18N = {
  ar: {
    title: "🎖️ نادي خريجي النخبة (Post-Graduation Elite Hub)",
    c1h: "♾️ 1. تحدي الزعيم العشوائي (+100 💎)", c1p: "اضغطي لتوليد مهمة اختراق أخلاقي عشوائية ومضاعفة جواهرك!", c1b: "⚡ توليد تحدي عشوائي الآن",
    c2h: "🔥 2. وضع المحترفين (Hardcore Mode)", c2p: "أعيدي التحديات الـ 15 بدون أزرار النسخ لاختبار حفظك الحقيقي للأوامر!", c2b: "💀 تفعيل وضع المحترفين",
    c3h: "🚀 3. الخطوة التالية في العالم الحقيقي", c3p: "طبّقي مهاراتك على أشهر منصات التدريب القانونية العالمية:",
    c4h: "✍️ 4. جدار الخريجين (Wall of Fame)", ph: "اكتبي ذكرى أو نصيحة...", sign: "توقيع"
  },
  en: {
    title: "🎖️ Post-Graduation Elite Hub",
    c1h: "♾️ 1. Random Boss Quest (+100 💎)", c1p: "Generate a random ethical hacking mission and multiply your gems!", c1b: "⚡ Generate Random Quest",
    c2h: "🔥 2. Hardcore Mode (No Copy)", c2p: "Replay all 15 challenges without Copy buttons to test your memory!", c2b: "💀 Activate Hardcore Mode",
    c3h: "🚀 3. Next Steps in the Real World", c3p: "Apply your skills on top legal cybersecurity platforms:",
    c4h: "✍️ 4. Graduates Wall of Fame", ph: "Write a memory or tip...", sign: "Sign"
  },
  fr: {
    title: "🎖️ Club des Diplômés d'Élite (Elite Hub)",
    c1h: "♾️ 1. Défi Boss Aléatoire (+100 💎)", c1p: "Générez une mission de hacking éthique aléatoire et gagnez des gemmes !", c1b: "⚡ Générer un Défi",
    c2h: "🔥 2. Mode Hardcore (Sans Copier)", c2p: "Refaites les 15 défis sans boutons Copier pour tester votre mémoire !", c2b: "💀 Activer Mode Hardcore",
    c3h: "🚀 3. Étapes Suivantes (Monde Réel)", c3p: "Pratiquez sur les meilleures plateformes légales de cybersécurité :",
    c4h: "✍️ 4. Mur des Diplômés (Wall of Fame)", ph: "Écrivez un souvenir...", sign: "Signer"
  },
  es: {
    title: "🎖️ Club de Graduados de Élite (Elite Hub)",
    c1h: "♾️ 1. Reto Jefe Aleatorio (+100 💎)", c1p: "¡Genera una misión aleatoria de hacking ético y multiplica tus gemas!", c1b: "⚡ Generar Reto Ahora",
    c2h: "🔥 2. Modo Hardcore (Sin Copiar)", c2p: "¡Repite los 15 retos sin botones de Copiar para probar tu memoria!", c2b: "💀 Activar Modo Hardcore",
    c3h: "🚀 3. Siguientes Pasos Reales", c3p: "Aplica tus habilidades en plataformas legales de ciberseguridad:",
    c4h: "✍️ 4. Muro de la Fama (Graduados)", ph: "Escribe un consejo...", sign: "Firmar"
  },
  ru: {
    title: "🎖️ Элитный Клуб Выпускников (Elite Hub)",
    c1h: "♾️ 1. Случайный Босс-Квест (+100 💎)", c1p: "Создайте случайную миссию по этичному хакингу и умножьте кристаллы!", c1b: "⚡ Начать случайный квест",
    c2h: "🔥 2. Хардкор Режим (Без копирования)", c2p: "Пройдите все 15 заданий без кнопок копирования для проверки памяти!", c2b: "💀 Включить Хардкор",
    c3h: "🚀 3. Следующие шаги в реальности", c3p: "Примените знания на лучших легальных платформах:",
    c4h: "✍️ 4. Стена Славы Выпускников", ph: "Оставьте отзыв или совет...", sign: "Подписать"
  },
  zh: {
    title: "🎖️ 精英毕业生俱乐部 (Elite Hub)",
    c1h: "♾️ 1. 随机 Boss 挑战 (+100 💎)", c1p: "生成随机道德黑客实战任务，赢取双倍宝石奖励！", c1b: "⚡ 立即生成随机挑战",
    c2h: "🔥 2. 硬核模式 (无复制按钮)", c2p: "隐藏所有复制按钮，重新挑战全部 15 个任务以检验真实记忆！", c2b: "💀 激活硬核模式",
    c3h: "🚀 3. 迈向真实网络安全世界", c3p: "在全球顶级合法网络安全实战平台上继续进阶：",
    c4h: "✍️ 4. 毕业生荣誉墙 (Wall of Fame)", ph: "写下你的感言或建议...", sign: "签名留念"
  }
};

renderPostGraduationHub = function() {
  const old = document.getElementById('postGradHub');
  if (old) old.remove();

  const h = HUB_FULL_I18N[currentLang] || HUB_FULL_I18N.en;
  const hub = document.createElement('section');
  hub.id = 'postGradHub';
  hub.style.cssText = "max-width: 1150px; margin: 24px auto 40px; padding: 24px; background: linear-gradient(145deg, rgba(11,17,33,0.95), rgba(24,11,38,0.95)); border: 2px solid #a855f7; border-radius: 20px; box-shadow: 0 15px 50px rgba(168,85,247,0.22);";

  hub.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid rgba(168,85,247,0.3); padding-bottom:14px; margin-bottom:20px;">
      <h2 style="color:#e879f9; font-size:1.35rem;">${h.title}</h2>
      <span class="ver-tag" style="border-color:#e879f9; color:#f5d0fe;">ALL 4 ELITE MODES UNLOCKED</span>
    </div>

    <div class="cards-grid">
      <div class="info-card" style="border-color:#f43f5e;">
        <h3>${h.c1h}</h3>
        <p id="bossQuestText">${h.c1p}</p>
        <button class="launch-btn" style="margin-top:10px; font-size:0.86rem; background:linear-gradient(90deg,#e11d48,#9333ea);" onclick="startRandomBossQuest()">${h.c1b}</button>
      </div>

      <div class="info-card" style="border-color:#f59e0b;">
        <h3>${h.c2h}</h3>
        <p>${h.c2p}</p>
        <button class="launch-btn" style="margin-top:10px; font-size:0.86rem; background:linear-gradient(90deg,#d97706,#b45309);" onclick="activateHardcoreMode()">${h.c2b}</button>
      </div>

      <div class="info-card" style="border-color:#38bdf8;">
        <h3>${h.c3h}</h3>
        <p>${h.c3p}</p>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;">
          <a href="https://tryhackme.com" target="_blank" class="listen-btn" style="text-decoration:none;">TryHackMe ↗</a>
          <a href="https://overthewire.org" target="_blank" class="listen-btn" style="text-decoration:none;">OverTheWire ↗</a>
          <a href="https://hackthebox.com" target="_blank" class="listen-btn" style="text-decoration:none;">HackTheBox ↗</a>
        </div>
      </div>

      <div class="info-card" style="border-color:#10b981;">
        <h3>${h.c4h}</h3>
        <div id="wallOfFameList" style="max-height:95px; overflow-y:auto; font-size:0.8rem; color:#cbd5e1; margin-bottom:8px; display:flex; flex-direction:column; gap:4px;">
          <div>👑 <b>Hanane (Founder):</b> Proud of every graduate! ✨</div>
          <div>🐉 <b>Alex_Root:</b> Best Linux & Cyber simulator!</div>
        </div>
        <div style="display:flex; gap:6px;">
          <input type="text" id="wallSignInput" placeholder="${h.ph}" style="flex:1; background:#03060c; border:1px solid #10b981; color:#fff; padding:5px 8px; border-radius:6px; font-family:'Cairo',sans-serif; font-size:0.8rem;">
          <button class="practice-jump-btn" style="padding:5px 10px; font-size:0.8rem;" onclick="signWallOfFame()">${h.sign}</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(hub);
  hub.scrollIntoView({ behavior: 'smooth' });
};
// ==========================================
// إصلاح اتجاه الصفحة (LTR/RTL) وترجمة مهام الزعيم العشوائي عند تبديل اللغة
// ==========================================
const BOSS_QUESTS_I18N = {
  ar: [
    "🔥 مهمة سريعة: افحصي السيرفر 10.10.10.5 بأداة Nmap!",
    "🔥 مهمة سريعة: فكّي تشفير الملف السري secret.enc!",
    "🔥 مهمة سريعة: افحصي ثغرة SQLi في موقع target.com!"
  ],
  en: [
    "🔥 Quick Boss Mission: Scan server 10.10.10.5 with Nmap!",
    "🔥 Quick Boss Mission: Decode the secret file secret.enc!",
    "🔥 Quick Boss Mission: Scan SQLi flaw on target.com!"
  ],
  fr: [
    "🔥 Mission Boss : Scannez le serveur 10.10.10.5 avec Nmap !",
    "🔥 Mission Boss : Décodez le fichier secret secret.enc !",
    "🔥 Mission Boss : Testez la faille SQLi sur target.com !"
  ],
  es: [
    "🔥 Misión Jefe: ¡Escanea el servidor 10.10.10.5 con Nmap!",
    "🔥 Misión Jefe: ¡Decodifica el archivo secreto secret.enc!",
    "🔥 Misión Jefe: ¡Analiza la falla SQLi en target.com!"
  ],
  ru: [
    "🔥 Босс-задание: Просканируйте сервер 10.10.10.5 через Nmap!",
    "🔥 Босс-задание: Расшифруйте секретный файл secret.enc!",
    "🔥 Босс-задание: Проверьте сайт target.com на SQL-инъекцию!"
  ],
  zh: [
    "🔥 Boss 极速任务：使用 Nmap 扫描服务器 10.10.10.5！",
    "🔥 Boss 极速任务：解码机密文件 secret.enc！",
    "🔥 Boss 极速任务：检测 target.com 的 SQL 注入漏洞！"
  ]
};

startRandomBossQuest = function() {
  const list = BOSS_QUESTS_I18N[currentLang] || BOSS_QUESTS_I18N.en;
  const pick = list[Math.floor(Math.random() * list.length)];
  const qEl = document.getElementById('bossQuestText');
  if (qEl) qEl.innerHTML = `<strong style="color:#fbbf24;">${pick}</strong>`;
  switchMode('lab');
  printTerm(`[BOSS CHALLENGE] ${pick}`, "term-ok");
  addGems(100, "Boss Quest Bonus!");
};

const finalLangSync = changeLanguage;
changeLanguage = function(lang) {
  finalLangSync(lang);
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  if (document.getElementById('postGradHub')) {
    renderPostGraduationHub();
  }
};
document.querySelectorAll('a[href*="vdo.ninja"]').forEach(a => { a.href = "https://vdo.ninja/" + "?room=KaliOSGlobalSquad2026&vd=0&audiobitrate=64"; });
// ==========================================
// إضافة صندوق إرشاد وتوضيح طريقة التحدث أثناء حل التحديات بـ 6 لغات
// ==========================================
const VOICE_HOWTO_I18N = {
  ar: "💡 <b>كيف تتحدث وتحل التحديات في نفس الوقت؟</b><br>1️⃣ اضغط على <b>🎙️ فتح المايك والانضمام للصوت</b> ليُفتح تبويب الصوت.<br>2️⃣ اضغط على <b>سماح (Allow)</b> للمايكروفون ثم انضم للغرفة.<br>3️⃣ ارجع لتبويب <b>KALI-OS</b> وافتح <b>💻 التيرمينال</b> — سيبقى المايك شغالاً في الخلفية لتتناقش مع فريقك أثناء الحل!",
  en: "💡 <b>How to Talk & Solve Challenges Simultaneously?</b><br>1️⃣ Click <b>🎙️ Open Mic & Join Voice</b> to open the audio tab.<br>2️⃣ Click <b>Allow</b> for microphone access and join the room.<br>3️⃣ Switch back to the <b>KALI-OS</b> tab and open <b>💻 Terminal</b> — your mic stays live in the background while you hack!",
  fr: "💡 <b>Comment parler et résoudre les défis en même temps ?</b><br>1️⃣ Cliquez sur <b>🎙️ Ouvrir le Micro</b> pour ouvrir l'onglet audio.<br>2️⃣ Autorisez le microphone et rejoignez le salon.<br>3️⃣ Revenez sur l'onglet <b>KALI-OS</b> et ouvrez le <b>💻 Terminal</b> : votre micro reste actif en arrière-plan !",
  es: "💡 <b>¿Cómo hablar y resolver retos al mismo tiempo?</b><br>1️⃣ Haz clic en <b>🎙️ Abrir Micrófono</b> para abrir la pestaña de voz.<br>2️⃣ Permite el acceso al micrófono y únete a la sala.<br>3️⃣ Vuelve a la pestaña <b>KALI-OS</b> y abre la <b>💻 Terminal</b>: ¡tu micrófono seguirá activo en segundo plano!",
  ru: "💡 <b>Как общаться и решать задачи одновременно?</b><br>1️⃣ Нажмите <b>🎙️ Включить микрофон</b>, чтобы открыть вкладку связи.<br>2️⃣ Разрешите доступ к микрофону и войдите в комнату.<br>3️⃣ Вернитесь на вкладку <b>KALI-OS</b> в <b>💻 Терминал</b> — микрофон продолжит работать в фоне!",
  zh: "💡 <b>如何一边语音聊天一边解决终端挑战？</b><br>1️⃣ 点击 <b>🎙️ 打开麦克风并加入语音</b> 打开语音频道标签页。<br>2️⃣ 点击 <b>允许 (Allow)</b> 开启麦克风权限并加入房间。<br>3️⃣ 切换回 <b>KALI-OS</b> 标签页并打开 <b>💻 终端</b> —— 你的语音将在后台保持连接，随时与队友讨论！"
};

function updateVoiceHowToNote() {
  const voiceCol = document.querySelector('#commsSection div[style*="border: 1px solid #38bdf8"]');
  if (!voiceCol) return;

  let noteBox = document.getElementById('voiceHowToBox');
  if (!noteBox) {
    noteBox = document.createElement('div');
    noteBox.id = 'voiceHowToBox';
    noteBox.style.cssText = "margin-top: 12px; padding: 10px 12px; background: rgba(56, 189, 248, 0.1); border: 1px dashed #38bdf8; border-radius: 10px; font-size: 0.8rem; color: #e0f2fe; line-height: 1.65; text-align: start;";
    voiceCol.appendChild(noteBox);
  }
  noteBox.innerHTML = VOICE_HOWTO_I18N[currentLang] || VOICE_HOWTO_I18N.en;
}

const origLangWithHowTo = changeLanguage;
changeLanguage = function(lang) {
  origLangWithHowTo(lang);
  updateVoiceHowToNote();
};

updateVoiceHowToNote();
// ==========================================
// المفاجأة الختامية الحصرية: مفرقعات سيبرانية + القط الناطق برسالة حنان (6 لغات)
// ==========================================
const HANANE_CYBER_CAT = {
  ar: {
    lang: "ar-SA",
    speech: "مياو! مفاجأة! أهلاً بك يا بطل في نادي الخريجين! أنا القط المساعد لصديقتكم حنان، مطوّرة أكاديمية KALI-OS. حنان تقول لكم: لا تخافوا من البدايات الصعبة، فكل خبير أمن سيبراني كان يوماً مبتدئاً مثلكم. استمروا، جربوا، ولا تستسلموا أبداً.. المستقبل ينتظركم! مياو!"
  },
  en: {
    lang: "en-US",
    speech: "Meow! Surprise! Welcome to the Elite Graduates Club! I am the assistant cat of Hanane, the creator of KALI-OS Academy. Hanane wants to tell you: Never fear difficult beginnings—every cybersecurity expert was once a beginner just like you. Keep practicing, stay curious, and never give up! Meow!"
  },
  fr: {
    lang: "fr-FR",
    speech: "Miaou ! Surprise ! Bienvenue dans le club des diplômés ! Je suis le chat assistant de Hanane, créatrice de KALI-OS Academy. Hanane vous dit : N'ayez pas peur des débuts difficiles, chaque expert en cybersécurité a commencé un jour comme vous. Continuez et n'abandonnez jamais ! Miaou !"
  },
  es: {
    lang: "es-ES",
    speech: "¡Miau! ¡Sorpresa! ¡Bienvenido al club de graduados! Soy el gato asistente de Hanane, creadora de KALI-OS Academy. Hanane te dice: Nunca temas a los comienzos difíciles, todo experto en ciberseguridad fue principiante alguna vez. ¡Sigue practicando y nunca te rindas! ¡Miau!"
  },
  ru: {
    lang: "ru-RU",
    speech: "Мяу! Сюрприз! Добро пожаловать в клуб выпускников! Я кот-помощник Ханан, создательницы этой платформы. Ханан передает вам: не бойтесь трудного начала — каждый эксперт по кибербезопасности когда-то был новичком. Продолжайте учиться и никогда не сдавайтесь! Мяу!"
  },
  zh: {
    lang: "zh-CN",
    speech: "喵！惊喜彩蛋！欢迎加入精英毕业生俱乐部！我是 KALI-OS 学院创始人 Hanane 的猫咪助手。Hanane 想对你们说：不要害怕艰难的开始，每一位网络安全专家都曾像你们一样从零起步。坚持练习，永不放弃，未来的网络世界属于你们！喵！"
  }
};

function launchCyberConfetti() {
  const emojis = ['🎉', '✨', '💎', '🐉', '🚀', '🛡️', '💜'];
  for (let i = 0; i < 38; i++) {
    const span = document.createElement('span');
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.cssText = `position:fixed; left:${Math.random()*100}vw; top:-30px; font-size:${18 + Math.random()*16}px; z-index:2500; pointer-events:none; transition: transform 2.4s ease-in, opacity 2.4s;`;
    document.body.appendChild(span);
    requestAnimationFrame(() => {
      span.style.transform = `translateY(105vh) rotate(${Math.random()*720}deg)`;
      span.style.opacity = '0';
    });
    setTimeout(() => span.remove(), 2500);
  }
}

function summonTalkingCyberCat() {
  launchCyberConfetti();
  let modal = document.getElementById('cyberCatModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'cyberCatModal';
    modal.style.cssText = "position:fixed;inset:0;background:rgba(3,6,14,0.88);backdrop-filter:blur(8px);z-index:2000;display:flex;align-items:center;justify-content:center;padding:16px;";
    document.body.appendChild(modal);
  }

  const catPack = HANANE_CYBER_CAT[currentLang] || HANANE_CYBER_CAT.en;
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div style="background:linear-gradient(145deg,#0f172a,#1e1b4b);border:2px solid #f472b6;border-radius:22px;max-width:450px;width:100%;padding:24px;text-align:center;box-shadow:0 0 45px rgba(244,114,182,0.45);">
      <div style="color:#f472b6;font-weight:800;font-size:0.92rem;margin-bottom:8px;">🎁 EXCLUSIVE SURPRISE • HANANE'S CYBER-CAT</div>
      
      <svg viewBox="0 0 200 180" style="width:165px;height:150px;margin:0 auto;display:block;">
        <polygon points="45,65 35,15 80,45" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="155,65 165,15 120,45" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
        <ellipse cx="100" cy="100" rx="65" ry="55" fill="#0f172a" stroke="#a855f7" stroke-width="4"/>
        <rect x="52" y="75" width="40" height="24" rx="6" fill="#052e16" stroke="#10b981" stroke-width="3"/>
        <rect x="108" y="75" width="40" height="24" rx="6" fill="#052e16" stroke="#10b981" stroke-width="3"/>
        <line x1="92" y1="87" x2="108" y2="87" stroke="#10b981" stroke-width="3"/>
        <circle cx="72" cy="87" r="5" fill="#34d399"/>
        <circle cx="128" cy="87" r="5" fill="#34d399"/>
        <polygon points="95,108 105,108 100,115" fill="#f472b6"/>
        <ellipse id="catMouthAnim" cx="100" cy="128" rx="12" ry="4" fill="#fb7185"/>
        <line x1="25" y1="105" x2="55" y2="110" stroke="#38bdf8" stroke-width="2"/>
        <line x1="25" y1="120" x2="55" y2="118" stroke="#38bdf8" stroke-width="2"/>
        <line x1="175" y1="105" x2="145" y2="110" stroke="#38bdf8" stroke-width="2"/>
        <line x1="175" y1="120" x2="145" y2="118" stroke="#38bdf8" stroke-width="2"/>
      </svg>

      <p style="color:#f8fafc;font-size:0.94rem;line-height:1.65;margin:12px 0;background:rgba(255,255,255,0.06);padding:12px;border-radius:12px;">
        "${catPack.speech}"
      </p>

      <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;">
        <button class="launch-btn" style="padding:10px 16px;font-size:0.88rem;" onclick="playCatVoice()">🔊 Replay</button>
        <button class="mode-btn" style="padding:10px 16px;" onclick="closeCyberCat()">✖ Close</button>
      </div>
    </div>
  `;
  playCatVoice();
}

let catMouthTimer = null;
function playCatVoice() {
  const mouth = document.getElementById('catMouthAnim');
  const catPack = HANANE_CYBER_CAT[currentLang] || HANANE_CYBER_CAT.en;
  clearInterval(catMouthTimer);

  catMouthTimer = setInterval(() => {
    if (mouth) mouth.setAttribute('ry', mouth.getAttribute('ry') === '4' ? '11' : '4');
  }, 140);

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(catPack.speech);
    u.lang = catPack.lang;
    u.pitch = 1.4;
    u.rate = 1.0;
    u.onend = () => {
      clearInterval(catMouthTimer);
      if (mouth) mouth.setAttribute('ry', '4');
    };
    window.speechSynthesis.speak(u);
  }
}

function closeCyberCat() {
  clearInterval(catMouthTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const m = document.getElementById('cyberCatModal');
  if (m) m.style.display = 'none';
}

(function bindExclusiveEndSurprise() {
  const closeCertBtn = document.querySelector('#certOverlay .mode-btn');
  if (closeCertBtn) {
    closeCertBtn.addEventListener('click', () => {
      setTimeout(summonTalkingCyberCat, 350);
    });
  }
})();
