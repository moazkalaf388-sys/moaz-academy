/* Moaz Academy — امتحان تفاعلي (بدون أي تخزين: كل حاجة في الجلسة بس) */

const QUIZ = {
    "minutes": 30,
    "title": "امتحان تانية إعدادي — الترم الأول",
    "sub": "تكنولوجيا المعلومات والاتصالات — ٥٠ درجة",
    "mcq": [
        {
            "q": "يُعتبر ......... من الحلول المبتكرة لتقليل النفايات في المنزل.",
            "opts": [
                "إلقاء النفايات في الشوارع",
                "استخدام الروبوتات لفرز النفايات",
                "عدم الاهتمام بالأمر",
                "زيادة الاهتمام بالنفايات"
            ],
            "ans": 1
        },
        {
            "q": "أي مما يلي يُعد مثالًا لتطبيق الذكاء الاصطناعي المتقدم الذي تعتمد عليه مجموعات ضخمة من الصور والفيديو؟",
            "opts": [
                "معالجة اللغة الطبيعية NLP",
                "الرؤية الحاسوبية computer Vision",
                "تعلم الآلة",
                "التجارة الإلكترونية"
            ],
            "ans": 1
        },
        {
            "q": "يُطلق على الأنظمة التي تجمع بين AI و IoT و Robotics اسم .........",
            "opts": [
                "الأنظمة التقليدية",
                "الأنظمة الميكانيكية",
                "الأنظمة الذكية",
                "الأنظمة اليدوية"
            ],
            "ans": 2
        },
        {
            "q": "الدور الرئيسي لأجهزة الاستشعار في إنترنت الأشياء IoT هو .........",
            "opts": [
                "إرسال رسائل نصية",
                "جمع البيانات وربطها",
                "إصلاح الشبكات",
                "تشغيل الأجهزة يدويًا"
            ],
            "ans": 1
        },
        {
            "q": "أي مما يلي يُعتبر مثالًا على برنامج الفدية Ransomware؟",
            "opts": [
                "برنامج يعرض إعلانات مزعجة",
                "برنامج ينظف الملفات المؤقتة",
                "برنامج يشفر ملفاتك ويطلب فدية لفك تشفيرها",
                "برنامج ينظم ملفاتك"
            ],
            "ans": 2
        },
        {
            "q": "الهدف الأساسي من هجمات الحرمان من الخدمة الموزعة DDoS هو .........",
            "opts": [
                "سرقة بيانات المستخدمين",
                "تعطيل موقع ويب أو خدمة عبر الإنترنت",
                "نشر معلومات كاذبة",
                "التجسس على الاتصالات"
            ],
            "ans": 1
        },
        {
            "q": "تُسمى الروبوتات المستخدمة في هجمات DDoS .........",
            "opts": [
                "برامج ذكاء اصطناعي متطورة",
                "أجهزة كمبيوتر فائقة السرعة",
                "شبكة من الأجهزة المخترقة يتم التحكم فيها عن بعد",
                "مجموعة من الخوادم الآمنة"
            ],
            "ans": 2
        },
        {
            "q": "أي من الخصائص الخمس (5Vs) تشير إلى موثوقية البيانات وجودتها؟",
            "opts": [
                "الحجم Volume",
                "السرعة Velocity",
                "الصحة Veracity",
                "القيمة Value"
            ],
            "ans": 2
        },
        {
            "q": "الصيغة العامة لكود CSS هي .........",
            "opts": [
                "Selector {property: value};",
                "Property {value: selector};",
                "Value {property: selector};",
                "Selector (property: value);"
            ],
            "ans": 0
        },
        {
            "q": "يُستخدم الوسم <title> في صفحة HTML لـ .........",
            "opts": [
                "تحديد محتوى الصفحة الظاهر",
                "عرض عنوان الصفحة في شريط المتصفح",
                "ربط ملف CSS خارجي",
                "تنسيق النصوص"
            ],
            "ans": 1
        }
    ],
    "tf": [
        {
            "q": "الوسم <footer> يمثل الجزء السفلي من الصفحة أو الحاوية.",
            "ans": false
        },
        {
            "q": "تساعد خوارزميات التعلم الآلي على أتمتة المهام في خدمة العملاء والخدمات اللوجستية.",
            "ans": true
        },
        {
            "q": "البيانات شبه الهيكلية مثل رسائل البريد الإلكتروني تجمع بين خصائص الهيكلية وغير الهيكلية.",
            "ans": true
        },
        {
            "q": "تتطلب عملية إنشاء المواقع بالذكاء الاصطناعي كتابة أكواد برمجية معقدة.",
            "ans": false
        },
        {
            "q": "مبدأ الاتساق Consistency يعني تغيير أشكال الأزرار والألوان في كل صفحة.",
            "ans": false
        },
        {
            "q": "التحديثات الأمنية تُستخدم لإصلاح الثغرات الأمنية في البرامج والأجهزة.",
            "ans": true
        }
    ],
    "fill": [
        {
            "q": "يُقصد بمصطلح ......... الأمر النصي الذي نكتبه لأداة الذكاء الاصطناعي لتفهم المطلوب.",
            "ans": "البرومبت Prompt",
            "accept": [
                "البرومبت",
                "برومبت",
                "prompt",
                "البرومبت prompt",
                "برومت"
            ]
        },
        {
            "q": "من فوائد لغة ......... سهولة التعديل والتحميل والتحكم في الألوان والخطوط.",
            "ans": "CSS",
            "accept": [
                "css",
                "سي اس اس",
                "لغة css"
            ]
        },
        {
            "q": "تُخزَّن البيانات الضخمة بعد تجميعها في قواعد بيانات ضخمة مثل الخوادم أو الأنظمة .........",
            "ans": "السحابية",
            "accept": [
                "السحابية",
                "سحابية",
                "cloud",
                "الحوسبة السحابية"
            ]
        },
        {
            "q": "أسلوب ......... يعتمد على إغراء الضحية بشيء مجاني مثل ذاكرة USB لاختراق جهازه.",
            "ans": "الاستدراج Baiting",
            "accept": [
                "الاستدراج",
                "استدراج",
                "baiting",
                "الاستدراج baiting"
            ]
        },
        {
            "q": "يتكون كود CSS من ثلاثة أجزاء: المحدد Selector والخاصية ......... والقيمة Value.",
            "ans": "Property",
            "accept": [
                "property",
                "الخاصية",
                "الخاصيه",
                "property الخاصية"
            ]
        }
    ],
    "match": [
        {
            "a": "HTML",
            "b": "بناء هيكل الصفحة وتحديد المحتوى"
        },
        {
            "a": "CSS",
            "b": "تنسيق المظهر والألوان والخطوط"
        },
        {
            "a": "WeGIE.ai",
            "b": "أداة ذكاء اصطناعي لإنشاء المواقع"
        },
        {
            "a": "Botnets",
            "b": "شبكة أجهزة مخترقة تُستخدم في هجمات DDoS"
        },
        {
            "a": "Veracity",
            "b": "مدى دقة وجودة البيانات"
        }
    ],
    "essay": [
        {
            "q": "اشرح مفهوم هجمات الحرمان من الخدمة الموزعة DDoS، واذكر مما تتكون.",
            "model": "استخدام العديد من الأجهزة المخترقة لإرسال كميات كبيرة من الطلبات إلى خادم الموقع لإبطائه وتعطيله. تتكون من العديد من الأجهزة المخترقة التي يتم التحكم فيها عن بُعد وتسمى الشبكات الروبوتية Botnets."
        },
        {
            "q": "ما الفرق بين أساليب الهندسة الاجتماعية والهجمات التقنية التقليدية من حيث آلية الاستهداف؟",
            "model": "الهندسة الاجتماعية تستهدف الأشخاص بالتلاعب النفسي والخداع، أما الهجمات التقنية التقليدية فتستهدف الأجهزة والبرامج لاختراقها وإرسال الفيروسات."
        },
        {
            "q": "اشرح مفهوم البيانات الضخمة Big Data، وبيّن سبب عجز الأدوات التقليدية مثل Excel عن معالجتها.",
            "model": "هي بيانات ضخمة ومعقدة لا يمكن معالجتها بالتقنيات التقليدية، والسبب: الحجم الهائل، سرعة تدفقها، تنوع أشكالها."
        },
        {
            "q": "وضح الفرق بين لغة HTML ولغة CSS من حيث الوظيفة، ثم اذكر الصيغة العامة لكود CSS.",
            "model": "HTML لبناء هيكل الصفحة وتحديد محتواها، وCSS لتنسيق مظهرها وألوانها وخطوطها. الصيغة العامة: Selector {property: value};"
        },
        {
            "q": "عرّف مبدأ سهولة التنقل Navigation في تصميم تجربة المستخدم، واذكر أهميته.",
            "model": "تمكين المستخدم من الانتقال بسهولة وسرعة بين صفحات التطبيق أو الموقع والوصول إلى ما يبحث عنه دون عناء، وأهميته أنه يوفر الوقت والجهد ويحسن تجربة المستخدم."
        }
    ]
}

/* ---------- منطق التصحيح (من غير DOM) ---------- */

function qzNorm(text) {
    return String(text === null || text === undefined ? '' : text)
        .toLowerCase()
        .replace(/[\u064B-\u0652\u0640\u0670]/g, '')
        .replace(/[أإآا]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\u0621-\u064Aa-z0-9]/g, '')
        .trim();
}

function qzHas(value) {
    return value !== undefined && value !== null && value !== '';
}

function qzBool(value) {
    return value === true || value === 1 || value === '1';
}

function qzScore(answers) {
    const a = answers || {};
    let mcq = 0, tf = 0, fill = 0, match = 0;
    QUIZ.mcq.forEach((item, i) => { if (a.mcq && a.mcq[i] === item.ans) mcq += 1; });
    QUIZ.tf.forEach((item, i) => { if (a.tf && qzHas(a.tf[i]) && qzBool(a.tf[i]) === item.ans) tf += 1; });
    QUIZ.fill.forEach((item, i) => {
        const given = qzNorm(a.fill && a.fill[i]);
        if (given !== '' && item.accept.some((word) => qzNorm(word) === given)) fill += 1;
    });
    QUIZ.match.forEach((item, i) => { if (a.match && a.match[i] === i) match += 1; });
    return { mcq: mcq, tf: tf, fill: fill, match: match, auto: mcq + tf + fill + match, max: QUIZ.mcq.length + QUIZ.tf.length + QUIZ.fill.length + QUIZ.match.length };
}

/* ---------- الحالة (في الذاكرة بس) ---------- */

const QZ_STATE = {
    started: false,
    submitted: false,
    endsAt: 0,
    timerId: null,
    answers: { mcq: {}, tf: {}, fill: {}, match: {}, essay: {} },
    result: null,
};

function qzReset() {
    if (QZ_STATE.timerId) { clearInterval(QZ_STATE.timerId); QZ_STATE.timerId = null; }
    QZ_STATE.started = false;
    QZ_STATE.submitted = false;
    QZ_STATE.endsAt = 0;
    QZ_STATE.answers = { mcq: {}, tf: {}, fill: {}, match: {}, essay: {} };
    QZ_STATE.result = null;
}

function qzLeft() {
    if (!QZ_STATE.started) return QUIZ.minutes * 60;
    return Math.max(0, Math.round((QZ_STATE.endsAt - Date.now()) / 1000));
}

function qzClock(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}

/* ---------- الواجهة ---------- */

const QZ_LET = ['أ', 'ب', 'ج', 'د'];

function qzHead() {
    const left = qzLeft();
    const cls = left <= 300 ? ' qz-timer-low' : '';
    return '<div class="qz-head">' +
        '<div class="qz-title">' + qzEsc(QUIZ.title) + '</div>' +
        '<div class="qz-sub">' + qzEsc(QUIZ.sub) + ' · ' + QUIZ.minutes + ' دقيقة</div>' +
        '<div class="qz-clock' + cls + '" id="qz-timer">' + qzClock(left) + '</div>' +
        '</div>';
}

function qzEsc(text) {
    return String(text === null || text === undefined ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function qzIntro() {
    return '<div class="qz-card">' + qzHead() +
        '<p class="qz-lead">الامتحان ٣٠ دقيقة، والوقت بيبدأ أول ما تضغط «ابدأ الامتحان». أول ما تضغط «تسليم» الامتحان بيخلص وتشوف درجتك على طول.</p>' +
        '<p class="qz-note">الدرجة بتتحسب أوتوماتيك على الاختيار من متعدد وصواب وخطأ وأكمل والتوصيل (٢٦ درجة). الأسئلة المقالية (٢٤ درجة) بتتصحح بمقارنة إجابتك بنموذج الإجابة اللي بيظهر بعد التسليم.</p>' +
        '<button class="btn" id="qz-start">ابدأ الامتحان</button>' +
        '</div>';
}

function qzForm() {
    let html = '<div class="qz-card">' + qzHead();
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الأول: اختر الإجابة الصحيحة <span>(١٠ درجات)</span></div>';
    QUIZ.mcq.forEach((item, i) => {
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div><div class="qz-opts">';
        item.opts.forEach((opt, j) => {
            const picked = QZ_STATE.answers.mcq[i] === j ? ' checked' : '';
            html += '<label class="qz-opt"><input type="radio" name="mcq-' + i + '" data-qz="mcq" data-i="' + i + '" value="' + j + '"' + picked + ' /> <span>' + QZ_LET[j] + ') ' + qzEsc(opt) + '</span></label>';
        });
        html += '</div></div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الثاني: اكتب (صح) أو (خطأ) <span>(٦ درجات)</span></div>';
    QUIZ.tf.forEach((item, i) => {
        const given = QZ_STATE.answers.tf[i];
        const yes = qzHas(given) && qzBool(given) ? ' checked' : '';
        const no = qzHas(given) && !qzBool(given) ? ' checked' : '';
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div><div class="qz-opts qz-opts-row">' +
            '<label class="qz-opt"><input type="radio" name="tf-' + i + '" data-qz="tf" data-i="' + i + '" value="1"' + yes + ' /> <span>صح</span></label>' +
            '<label class="qz-opt"><input type="radio" name="tf-' + i + '" data-qz="tf" data-i="' + i + '" value="0"' + no + ' /> <span>خطأ</span></label>' +
            '</div></div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الثالث: أكمل ما يلي <span>(٥ درجات)</span></div>';
    QUIZ.fill.forEach((item, i) => {
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' +
            '<input class="qz-input" type="text" data-qz="fill" data-i="' + i + '" placeholder="اكتب الإجابة" value="' + qzEsc(QZ_STATE.answers.fill[i] || '') + '" /></div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الرابع: صِل العمود (أ) بما يناسبه من العمود (ب) <span>(٥ درجات)</span></div>';
    const opts = QUIZ.match.map((m, i) => '<option value="' + i + '">' + qzEsc(m.b) + '</option>').join('');
    const pick = (i) => (QZ_STATE.answers.match[i] === undefined ? '' : String(QZ_STATE.answers.match[i]));
    QUIZ.match.forEach((item, i) => {
        const chosen = pick(i);
        const sel = (v) => (chosen === String(v) ? ' selected' : '');
        html += '<div class="qz-q qz-match"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.a) + '</div>' +
            '<select class="qz-select" data-qz="match" data-i="' + i + '"><option value="">اختار من العمود (ب)</option>' +
            QUIZ.match.map((m, j) => '<option value="' + j + '"' + sel(j) + '>' + qzEsc(m.b) + '</option>').join('') + '</select></div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">السؤال الخامس: أجب عن الأسئلة الآتية <span>(٢٤ درجة)</span></div>';
    QUIZ.essay.forEach((item, i) => {
        html += '<div class="qz-q"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' +
            '<textarea class="qz-input qz-textarea" rows="3" data-qz="essay" data-i="' + i + '" placeholder="اكتب إجابتك">' + qzEsc(QZ_STATE.answers.essay[i] || '') + '</textarea></div>';
    });
    html += '</div>';
    html += '<button class="btn" id="qz-submit">تسليم الامتحان</button>' +
        '<p class="qz-note">لو الوقت خلص، الامتحان بيتسلّم لوحده.</p>';
    html += '</div>';
    return html;
}

function qzResult() {
    const r = QZ_STATE.result;
    const a = QZ_STATE.answers;
    let html = '<div class="qz-card">' +
        '<div class="qz-done">خلص الامتحان</div>' +
        '<div class="qz-score">' + r.auto + ' من ' + r.max + '</div>' +
        '<div class="qz-sub">الاختيار ' + r.mcq + '/' + QUIZ.mcq.length + ' · صح وخطأ ' + r.tf + '/' + QUIZ.tf.length + ' · أكمل ' + r.fill + '/' + QUIZ.fill.length + ' · التوصيل ' + r.match + '/' + QUIZ.match.length + '</div>' +
        '<p class="qz-note">الأسئلة المقالية (٢٤ درجة) مش بتتحسب أوتوماتيك — قارن إجابتك بنموذج الإجابة اللي تحت.</p>';
    html += '<div class="qz-sec"><div class="qz-sec-title">تصحيح الاختيار من متعدد</div>';
    QUIZ.mcq.forEach((item, i) => {
        const ok = a.mcq[i] === item.ans;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' الإجابة: ' + QZ_LET[item.ans] + ') ' + qzEsc(item.opts[item.ans]) + '</div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">تصحيح صح وخطأ</div>';
    QUIZ.tf.forEach((item, i) => {
        const ok = qzHas(a.tf[i]) && qzBool(a.tf[i]) === item.ans;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' الإجابة: ' + (item.ans ? 'صح' : 'خطأ') + '</div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">تصحيح أكمل</div>';
    QUIZ.fill.forEach((item, i) => {
        const given = qzNorm(a.fill[i]);
        const ok = given !== '' && item.accept.some((word) => qzNorm(word) === given);
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' الإجابة: ' + qzEsc(item.ans) + (given !== '' && !ok ? ' <span class="qz-yours">(كتبت: ' + qzEsc(a.fill[i]) + ')</span>' : '') + '</div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">تصحيح التوصيل</div>';
    QUIZ.match.forEach((item, i) => {
        const ok = a.match[i] === i;
        html += '<div class="qz-ans ' + (ok ? 'ok' : 'bad') + '">' + (i + 1) + '- ' + (ok ? '✓' : '✗') + ' ' + qzEsc(item.a) + ' ← ' + qzEsc(item.b) + '</div>';
    });
    html += '</div>';
    html += '<div class="qz-sec"><div class="qz-sec-title">نموذج إجابة الأسئلة المقالية</div>';
    QUIZ.essay.forEach((item, i) => {
        html += '<div class="qz-essay"><div class="qz-qtext">' + (i + 1) + '- ' + qzEsc(item.q) + '</div>' +
            (a.essay[i] ? '<div class="qz-yours">إجابتك: ' + qzEsc(a.essay[i]) + '</div>' : '') +
            '<div class="qz-model">النموذج: ' + qzEsc(item.model) + '</div></div>';
    });
    html += '</div>';
    html += '<button class="btn ghost" id="qz-again">امتحن تاني</button></div>';
    return html;
}

function qzHtml() {
    if (QZ_STATE.submitted) return qzResult();
    if (!QZ_STATE.started) return qzIntro();
    return qzForm();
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
    QZ_STATE.result = qzScore(QZ_STATE.answers);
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
            QZ_STATE.endsAt = Date.now() + QUIZ.minutes * 60 * 1000;
            if (QZ_STATE.timerId) clearInterval(QZ_STATE.timerId);
            QZ_STATE.timerId = setInterval(qzTick, 1000);
            qzPaint();
        });
    }
    const submit = document.getElementById('qz-submit');
    if (submit) submit.addEventListener('click', () => qzSubmit());
    const again = document.getElementById('qz-again');
    if (again) {
        again.addEventListener('click', () => {
            qzReset();
            qzPaint();
        });
    }
    document.querySelectorAll('#qz [data-qz]').forEach((field) => {
        const kind = field.getAttribute('data-qz');
        const index = Number(field.getAttribute('data-i'));
        const handler = () => {
            if (kind === 'mcq') QZ_STATE.answers.mcq[index] = Number(field.value);
            else if (kind === 'tf') QZ_STATE.answers.tf[index] = Number(field.value);
            else if (kind === 'fill') QZ_STATE.answers.fill[index] = field.value;
            else if (kind === 'match') QZ_STATE.answers.match[index] = field.value === '' ? -1 : Number(field.value);
            else if (kind === 'essay') QZ_STATE.answers.essay[index] = field.value;
        };
        field.addEventListener('change', handler);
        if (kind === 'fill' || kind === 'essay') field.addEventListener('input', handler);
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUIZ: QUIZ, qzNorm: qzNorm, qzScore: qzScore };
}
