/* Moaz Academy — امتحانين تفاعليين بنموذج أ ونموذج ب، كله باللمس ومن غير كتابة. مفيش أي تخزين: الحالة في الجلسة بس. */

const EXAM_BANK = {
    "minutes": 30,
    "marks": {
        "mcq": 2,
        "tf": 2,
        "fill": 3
    },
    "exams": [
        {
            "key": "a",
            "label": "نموذج أ",
            "title": "امتحان تانية إعدادي — نموذج أ",
            "minutes": 30,
            "mcq": [
                {
                    "q": "الوسم اللي بيعمل أكبر عنوان في الصفحة هو .........",
                    "opts": [
                        "h6",
                        "h1",
                        "p",
                        "br"
                    ],
                    "ans": 1
                },
                {
                    "q": "الوسم اللي بيحدد فقرة نصية هو .........",
                    "opts": [
                        "a",
                        "img",
                        "ul",
                        "p"
                    ],
                    "ans": 3
                },
                {
                    "q": "الخاصية اللي بتغيّر لون النص في CSS هي .........",
                    "opts": [
                        "color",
                        "background-color",
                        "font-size",
                        "margin"
                    ],
                    "ans": 0
                },
                {
                    "q": "الخاصية اللي بتضيف مسافة جوّه العنصر بين المحتوى والحدود هي .........",
                    "opts": [
                        "margin",
                        "border",
                        "padding",
                        "width"
                    ],
                    "ans": 2
                },
                {
                    "q": "أهم سبب إن الأدوات التقليدية زي Excel مش بتقدر تعالج البيانات الضخمة هو .........",
                    "opts": [
                        "إنها مجانية",
                        "إنها محتاجة إنترنت",
                        "الحجم الهائل وسرعة التدفق وتنوع الأشكال",
                        "إنها بتشتغل على الموبايل بس"
                    ],
                    "ans": 2
                },
                {
                    "q": "النموذج اللي بيفهم اللغة الطبيعية ويولّد نص هو .........",
                    "opts": [
                        "نموذج اللغة الكبير",
                        "جدول بيانات",
                        "محرر نصوص",
                        "مترجم بسيط"
                    ],
                    "ans": 0
                },
                {
                    "q": "الجزء اللي بيحس بالبيئة في أنظمة إنترنت الأشياء هو .........",
                    "opts": [
                        "الراوتر",
                        "الشاشة",
                        "الطابعة",
                        "المستشعر"
                    ],
                    "ans": 3
                },
                {
                    "q": "الهجوم اللي بيشفّر ملفاتك ويطلب فلوس عشان يفك التشفير اسمه .........",
                    "opts": [
                        "هجوم DDoS",
                        "برنامج الفدية Ransomware",
                        "التصيد الاحتيالي",
                        "الاستدراج Baiting"
                    ],
                    "ans": 1
                },
                {
                    "q": "مبدأ التصميم اللي بيخلي شكل الأزرار واحد في كل الصفحات اسمه .........",
                    "opts": [
                        "الاتساق Consistency",
                        "التباين Contrast",
                        "الحركة Motion",
                        "البساطة Simplicity"
                    ],
                    "ans": 0
                },
                {
                    "q": "أداة ذكاء اصطناعي بتعمل موقع من وصف نصي هي .........",
                    "opts": [
                        "Excel",
                        "Word",
                        "WeGIE.ai",
                        "Notepad"
                    ],
                    "ans": 2
                }
            ],
            "tf": [
                {
                    "q": "الوسم <img> بيستخدم لإضافة صورة في الصفحة.",
                    "ans": true
                },
                {
                    "q": "لغة CSS بتحدد هيكل الصفحة ومحتواها.",
                    "ans": false
                },
                {
                    "q": "رسائل البريد الإلكتروني مثال على البيانات شبه المهيكلة.",
                    "ans": true
                },
                {
                    "q": "إنترنت الأشياء بيعتمد على توصيل الأجهزة بالإنترنت عشان تتبادل البيانات.",
                    "ans": true
                },
                {
                    "q": "الهدف الأساسي من هجمات DDoS هو سرقة كلمات المرور.",
                    "ans": false
                },
                {
                    "q": "التحديثات الأمنية بتسد الثغرات الأمنية في البرامج والأجهزة.",
                    "ans": true
                }
            ],
            "fill": [
                {
                    "q": "الوسم اللي بيبدأ منه مستند HTML هو .........",
                    "opts": [
                        "<head>",
                        "<html>",
                        "<body>",
                        "<title>"
                    ],
                    "ans": 1
                },
                {
                    "q": "الصيغة العامة لكود CSS: المحدد ثم الخاصية ثم .........",
                    "opts": [
                        "الوسم",
                        "الفاصلة المنقوطة",
                        "النقطة",
                        "القيمة"
                    ],
                    "ans": 3
                },
                {
                    "q": "صفة من صفات البيانات الضخمة معناها الحجم، واسمها .........",
                    "opts": [
                        "Volume",
                        "Velocity",
                        "Veracity",
                        "Variety"
                    ],
                    "ans": 0
                },
                {
                    "q": "في تصميم تجربة المستخدم، اختصار UI معناه .........",
                    "opts": [
                        "تجربة المستخدم",
                        "تصميم الجرافيك",
                        "واجهة المستخدم",
                        "برمجة الخلفية"
                    ],
                    "ans": 2
                },
                {
                    "q": "الهجوم اللي بيعتمد على إغراء الضحية بفلاشة مجانية اسمه .........",
                    "opts": [
                        "التصيد Phishing",
                        "الفدية Ransomware",
                        "الاستدراج Baiting",
                        "DDoS"
                    ],
                    "ans": 2
                },
                {
                    "q": "البروتوكول اللي بيفتح صفحات الويب بشكل مشفّر هو .........",
                    "opts": [
                        "HTTPS",
                        "HTTP",
                        "FTP",
                        "SMTP"
                    ],
                    "ans": 0
                }
            ]
        },
        {
            "key": "b",
            "label": "نموذج ب",
            "title": "امتحان تانية إعدادي — نموذج ب",
            "minutes": 30,
            "mcq": [
                {
                    "q": "الوسم اللي بيحدد رابط في الصفحة هو .........",
                    "opts": [
                        "<link>",
                        "<a>",
                        "<url>",
                        "<href>"
                    ],
                    "ans": 1
                },
                {
                    "q": "الوسم اللي بيضيف صورة في الصفحة هو .........",
                    "opts": [
                        "<image>",
                        "<pic>",
                        "<photo>",
                        "<img>"
                    ],
                    "ans": 3
                },
                {
                    "q": "ملف تنسيق CSS امتداده بيكون .........",
                    "opts": [
                        ".css",
                        ".html",
                        ".js",
                        ".txt"
                    ],
                    "ans": 0
                },
                {
                    "q": "الخاصية اللي بتضيف مسافة برّه العنصر هي .........",
                    "opts": [
                        "padding",
                        "border",
                        "margin",
                        "color"
                    ],
                    "ans": 2
                },
                {
                    "q": "الوسم اللي بيظهر عنوان الصفحة في شريط المتصفح هو .........",
                    "opts": [
                        "<body>",
                        "<p>",
                        "<title>",
                        "<footer>"
                    ],
                    "ans": 2
                },
                {
                    "q": "من فوائد الذكاء الاصطناعي في التعليم .........",
                    "opts": [
                        "تصحيح الاختبارات أوتوماتيك",
                        "زيادة عدد الحصص",
                        "إلغاء دور المدرس",
                        "منع الطلبة من المذاكرة"
                    ],
                    "ans": 0
                },
                {
                    "q": "المستشعرات في إنترنت الأشياء بتحوّل الإشارات الفيزيائية إلى .........",
                    "opts": [
                        "صور ملونة",
                        "ملفات صوت",
                        "أكواد HTML",
                        "بيانات رقمية"
                    ],
                    "ans": 3
                },
                {
                    "q": "شبكة الأجهزة المخترقة اللي بتُستخدم في هجمات DDoS اسمها .........",
                    "opts": [
                        "Veracity",
                        "Botnets",
                        "HTTPS",
                        "Prompt"
                    ],
                    "ans": 1
                },
                {
                    "q": "في تصميم تجربة المستخدم، سهولة التنقل معناها .........",
                    "opts": [
                        "الوصول للمحتوى بسرعة وبأقل مجهود",
                        "زيادة عدد الصفحات",
                        "وضع كل المحتوى في صفحة واحدة",
                        "منع المستخدم من البحث"
                    ],
                    "ans": 0
                },
                {
                    "q": "البيانات المهيكلة بتتنظم في .........",
                    "opts": [
                        "صور وفيديو",
                        "رسائل صوتية",
                        "جداول وقواعد بيانات",
                        "تعليقات حرة"
                    ],
                    "ans": 2
                }
            ],
            "tf": [
                {
                    "q": "الوسم <br> بيعمل سطر جديد في الصفحة.",
                    "ans": true
                },
                {
                    "q": "كل الأجهزة المتوصلة بالإنترنت آمنة تلقائيًا.",
                    "ans": false
                },
                {
                    "q": "الصور والفيديو أمثلة على البيانات غير المهيكلة.",
                    "ans": true
                },
                {
                    "q": "خاصية margin بتضيف مسافة جوّه العنصر.",
                    "ans": false
                },
                {
                    "q": "الـ Prompt هو الأمر النصي اللي بنكتبه لأداة الذكاء الاصطناعي.",
                    "ans": true
                },
                {
                    "q": "التصيد الاحتيالي بيعتمد على التلاعب النفسي بالمستخدم.",
                    "ans": true
                }
            ],
            "fill": [
                {
                    "q": "اللغة اللي بتنسّق شكل الصفحة وألوانها وخطوطها هي .........",
                    "opts": [
                        "HTML",
                        "CSS",
                        "Python",
                        "Excel"
                    ],
                    "ans": 1
                },
                {
                    "q": "أكبر عنوان في صفحة HTML هو الوسم .........",
                    "opts": [
                        "<h6>",
                        "<p>",
                        "<title>",
                        "<h1>"
                    ],
                    "ans": 3
                },
                {
                    "q": "صفة Veracity في البيانات الضخمة معناها .........",
                    "opts": [
                        "دقة وجودة البيانات",
                        "سرعة تدفق البيانات",
                        "حجم البيانات",
                        "تنوع أشكال البيانات"
                    ],
                    "ans": 0
                },
                {
                    "q": "الجزء اللي بيقيس درجة الحرارة في نظام إنترنت الأشياء هو .........",
                    "opts": [
                        "الشاشة",
                        "الراوتر",
                        "المستشعر",
                        "البطارية"
                    ],
                    "ans": 2
                },
                {
                    "q": "الهجوم اللي بيغرق الموقع بكمية كبيرة من الطلبات عشان يعطله اسمه .........",
                    "opts": [
                        "Baiting",
                        "Ransomware",
                        "DDoS",
                        "Phishing"
                    ],
                    "ans": 2
                },
                {
                    "q": "في تصميم تجربة المستخدم، المبدأ اللي بيخلي شكل الصفحات متسق اسمه .........",
                    "opts": [
                        "الاتساق Consistency",
                        "التباين Contrast",
                        "الحركة Motion",
                        "التعقيد Complexity"
                    ],
                    "ans": 0
                }
            ]
        }
    ]
};

/* ---------- التصحيح ---------- */

function qzHas(value) {
    return value !== undefined && value !== null && value !== '';
}

function qzScore(examKey, answers) {
    const exam = EXAM_BANK.exams.find((item) => item.key === examKey) || EXAM_BANK.exams[0];
    const marks = EXAM_BANK.marks;
    const a = { mcq: (answers && answers.mcq) || {}, tf: (answers && answers.tf) || {}, fill: (answers && answers.fill) || {} };
    let mcq = 0, tf = 0, fill = 0;
    exam.mcq.forEach((item, i) => { if (a.mcq[i] === item.ans) mcq += 1; });
    exam.tf.forEach((item, i) => { if (qzHas(a.tf[i]) && Boolean(a.tf[i]) === item.ans) tf += 1; });
    exam.fill.forEach((item, i) => { if (a.fill[i] === item.ans) fill += 1; });
    return {
        mcq: mcq, tf: tf, fill: fill,
        mcqMarks: mcq * marks.mcq, tfMarks: tf * marks.tf, fillMarks: fill * marks.fill,
        total: mcq * marks.mcq + tf * marks.tf + fill * marks.fill,
        max: exam.mcq.length * marks.mcq + exam.tf.length * marks.tf + exam.fill.length * marks.fill,
    };
}

/* ---------- الحالة (في الذاكرة بس) ---------- */

const QZ_STATE = {
    exam: 'a',
    started: false,
    submitted: false,
    endsAt: 0,
    timerId: null,
    answers: { a: { mcq: {}, tf: {}, fill: {} }, b: { mcq: {}, tf: {}, fill: {} } },
    result: null,
};

function qzExam() {
    return EXAM_BANK.exams.find((item) => item.key === QZ_STATE.exam) || EXAM_BANK.exams[0];
}

function qzAns() {
    return QZ_STATE.answers[QZ_STATE.exam];
}

function qzResetState(examKey) {
    if (QZ_STATE.timerId) { clearInterval(QZ_STATE.timerId); QZ_STATE.timerId = null; }
    QZ_STATE.exam = examKey || QZ_STATE.exam;
    QZ_STATE.started = false;
    QZ_STATE.submitted = false;
    QZ_STATE.endsAt = 0;
    QZ_STATE.answers = { a: { mcq: {}, tf: {}, fill: {} }, b: { mcq: {}, tf: {}, fill: {} } };
    QZ_STATE.result = null;
}

function qzLeft() {
    if (!QZ_STATE.started) return qzExam().minutes * 60;
    return Math.max(0, Math.round((QZ_STATE.endsAt - Date.now()) / 1000));
}

function qzClock(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

function qzEsc(text) {
    return String(text === null || text === undefined ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---------- الواجهة ---------- */

function qzTabs() {
    return '<div class="qz-tabs">' + EXAM_BANK.exams.map((exam) =>
        '<button class="qz-tab' + (exam.key === QZ_STATE.exam ? ' on' : '') + '" data-qz-exam="' + exam.key + '">' + qzEsc(exam.label) + '</button>'
    ).join('') + '</div>';
}

function qzHead() {
    const exam = qzExam();
    const left = qzLeft();
    const cls = left <= 300 ? ' qz-timer-low' : '';
    return '<div class="qz-head">' +
        '<div class="qz-title">' + qzEsc(exam.title) + '</div>' +
        '<div class="qz-sub">تكنولوجيا المعلومات والاتصالات — ٥٠ درجة · ' + exam.minutes + ' دقيقة</div>' +
        (QZ_STATE.started && !QZ_STATE.submitted ? '<div class="qz-clock' + cls + '" id="qz-timer">' + qzClock(left) + '</div>' : '') +
        '</div>';
}

function qzIntro() {
    const exam = qzExam();
    return '<div class="qz-card">' + qzHead() +
        '<p class="qz-lead">الامتحان ' + exam.minutes + ' دقيقة، والوقت بيبدأ أول ما تضغط «ابدأ الامتحان». كل الإجابات باللمس — مفيش كتابة خالص.</p>' +
        '<p class="qz-note">الدرجة ٥٠: اختيار من متعدد ١٠ أسئلة × ٢، صح وغلط ٦ × ٢، وأكمل ٦ × ٣. الدرجة بتظهر أول ما تضغط «تسليم».</p>' +
        '<button class="btn" id="qz-start">ابدأ الامتحان</button></div>';
}

function qzChips(kind, index, opts, chosen) {
    return '<div class="qz-chips">' + opts.map((opt, j) =>
        '<button type="button" class="qz-chip' + (chosen === j ? ' on' : '') + '" data-qz="' + kind + '" data-i="' + index + '" data-v="' + j + '">' + qzEsc(opt) + '</button>'
    ).join('') + '</div>';
}

function qzForm() {
    const exam = qzExam();
    const a = qzAns();
    let html = '<div class="qz-card">' + qzHead();
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الأول: اختر الإجابة الصحيحة <span>(٢٠ درجة)</span></div>';
    exam.mcq.forEach((item, i) => {
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' + qzChips('mcq', i, item.opts, a.mcq[i]) + '</div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الثاني: صح أو غلط <span>(١٢ درجة)</span></div>';
    exam.tf.forEach((item, i) => {
        const chosen = qzHas(a.tf[i]) ? (Boolean(a.tf[i]) ? 0 : 1) : undefined;
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' +
            '<div class="qz-chips qz-chips-tf">' +
            '<button type="button" class="qz-chip' + (chosen === 0 ? ' on' : '') + '" data-qz="tf" data-i="' + i + '" data-v="1">صح ✓</button>' +
            '<button type="button" class="qz-chip' + (chosen === 1 ? ' on' : '') + '" data-qz="tf" data-i="' + i + '" data-v="0">غلط ✗</button>' +
            '</div></div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الثالث: أكمل باللمس <span>(١٨ درجة)</span></div>';
    exam.fill.forEach((item, i) => {
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' + qzChips('fill', i, item.opts, a.fill[i]) + '</div>';
    });
    html += '</div>';
    html += '<button class="btn" id="qz-submit">تسليم</button><p class="qz-note">لو الوقت خلص، الامتحان بيتسلّم لوحده.</p></div>';
    return html;
}

function qzResult() {
    const exam = qzExam();
    const a = qzAns();
    const r = QZ_STATE.result;
    let html = '<div class="qz-card">' +
        '<div class="qz-done">' + qzEsc(exam.label) + ' — خلص الامتحان</div>' +
        '<div class="qz-score">' + r.total + ' من ' + r.max + '</div>' +
        '<div class="qz-sub">اختيار من متعدد ' + r.mcqMarks + '/' + (exam.mcq.length * EXAM_BANK.marks.mcq) +
        ' · صح وغلط ' + r.tfMarks + '/' + (exam.tf.length * EXAM_BANK.marks.tf) +
        ' · أكمل ' + r.fillMarks + '/' + (exam.fill.length * EXAM_BANK.marks.fill) + '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">تصحيح الاختيار من متعدد</div>';
    exam.mcq.forEach((item, i) => {
        const ok = a.mcq[i] === item.ans;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' ' + qzEsc(item.opts[item.ans]) + '</div>';
    });
    html += '</div><div class="qz-sec"><div class="qz-sec-title">تصحيح صح وغلط</div>';
    exam.tf.forEach((item, i) => {
        const ok = qzHas(a.tf[i]) && Boolean(a.tf[i]) === item.ans;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' ' + (item.ans ? 'صح' : 'غلط') + '</div>';
    });
    html += '</div><div class="qz-sec"><div class="qz-sec-title">تصحيح أكمل</div>';
    exam.fill.forEach((item, i) => {
        const ok = a.fill[i] === item.ans;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' ' + qzEsc(item.opts[item.ans]) + '</div>';
    });
    html += '</div>';
    html += '<button class="btn ghost" id="qz-again">امتحن تاني</button></div>';
    return html;
}

function qzHtml() {
    if (QZ_STATE.submitted) return qzTabs() + qzResult();
    if (!QZ_STATE.started) return qzTabs() + qzIntro();
    return qzTabs() + qzForm();
}

function qzTick() {
    const el = document.getElementById('qz-timer');
    const left = qzLeft();
    if (el) {
        el.textContent = qzClock(left);
        el.classList.toggle('qz-timer-low', left <= 300);
    }
    if (QZ_STATE.started && !QZ_STATE.submitted && left <= 0) qzSubmit();
}

function qzPaint() {
    const box = document.getElementById('qz');
    if (!box) return;
    box.innerHTML = qzHtml();
    qzBind();
}

function qzSubmit() {
    if (QZ_STATE.submitted) return;
    QZ_STATE.submitted = true;
    QZ_STATE.result = qzScore(QZ_STATE.exam, qzAns());
    if (QZ_STATE.timerId) { clearInterval(QZ_STATE.timerId); QZ_STATE.timerId = null; }
    qzPaint();
    const box = document.getElementById('qz');
    if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { /* تجاهل */ } }
}

function qzBind() {
    const start = document.getElementById('qz-start');
    if (start) {
        start.addEventListener('click', () => {
            QZ_STATE.started = true;
            QZ_STATE.endsAt = Date.now() + qzExam().minutes * 60 * 1000;
            if (QZ_STATE.timerId) clearInterval(QZ_STATE.timerId);
            QZ_STATE.timerId = setInterval(qzTick, 1000);
            qzPaint();
        });
    }
    const submit = document.getElementById('qz-submit');
    if (submit) submit.addEventListener('click', () => qzSubmit());
    const again = document.getElementById('qz-again');
    if (again) again.addEventListener('click', () => { qzResetState(QZ_STATE.exam); qzPaint(); });
    document.querySelectorAll('[data-qz-exam]').forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.getAttribute('data-qz-exam');
            if (key === QZ_STATE.exam) return;
            qzResetState(key);
            qzPaint();
        });
    });
    document.querySelectorAll('#qz [data-qz]').forEach((button) => {
        button.addEventListener('click', () => {
            const kind = button.getAttribute('data-qz');
            const index = Number(button.getAttribute('data-i'));
            const value = Number(button.getAttribute('data-v'));
            const a = qzAns();
            if (kind === 'mcq') a.mcq[index] = value;
            else if (kind === 'tf') a.tf[index] = value;
            else if (kind === 'fill') a.fill[index] = value;
            qzPaint();
        });
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { EXAM_BANK: EXAM_BANK, qzScore: qzScore };
}
