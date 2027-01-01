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
                    "q": "الوسم اللي بيعمل قائمة مرقّمة في HTML هو .........",
                    "opts": [
                        "<ul>",
                        "<li>",
                        "<ol>",
                        "<dl>"
                    ],
                    "ans": 2
                },
                {
                    "q": "الخاصية اللي بتحدد حجم الخط في CSS هي .........",
                    "opts": [
                        "font-size",
                        "font-color",
                        "text-size",
                        "line-height"
                    ],
                    "ans": 0
                },
                {
                    "q": "الخاصية اللي بتحدد لون خلفية العنصر هي .........",
                    "opts": [
                        "color",
                        "border-color",
                        "font-weight",
                        "background-color"
                    ],
                    "ans": 3
                },
                {
                    "q": "الخاصية اللي بتحدد اتجاه النص (يمين أو شمال) هي .........",
                    "opts": [
                        "text-style",
                        "text-align",
                        "font-family",
                        "padding"
                    ],
                    "ans": 1
                },
                {
                    "q": "صفة Variety في البيانات الضخمة معناها .........",
                    "opts": [
                        "حجم البيانات",
                        "تنوع أشكال البيانات",
                        "سرعة البيانات",
                        "دقة البيانات"
                    ],
                    "ans": 1
                },
                {
                    "q": "أي مما يلي مثال على البيانات غير المهيكلة؟",
                    "opts": [
                        "جدول درجات في قاعدة بيانات",
                        "ملف إكسيل منظم",
                        "قائمة أسعار في جدول",
                        "مقاطع الفيديو والصور"
                    ],
                    "ans": 3
                },
                {
                    "q": "أول خطوة في أي مشروع للبيانات الضخمة هي .........",
                    "opts": [
                        "جمع البيانات",
                        "مسح البيانات",
                        "رسم النتائج",
                        "حذف البيانات"
                    ],
                    "ans": 0
                },
                {
                    "q": "من استخدامات إنترنت الأشياء في المنزل .........",
                    "opts": [
                        "طبع الكتب",
                        "تشفير الملفات",
                        "التحكم في الإضاءة والتكييف عن بُعد",
                        "تصميم الشعارات"
                    ],
                    "ans": 2
                },
                {
                    "q": "البرنامج اللي بيعرض إعلانات مزعجة على جهازك اسمه .........",
                    "opts": [
                        "برامج الفدية Ransomware",
                        "برامج التصميم",
                        "برامج الضغط",
                        "برامج الإعلانات Adware"
                    ],
                    "ans": 3
                },
                {
                    "q": "مبدأ التباين Contrast في تصميم تجربة المستخدم بيساعد على .........",
                    "opts": [
                        "تقليل عدد الصفحات",
                        "تمييز العناصر المهمة عن غيرها",
                        "زيادة النصوص",
                        "إخفاء الأزرار"
                    ],
                    "ans": 1
                }
            ],
            "tf": [
                {
                    "q": "الوسم <ul> بيعمل قائمة مرقّمة.",
                    "ans": false
                },
                {
                    "q": "خاصية color في CSS بتغيّر لون الخلفية.",
                    "ans": false
                },
                {
                    "q": "الذكاء الاصطناعي بيُستخدم في التعرّف على الصور والأصوات.",
                    "ans": true
                },
                {
                    "q": "إغراء المستخدم بفلاشة مجانية أسلوب من أساليب الاستدراج Baiting.",
                    "ans": true
                },
                {
                    "q": "بروتوكول HTTPS بيحمي البيانات أثناء نقلها بين المتصفح والموقع.",
                    "ans": true
                },
                {
                    "q": "التحديثات الأمنية مش مهمة طول ما الجهاز شغال كويس.",
                    "ans": false
                }
            ],
            "fill": [
                {
                    "q": "الوسم اللي بيعمل رابط في الصفحة هو .........",
                    "opts": [
                        "<link>",
                        "<href>",
                        "<a>",
                        "<url>"
                    ],
                    "ans": 2
                },
                {
                    "q": "الخاصية اللي بتضيف مسافة بين حدود العنصر والعناصر اللي حواليه هي .........",
                    "opts": [
                        "margin",
                        "padding",
                        "border",
                        "width"
                    ],
                    "ans": 0
                },
                {
                    "q": "البيانات اللي بتتخزن في جداول وقواعد بيانات تُسمّى بيانات .........",
                    "opts": [
                        "غير مهيكلة",
                        "شبه مهيكلة",
                        "عشوائية",
                        "مهيكلة"
                    ],
                    "ans": 3
                },
                {
                    "q": "في إنترنت الأشياء، الجزء اللي بيحوّل القراءة الفيزيائية لإشارة كهربية هو .........",
                    "opts": [
                        "الشاشة",
                        "المستشعر",
                        "الراوتر",
                        "الطابعة"
                    ],
                    "ans": 1
                },
                {
                    "q": "الهجوم اللي بيبعت رسائل مزيفة عشان يسرق بياناتك اسمه .........",
                    "opts": [
                        "الاستدراج Baiting",
                        "التصيد Phishing",
                        "DDoS",
                        "Adware"
                    ],
                    "ans": 1
                },
                {
                    "q": "اختصار UX معناه .........",
                    "opts": [
                        "واجهة المستخدم",
                        "تصميم الجرافيك",
                        "برمجة الخلفية",
                        "تجربة المستخدم"
                    ],
                    "ans": 3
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
                    "q": "الوسم اللي بيعمل خط أفقي في الصفحة هو .........",
                    "opts": [
                        "<br>",
                        "<line>",
                        "<hr>",
                        "<tr>"
                    ],
                    "ans": 2
                },
                {
                    "q": "الخاصية اللي بتخلي النص غامق في CSS هي .........",
                    "opts": [
                        "font-weight",
                        "font-size",
                        "text-align",
                        "color"
                    ],
                    "ans": 0
                },
                {
                    "q": "امتداد ملف صفحة HTML بيكون .........",
                    "opts": [
                        ".css",
                        ".js",
                        ".docx",
                        ".html"
                    ],
                    "ans": 3
                },
                {
                    "q": "صفة Velocity في البيانات الضخمة معناها .........",
                    "opts": [
                        "حجم البيانات",
                        "سرعة تدفق البيانات",
                        "دقة البيانات",
                        "تنوع البيانات"
                    ],
                    "ans": 1
                },
                {
                    "q": "أداة ذكاء اصطناعي بتحوّل الكلام المسموع إلى نص مكتوب اسمها .........",
                    "opts": [
                        "الرؤية الحاسوبية",
                        "التعرّف على الكلام Speech Recognition",
                        "الترجمة الحرفية",
                        "ضغط الملفات"
                    ],
                    "ans": 1
                },
                {
                    "q": "الوسم اللي بيحتوي على محتوى الصفحة الظاهر للمستخدم هو .........",
                    "opts": [
                        "<head>",
                        "<title>",
                        "<meta>",
                        "<body>"
                    ],
                    "ans": 3
                },
                {
                    "q": "أفضل حماية من هجمات برامج الفدية هي .........",
                    "opts": [
                        "عمل نسخة احتياطية من الملفات",
                        "إطفاء الجهاز",
                        "حذف المتصفح",
                        "إلغاء كلمة السر"
                    ],
                    "ans": 0
                },
                {
                    "q": "من فوائد الذكاء الاصطناعي في المجال الطبي .........",
                    "opts": [
                        "منع المرضى من الدخول",
                        "إلغاء الأشعة",
                        "مساعدة الأطباء في تشخيص الأمراض",
                        "زيادة تكلفة الدواء"
                    ],
                    "ans": 2
                },
                {
                    "q": "في CSS، الصيغة العامة للكود بتنتهي بـ .........",
                    "opts": [
                        ":",
                        ".",
                        ",",
                        ";"
                    ],
                    "ans": 3
                },
                {
                    "q": "في إنترنت الأشياء، الجهاز اللي بيجمع قراءات المستشعرات ويبعتها للسحابة هو .........",
                    "opts": [
                        "الشاشة",
                        "البوابة Gateway",
                        "الماوس",
                        "السماعة"
                    ],
                    "ans": 1
                }
            ],
            "tf": [
                {
                    "q": "الوسم <ol> بيعمل قائمة نقطية.",
                    "ans": false
                },
                {
                    "q": "ملف CSS بيتوصل بصفحة HTML عن طريق الوسم <link>.",
                    "ans": true
                },
                {
                    "q": "البيانات المهيكلة سهلة البحث فيها وتنظيمها.",
                    "ans": true
                },
                {
                    "q": "أنظمة إنترنت الأشياء مش محتاجة إنترنت عشان تشتغل.",
                    "ans": false
                },
                {
                    "q": "كلمة السر القوية لازم تكون طويلة وفيها حروف وأرقام ورموز.",
                    "ans": true
                },
                {
                    "q": "التصميم الجيد لازم يكون معقّد عشان يجذب المستخدم.",
                    "ans": false
                }
            ],
            "fill": [
                {
                    "q": "الوسم اللي بيضيف صورة في الصفحة هو .........",
                    "opts": [
                        "<image>",
                        "<pic>",
                        "<img>",
                        "<photo>"
                    ],
                    "ans": 2
                },
                {
                    "q": "الخاصية اللي بتحدد عرض العنصر في CSS هي .........",
                    "opts": [
                        "width",
                        "height",
                        "padding",
                        "margin"
                    ],
                    "ans": 0
                },
                {
                    "q": "صفة Volume في البيانات الضخمة معناها .........",
                    "opts": [
                        "سرعة البيانات",
                        "تنوع البيانات",
                        "دقة البيانات",
                        "حجم البيانات"
                    ],
                    "ans": 3
                },
                {
                    "q": "البرنامج الخبيث اللي بيشفّر ملفاتك ويطلب فلوس عشان يفك التشفير اسمه .........",
                    "opts": [
                        "Adware",
                        "الفدية Ransomware",
                        "التصيد Phishing",
                        "DDoS"
                    ],
                    "ans": 1
                },
                {
                    "q": "الوسم اللي بيعمل سطر جديد في الصفحة هو .........",
                    "opts": [
                        "<hr>",
                        "<br>",
                        "<p>",
                        "<b>"
                    ],
                    "ans": 1
                },
                {
                    "q": "اختصار UI معناه .........",
                    "opts": [
                        "تجربة المستخدم",
                        "تصميم الجرافيك",
                        "برمجة الخلفية",
                        "واجهة المستخدم"
                    ],
                    "ans": 3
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
    QZ_SEND.state = 'idle';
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
    html += qzSendLine();
    html += '<button class="btn ghost" id="qz-again">امتحن تاني</button></div>';
    return html;
}

const QZ_SEND = { state: 'idle' };

function qzStudent() {
    try {
        if (typeof state !== 'undefined' && state && state.student) return state.student;
    } catch (e) { /* تجاهل */ }
    return null;
}

async function qzSendResult() {
    const exam = qzExam();
    const r = QZ_STATE.result;
    if (!r) return;
    const st = qzStudent();
    const name = st && st.name ? st.name : 'طالب';
    const phone = st && st.phone ? st.phone : '';
    QZ_SEND.state = 'sending';
    qzPaint();
    try {
        const response = await fetch(CONFIG.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: CONFIG.formKey,
                subject: 'نتيجة امتحان — ' + name + ' — ' + exam.label,
                name: name,
                phone: phone,
                message: 'الاسم: ' + name + '\nالرقم: ' + phone + '\nالامتحان: ' + exam.label + '\nالدرجة: ' + r.total + ' من ' + r.max +
                    '\nاختيار من متعدد: ' + r.mcqMarks + '/' + (exam.mcq.length * EXAM_BANK.marks.mcq) +
                    '\nصح وغلط: ' + r.tfMarks + '/' + (exam.tf.length * EXAM_BANK.marks.tf) +
                    '\nأكمل: ' + r.fillMarks + '/' + (exam.fill.length * EXAM_BANK.marks.fill) +
                    '\nالوقت: ' + new Date().toLocaleString('ar-EG'),
                from_name: 'Moaz Academy',
            }),
        });
        if (!response.ok) { QZ_SEND.state = 'failed'; qzPaint(); return; }
        const data = await response.json();
        QZ_SEND.state = data && data.success === true ? 'sent' : 'failed';
    } catch (e) {
        QZ_SEND.state = 'failed';
    }
    qzPaint();
}

function qzSendLine() {
    if (QZ_SEND.state === 'sending') return '<p class="qz-note">بيتبعت النتيجة لمستر معاذ...</p>';
    if (QZ_SEND.state === 'sent') return '<p class="qz-sent">النتيجة وصلت لمستر معاذ ✓</p>';
    if (QZ_SEND.state === 'failed') return '<p class="qz-failed">النتيجة مش وصلت لمستر معاذ (مشكلة في الاتصال). جرّب تبعتها له على واتساب.</p>';
    return '';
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
    QZ_SEND.state = 'idle';
    qzPaint();
    qzSendResult();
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
