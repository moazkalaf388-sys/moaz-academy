/* Moaz Academy — نسخة مستقلة تعمل على أي استضافة ثابتة (GitHub Pages وغيرها) */

const CONFIG = {
    name: 'Moaz Academy',
    subtitle: 'أكاديمية معاذ للبرمجة',
    code: '12946M1',
    ownerCode: 'MOAZ2027',
    contentEditUrl: 'https://github.com/moazkalaf388-sys/moaz-academy/edit/main/content.json',
    teacher: ['20', '102', '302', '62', '15'].join(''),
    formKey: '614b3e0c-144e-4152-b758-902901a55304',
    formEndpoint: 'https://api.web3forms.com/submit',
    siteUrl: location.origin + location.pathname,
};

const GRADES = [
    { key: 'p1', label: 'أولى إعدادي' },
    { key: 'p2', label: 'تانية إعدادي' },
    { key: 'p3', label: 'تالتة إعدادي' },
    { key: 's1', label: 'أولى ثانوي' },
];

const SECTIONS = [
    { key: 'lessons', label: 'دروس', empty: 'لسه مفيش دروس في الصف ده.' },
    { key: 'homework', label: 'واجب', empty: 'لسه مفيش واجب في الصف ده.' },
    { key: 'activities', label: 'أنشطة', empty: 'لسه مفيش أنشطة في الصف ده.' },
    { key: 'questions', label: 'أسئلة عامة', empty: 'لسه مفيش أسئلة في الصف ده.' },
    { key: 'reviews', label: 'المراجعات', empty: 'لسه مفيش مراجعات في الصف ده.' },
    { key: 'exam', label: 'امتحان', empty: 'لسه مفيش امتحانات في الصف ده.' },
];

const K = {
    student: 'ma.student',
    progress: 'ma.progress',
    content: 'ma.content',
    grade: 'ma.grade',
};

const store = {
    get(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* التخزين مش متاح */
        }
    },
    del(key) {
        try {
            localStorage.removeItem(key);
        } catch {
            /* تجاهل */
        }
    },
};

const state = {
    prefill: null,
    rows: [],
    student: null,
    grade: store.get(K.grade, 'p1'),
    section: 'lessons',
    view: 'app',
    sendState: 'idle',
    ownerUnlocked: false,
    error: '',
    notice: '',
};

const $app = document.getElementById('app');

function esc(text) {
    return String(text === null || text === undefined ? '' : text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function digits(value) {
    return String(value || '').replace(/[^0-9]/g, '');
}

function wa(text) {
    return 'https://wa.me/' + CONFIG.teacher + '?text=' + encodeURIComponent(text);
}

// لينك صورة من جوجل درايف بيتحول للشكل اللي بيعرض جوه <img>.
function imageUrl(raw) {
    const url = String(raw || '').trim();
    if (url === '') return '';
    const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=|thumbnail\?id=)([A-Za-z0-9_-]{10,})/);
    if (drive) return 'https://drive.google.com/thumbnail?id=' + drive[1] + '&sz=w1200';
    return url;
}

function studentLink(student) {
    const base = CONFIG.siteUrl.split('?')[0].split('#')[0];
    return base + '?student=' + student.phone;
}

function gradeLabel(key) {
    const found = GRADES.find((g) => g.key === key);
    return found ? found.label : key;
}

function sectionLabel(key) {
    const found = SECTIONS.find((s) => s.key === key);
    return found ? found.label : key;
}

/* ---------- محتوى ---------- */

async function loadContent() {
    let baked = [];
    try {
        const response = await fetch('content.json', { cache: 'no-store' });
        if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data)) baked = data;
            else if (data && Array.isArray(data.rows)) baked = data.rows;
        }
    } catch {
        baked = [];
    }
    const local = store.get(K.content, null);
    state.rows = Array.isArray(local) ? local : baked;
}

// مذكرات المراجعة بتتحمّل من ملف لوحده، وبعد ما الطالب يدخل المنصة بس.
// مش موجودة في content.json ولا في الصفحة، وممنوع الزحف عليها في robots.txt.
let libraryLoaded = false;
let libraryPromise = null;

async function loadLibrary() {
    if (libraryLoaded) return;
    if (libraryPromise === null) {
        libraryPromise = (async () => {
            try {
                const response = await fetch('library/notebooks.json', { cache: 'no-store' });
                if (!response.ok) return;
                const data = await response.json();
                const rows = Array.isArray(data) ? data : (data && Array.isArray(data.rows) ? data.rows : []);
                const marked = rows.map((row) => Object.assign({}, row, { _library: true }));
                state.rows = state.rows.concat(marked.filter((row) => !state.rows.some((existing) => existing.title === row.title && existing.grade === row.grade)));
                libraryLoaded = true;
            } catch {
                libraryPromise = null;
            }
        })();
    }
    await libraryPromise;
}

function rowsFor(grade, section) {
    return state.rows.filter((row) => row.grade === grade && row.section === section);
}

/* ---------- عرض ---------- */

function render() {
    if (!state.student) {
        $app.innerHTML = renderGate();
        bindGate();
        return;
    }
    if (state.view === 'welcome') {
        $app.innerHTML = renderWelcome();
        bindWelcome();
        return;
    }
    if (state.view === 'owner') {
        void loadLibrary().then(() => {
            if (state.view === 'owner') {
                $app.innerHTML = renderOwner();
                bindOwner();
            }
        });
        $app.innerHTML = renderOwner();
        bindOwner();
        return;
    }
    $app.innerHTML = renderApp();
    bindApp();
    if (!libraryLoaded) {
        void loadLibrary().then(() => {
            if (state.student && state.view === 'app') render();
        });
    }
}

function brandBlock() {
    return (
        '<div class="brand">' +
        '<div class="mark" aria-hidden="true">م</div>' +
        '<div class="brand-text">' +
        '<span class="brand-name">' + esc(CONFIG.name) + '</span>' +
        '<span class="brand-sub">' + esc(CONFIG.subtitle) + '</span>' +
        '</div></div>'
    );
}

function renderGate() {
    if (state.student) return '';
    return (
        '<div class="wrap gate">' +
        brandBlock() +
        '<h1>تسجيل الدخول</h1>' +
        '<p class="lead">اكتب اسمك ورقم تليفونك، وحط كود الدخول اللي خدته من مستر معاذ.</p>' +
        '<form id="gate-form" novalidate>' +
        '<div class="field"><label for="f-name">الاسم</label><input id="f-name" name="name" autocomplete="name" value="' + esc(state.prefill && state.prefill.name ? state.prefill.name : '') + '" /></div>' +
        '<div class="field"><label for="f-phone">رقم التليفون</label><input id="f-phone" name="phone" inputmode="tel" autocomplete="tel" value="' + esc(state.prefill && state.prefill.phone ? state.prefill.phone : '') + '" /></div>' +
        '<div class="field"><label for="f-code">كود الدخول</label><input id="f-code" name="code" autocapitalize="characters" /></div>' +
        (state.error ? '<p class="msg bad">' + esc(state.error) + '</p>' : '') +
        '<button class="btn" type="submit" id="gate-submit">' +
        (state.sendState === 'sending' ? 'بنسجل بياناتك…' : 'تسجيل ودخول') +
        '</button>' +
        '</form>' +
        (state.sendState === 'sending' ? '<p class="msg wait">بنسجل بياناتك عند مستر معاذ، ثانية واحدة…</p>' : '') +
        '<p class="note">معندكش كود؟ <a href="' + wa('السلام عليكم يا مستر معاذ، عايز كود الدخول لمنصة البرمجة.') + '" target="_blank" rel="noreferrer">اطلبه من مستر معاذ على واتساب</a>.<br />أول ما تدخل، اسمك ورقمك بيوصلوا لمستر معاذ على طول.</p>' +
        '</div>'
    );
}

function renderWelcome() {
    const student = state.student;
    const link = studentLink(student);
    const done = state.sendState === 'done';
    return (
        '<div class="wrap gate welcome">' +
        brandBlock() +
        '<h1>أهلاً بيك يا ' + esc(student.name) + '</h1>' +
        '<p class="lead">اتعلم برمجة خطوة بخطوة وابدأ من أول مستوى. أي حاجة مش فاهمها، ابعتلي على واتساب وأنا معاك.</p>' +
        (state.sendState === 'sending' ? '<p class="msg wait">بنسجل بياناتك عند مستر معاذ، ثانية واحدة…</p>' : '') +
        (done ? '<p class="msg ok">تم التسجيل ✓ اسمك ورقمك وصلوا لمستر معاذ.</p>' : '') +
        (state.sendState === 'failed'
            ? '<p class="msg bad">التسجيل مش راضي يوصل. جرب تاني، أو ابعت رسالتك على واتساب تحت.</p>'
            : '') +
        (state.sendState === 'failed'
            ? '<button class="btn" id="retry">جرب التسجيل تاني</button>'
            : '') +
        '<div style="height:10px"></div>' +
        '<button class="btn" id="enter" ' + (done ? '' : 'disabled') + '>ادخل المنصة</button>' +
        '<div class="linkcard">' +
        '<p class="t">احفظ لينك الدخول بتاعك</p>' +
        '<p class="s">لو قفلت المنصة ورجعت تاني من نفس الجهاز، هيدخلك على طول. ولو فتحت اللينك ده من موبايل تاني، هيفتحلك صفحة الدخول واسمك ورقمك جاهزين، وتكتب كود الدخول بس.</p>' +
        '<code id="mylink">' + esc(link) + '</code>' +
        '<div class="row">' +
        '<button class="btn plain" id="copy">انسخ اللينك</button>' +
        '<a class="wa" href="' + wa('لينك الدخول بتاعك على Moaz Academy:\n' + link) + '" target="_blank" rel="noreferrer">ابعته لنفسك على واتساب</a>' +
        '</div></div>' +
        '<p class="note"><a href="' + wa('السلام عليكم يا مستر معاذ، أنا ' + student.name + ' وسجلت على المنصة.') + '" target="_blank" rel="noreferrer">كلم مستر معاذ على واتساب</a></p>' +
        '</div>'
    );
}

function topbar() {
    return (
        '<div class="topbar"><div class="inner">' +
        '<div class="mark" aria-hidden="true">م</div>' +
        '<div class="brand-text"><span class="brand-name">' + esc(CONFIG.name) + '</span>' +
        '<span class="brand-sub">' + esc(CONFIG.subtitle) + '</span></div>' +
        '<div class="spacer"></div>' +
        '<button class="iconbtn" id="switch-student">' + esc((state.student && state.student.name) || 'طالب') + '</button>' +
        '</div></div>'
    );
}

function renderApp() {
    const grade = state.grade;
    const section = state.section;
    const rows = rowsFor(grade, section);
    let body;
    if (section === 'lessons') body = renderLessons(rows);
    else if (section === 'exam') body = '<div id="qz">' + (typeof qzHtml === 'function' ? qzHtml() : '') + '</div>' + rows.map((row) => renderRow(row)).join('');
    else if (rows.length === 0) body = '<div class="empty">' + esc((SECTIONS.find((s) => s.key === section) || {}).empty || '') + '</div>';
    else body = rows.map((row) => renderRow(row)).join('');

    return (
        topbar() +
        '<div class="wrap">' +
        '<div class="hero"><h1>أهلاً يا ' + esc(state.student.name) + '</h1>' +
        '<p>اختار صفك، وبعدها اختار القسم اللي عايزه.</p></div>' +
        '<a class="ask" href="' + wa('السلام عليكم يا مستر معاذ، عندي سؤال في البرمجة:\n') + '" target="_blank" rel="noreferrer">' +
        '<span><span class="t">اسأل المدرس</span><br /><span class="s">اتكلم معايا على واتساب في أي وقت</span></span>' +
        '<span class="arrow">‹</span></a>' +
        '<div class="label">اختار صفك</div>' +
        '<div class="grades">' +
        GRADES.map(
            (g) =>
                '<button class="grade" data-grade="' + g.key + '" aria-pressed="' + (g.key === grade) + '">' +
                '<span class="g">' + esc(g.label) + '</span>' +
                '<span class="m">' + (state.rows.some((row) => row.grade === g.key) ? 'فيه محتوى' : 'لسه فاضي') + '</span>' +
                '</button>'
        ).join('') +
        '</div>' +
        '<div class="label">اختار القسم</div>' +
        '<div class="chips">' +
        SECTIONS.map(
            (s) =>
                '<button class="chip" data-section="' + s.key + '" aria-pressed="' + (s.key === section) + '">' + esc(s.label) + '</button>'
        ).join('') +
        '</div>' +
        '<div class="label">' + esc(gradeLabel(grade)) + ' · ' + esc(sectionLabel(section)) + '</div>' +
        body +
        '<div class="foot">' + esc(CONFIG.name) + ' — ' + esc(CONFIG.subtitle) +
        '<br /><button id="owner-link">لوحة التحكم</button></div>' +
        '</div>'
    );
}

function renderRow(row) {
    const body = row.body ? '<p>' + esc(row.body) + '</p>' : '';
    const image = row.image
        ? '<img class="shot" src="' + esc(imageUrl(row.image)) + '" alt="' + esc(row.title) + '" loading="lazy" />'
        : '';
    const link = row.url
        ? '<a class="open" href="' + esc(row.url) + '" target="_blank" rel="noreferrer">افتح من هنا ‹</a>'
        : '';
    return '<div class="card"><h3>' + esc(row.title) + '</h3>' + image + body + link + '</div>';
}

function lessonKey(row) {
    return row.id || row.title;
}

function doneMap() {
    return store.get(K.progress, {});
}

function isDone(row) {
    const map = doneMap();
    return Array.isArray(map[row.grade]) && map[row.grade].indexOf(lessonKey(row)) !== -1;
}

function toggleDone(row) {
    const map = doneMap();
    const list = Array.isArray(map[row.grade]) ? map[row.grade].slice() : [];
    const index = list.indexOf(lessonKey(row));
    if (index === -1) list.push(lessonKey(row));
    else list.splice(index, 1);
    map[row.grade] = list;
    store.set(K.progress, map);
    render();
}

function renderLessons(rows) {
    if (rows.length === 0) return '<div class="empty">لسه مفيش دروس في الصف ده.</div>';
    const sorted = rows.slice().sort((a, b) => (a.level || 1) - (b.level || 1));
    const doneCount = sorted.filter((row) => isDone(row)).length;
    const pct = Math.round((doneCount / sorted.length) * 100);
    let html =
        '<div class="progress"><span>' + doneCount + ' من ' + sorted.length + '</span>' +
        '<span class="bar"><i style="width:' + pct + '%"></i></span><span>' + pct + '%</span></div>';
    let currentLevel = null;
    sorted.forEach((row, index) => {
        const level = row.level || 1;
        if (level !== currentLevel) {
            currentLevel = level;
            html +=
                '<div class="level"><span class="n">' + level + '</span><span class="l">المستوى ' + level + '</span><span class="line"></span></div>';
        }
        const done = isDone(row);
        const previous = index === 0 ? null : sorted[index - 1];
        const locked = previous !== null && !isDone(previous) && !done;
        html +=
            '<div class="lesson ' + (done ? 'done ' : '') + (locked ? 'locked' : '') + '">' +
            '<div class="dot">' + (done ? '✓' : locked ? '🔒' : index + 1) + '</div>' +
            '<div class="body"><div class="t">' + esc(row.title) + '</div>' +
            (row.image ? '<img class="shot" src="' + esc(imageUrl(row.image)) + '" alt="" loading="lazy" />' : '') +
            (row.body ? '<div class="d">' + esc(row.body) + '</div>' : '') +
            '<div class="acts">' +
            (row.url && !locked ? '<a href="' + esc(row.url) + '" target="_blank" rel="noreferrer">شغل الدرس</a>' : '') +
            (locked ? '<span class="d">خلّص اللي قبله الأول</span>' : '') +
            (!locked ? '<button data-done="' + esc(lessonKey(row)) + '">' + (done ? 'رجّع مش متخلّص' : 'علّمه متخلّص') + '</button>' : '') +
            '</div></div></div>';
    });
    return html;
}

/* ---------- لوحة التحكم ---------- */

function renderOwner() {
    const rows = state.rows;
    return (
        topbar() +
        '<div class="wrap">' +
        '<div class="owner-head"><h2>لوحة التحكم</h2><div class="spacer"></div>' +
        '<button class="iconbtn" id="owner-back">رجوع للمنصة</button></div>' +
        '<p class="note">مذكرات المراجعة مش هنا: ليها ملف لوحدها بيتحمّل بعد الدخول، وبتظهر في قسم المراجعات بس.</p>' +
        '<p class="note">أي إضافة هنا بتتخزن على الجهاز ده الأول، وبتظهر لك على طول. عشان توصل لكل الطلبة، استخدم الزرار اللي تحت: انسخ المحتوى، والصقه في ملف المحتوى على جيت هاب، واضغط Commit changes.</p>' +
        '<div class="field"><label>الصف</label><select id="o-grade">' +
        GRADES.map((g) => '<option value="' + g.key + '">' + esc(g.label) + '</option>').join('') +
        '</select></div>' +
        '<div class="field"><label>القسم</label><select id="o-section">' +
        SECTIONS.map((s) => '<option value="' + s.key + '">' + esc(s.label) + '</option>').join('') +
        '</select></div>' +
        '<div class="field"><label>العنوان</label><input id="o-title" /></div>' +
        '<div class="field"><label>الكلام (اختياري)</label><textarea id="o-body" rows="3"></textarea></div>' +
        '<div class="field"><label>اللينك (اختياري)</label><input id="o-url" dir="ltr" /></div>' +
        '<div class="field"><label>صورة (لينك، اختياري)</label><input id="o-image" dir="ltr" placeholder="https://drive.google.com/file/d/..." /></div>' +
        '<div class="field"><label>المستوى (للدروس بس)</label><input id="o-level" inputmode="numeric" value="1" /></div>' +
        '<button class="btn" id="o-add">أضف</button>' +
        (state.notice ? '<p class="msg ok">' + esc(state.notice) + '</p>' : '') +
        '<div class="label">كل المحتوى (' + rows.length + ')</div>' +
        (rows.length === 0
            ? '<div class="empty">مفيش محتوى لسه.</div>'
            : rows
                  .map(
                      (row, index) =>
                          '<div class="rowcard"><div class="meta">' + esc(gradeLabel(row.grade)) + ' · ' + esc(sectionLabel(row.section)) +
                          (row.level ? ' · مستوى ' + esc(row.level) : '') + '</div>' +
                          '<div class="t">' + esc(row.title) + '</div>' +
                          (row.url ? '<div class="u">' + esc(row.url) + '</div>' : '') +
                          '<button class="del" data-remove="' + index + '">امسح</button></div>'
                  )
                  .join('')) +
        '<div class="label">صدّر المحتوى</div>' +
        '<p class="note">عشان الإضافات توصل لكل الطلبة: اضغط "انسخ المحتوى"، افتح ملف المحتوى على جيت هاب من اللينك تحت، امسح اللي جواه والصق اللي نسخته، واضغط Commit changes. الموقع بيتحدث لوحده في دقيقة تقريبًا.</p>' +
        '<textarea class="json" id="o-json">' + esc(JSON.stringify({ rows: state.rows.filter((row) => !row._library) }, null, 2)) + '</textarea>' +
        '<div style="height:8px"></div>' +
        '<button class="btn ghost" id="o-copy">انسخ المحتوى</button>' +
        '<div style="height:8px"></div>' +
        '<a class="btn plain" style="display:block;text-align:center;text-decoration:none;padding:15px 18px" href="' + esc(CONFIG.contentEditUrl) + '" target="_blank" rel="noreferrer">افتح ملف المحتوى على جيت هاب</a>' +
        '<div style="height:8px"></div>' +
        '<button class="btn plain" id="o-reset">رجّع المحتوى الأصلي</button>' +
        '</div>'
    );
}

/* ---------- ربط الأحداث ---------- */

function bindGate() {
    const form = document.getElementById('gate-form');
    if (!form) return;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = document.getElementById('f-name').value.trim();
        const phone = digits(document.getElementById('f-phone').value);
        const code = document.getElementById('f-code').value.trim().toUpperCase().replace(/[\s-]/g, '');
        if (name.length < 3) {
            state.error = 'اكتب اسمك بالكامل.';
            render();
            return;
        }
        if (phone.length < 10) {
            state.error = 'اكتب رقم تليفون صحيح.';
            render();
            return;
        }
        if (code !== CONFIG.code) {
            state.error = 'الكود مش صح. اطلب الكود من مستر معاذ.';
            render();
            return;
        }
        state.error = '';
        register({ name: name, phone: phone });
    });
}

async function register(student) {
    state.sendState = 'sending';
    state.student = student;
    state.view = 'welcome';
    render();
    const ok = await postRegistration(student);
    state.sendState = ok ? 'done' : 'failed';
    if (ok) {
        store.set(K.student, { name: student.name, phone: student.phone, sent: true });
    }
    render();
}

async function postRegistration(student) {
    try {
        const response = await fetch(CONFIG.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: CONFIG.formKey,
                subject: 'تسجيل جديد على Moaz Academy — ' + student.name,
                name: student.name,
                phone: student.phone,
                message: 'اسم: ' + student.name + '\nرقم التليفون: ' + student.phone + '\nالوقت: ' + new Date().toLocaleString('ar-EG'),
                from_name: 'Moaz Academy',
            }),
        });
        if (!response.ok) return false;
        const data = await response.json();
        return data !== null && typeof data === 'object' && data.success === true;
    } catch {
        return false;
    }
}

function bindWelcome() {
    const enter = document.getElementById('enter');
    if (enter) {
        enter.addEventListener('click', () => {
            store.set(K.student, { name: state.student.name, phone: state.student.phone, sent: true });
            state.view = 'app';
            render();
        });
    }
    const retry = document.getElementById('retry');
    if (retry) {
        retry.addEventListener('click', () => register(state.student));
    }
    const copy = document.getElementById('copy');
    if (copy) {
        copy.addEventListener('click', async () => {
            const text = document.getElementById('mylink').textContent;
            try {
                await navigator.clipboard.writeText(text);
                copy.textContent = 'اتنسخ ✓';
            } catch {
                copy.textContent = 'حدد اللينك وانسخه';
            }
        });
    }
}

function bindApp() {
    if (typeof qzBind === 'function' && document.getElementById('qz')) qzBind();
    document.querySelectorAll('[data-grade]').forEach((button) => {
        button.addEventListener('click', () => {
            state.grade = button.getAttribute('data-grade');
            store.set(K.grade, state.grade);
            render();
        });
    });
    const activeChip = document.querySelector('.chip[aria-pressed="true"]');
    if (activeChip && activeChip.scrollIntoView) {
        try {
            activeChip.scrollIntoView({ inline: 'center', block: 'nearest' });
        } catch {
            /* المتصفح مش بيدعم الخيارات دي */
        }
    }
    document.querySelectorAll('[data-section]').forEach((button) => {
        button.addEventListener('click', () => {
            state.section = button.getAttribute('data-section');
            render();
        });
    });
    document.querySelectorAll('[data-done]').forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.getAttribute('data-done');
            const row = state.rows.find((item) => String(lessonKey(item)) === key && item.grade === state.grade);
            if (row) toggleDone(row);
        });
    });
    const switchButton = document.getElementById('switch-student');
    if (switchButton) {
        switchButton.addEventListener('click', () => {
            const sure = window.confirm('تسجيل الخروج من المنصة على الجهاز ده؟');
            if (!sure) return;
            store.del(K.student);
            state.student = null;
            state.view = 'app';
            state.sendState = 'idle';
            render();
        });
    }
    const ownerLink = document.getElementById('owner-link');
    if (ownerLink) {
        ownerLink.addEventListener('click', () => {
            const code = window.prompt('كود المدرس');
            if (code === null) return;
            if (code.trim().toUpperCase().replace(/[\s-]/g, '') !== CONFIG.ownerCode) {
                window.alert('الكود مش صح.');
                return;
            }
            state.ownerUnlocked = true;
            state.view = 'owner';
            render();
        });
    }
}

function bindOwner() {
    document.getElementById('owner-back').addEventListener('click', () => {
        state.view = 'app';
        render();
    });
    document.getElementById('o-add').addEventListener('click', () => {
        const title = document.getElementById('o-title').value.trim();
        if (title === '') {
            state.notice = '';
            window.alert('اكتب عنوان الأول.');
            return;
        }
        const row = {
            grade: document.getElementById('o-grade').value,
            section: document.getElementById('o-section').value,
            title: title,
            body: document.getElementById('o-body').value.trim(),
            url: document.getElementById('o-url').value.trim(),
            image: document.getElementById('o-image').value.trim(),
        };
        const level = parseInt(document.getElementById('o-level').value, 10);
        if (row.section === 'lessons' && !Number.isNaN(level)) row.level = level;
        state.rows = state.rows.concat([row]);
        store.set(K.content, state.rows);
        state.notice = 'اتضاف: ' + title;
        render();
    });
    document.querySelectorAll('[data-remove]').forEach((button) => {
        button.addEventListener('click', () => {
            const index = parseInt(button.getAttribute('data-remove'), 10);
            if (Number.isNaN(index)) return;
            if (!window.confirm('تمسح "' + state.rows[index].title + '"؟')) return;
            state.rows = state.rows.filter((_, position) => position !== index);
            store.set(K.content, state.rows);
            state.notice = 'اتمسح.';
            render();
        });
    });
    document.getElementById('o-copy').addEventListener('click', async () => {
        const text = document.getElementById('o-json').value;
        try {
            await navigator.clipboard.writeText(text);
            state.notice = 'اتنسخ. ابعته للمستر.';
        } catch {
            state.notice = 'حدد الكلام وانسخه بإيدك.';
        }
        render();
    });
    document.getElementById('o-reset').addEventListener('click', async () => {
        if (!window.confirm('ترجّع المحتوى الأصلي وتمسح كل الإضافات المحلية؟')) return;
        store.del(K.content);
        await loadContent();
        state.notice = 'رجّع المحتوى الأصلي.';
        render();
    });
}

/* ---------- البدء ---------- */

function readLinkStudent() {
    const params = new URLSearchParams(location.search);
    const phone = digits(params.get('student'));
    if (phone.length < 10) return null;
    const name = (params.get('name') || '').trim();
    return { name: name || 'طالب', phone: phone };
}

async function start() {
    await loadContent();
    // لينك الطالب بقى بيفتح صفحة التسجيل وبيحط اسمه ورقمه جاهزين بس، ومش بيدخل من غير كود الدخول.
    const fromLink = readLinkStudent();
    if (fromLink) state.prefill = fromLink;
    const saved = store.get(K.student, null);
    if (saved && saved.name && saved.phone) {
        state.student = saved;
        state.sendState = 'done';
        state.view = 'app';
    }
    render();
}

start();
