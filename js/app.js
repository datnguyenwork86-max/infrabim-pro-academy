// InfraBIM Pro Academy v2.5 — Main Application Controller
// Supports 6 Courses · 76 Lessons · Public Landing + 6-Course Free Preview · 228 Balanced Quizzes · Scroll-Safe SVG Lightbox · Salted SHA-256 Local Auth / Firebase Cloud

const DEFAULT_FIREBASE_CONFIG = { apiKey: "", authDomain: "", projectId: "", appId: "" };
const AUTH_SALT = 'InfraBIM_v25_AuthSalt_2026';

// Pure-JS SHA-256 (works identically on https://, http://localhost, and file:// without Secure Context)
function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const k = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bitLen = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(padLen);
    buf.set(bytes); buf[bytes.length] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(padLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rrot = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < padLen; i += 64) {
        for (let j = 0; j < 16; j++) w[j] = dv.getUint32(i + j * 4, false);
        for (let j = 16; j < 64; j++) {
            const s0 = rrot(w[j-15], 7) ^ rrot(w[j-15], 18) ^ (w[j-15] >>> 3);
            const s1 = rrot(w[j-2], 17) ^ rrot(w[j-2], 19) ^ (w[j-2] >>> 10);
            w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, hh] = h;
        for (let j = 0; j < 64; j++) {
            const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
            const ch = (e & f) ^ (~e & g);
            const t1 = (hh + S1 + ch + k[j] + w[j]) >>> 0;
            const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const t2 = (S0 + maj) >>> 0;
            hh = g; g = f; f = e; e = (d + t1) >>> 0;
            d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        h[0]=(h[0]+a)>>>0; h[1]=(h[1]+b)>>>0; h[2]=(h[2]+c)>>>0; h[3]=(h[3]+d)>>>0;
        h[4]=(h[4]+e)>>>0; h[5]=(h[5]+f)>>>0; h[6]=(h[6]+g)>>>0; h[7]=(h[7]+hh)>>>0;
    }
    return h.map(v => v.toString(16).padStart(8, '0')).join('');
}
function hashPassword(raw) { return sha256Hex(`${AUTH_SALT}:${raw || ''}`); }
function verifyAccountPassword(acc, inputPass) {
    if (!acc) return false;
    if (acc.passHash) return acc.passHash === hashPassword(inputPass);
    return acc.pass === inputPass;
}

function copyToClipboard(text, toastMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).then(() => { if (toastMsg) showToast(toastMsg); }).catch(() => fallbackCopy(text, toastMsg));
    } else {
        fallbackCopy(text, toastMsg);
    }
}
function fallbackCopy(text, toastMsg) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (toastMsg) showToast(toastMsg);
}

function safeGet(key, fallback) {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
}
function safeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

const ALL_COURSE_IDS = ['pyrevit', 'bridge', 'coord', 'building', 'dynamo', 'advanced_infra', 'csharp_api'];
const FREE_PREVIEW_KEYS = ['bridge:2.0', 'bridge:2.1', 'bridge:2.5', 'dynamo:5.1', 'pyrevit:1.0', 'pyrevit:1.1', 'csharp_api:7.1', 'coord:3.1', 'building:4.1', 'advanced_infra:6.1'];

const DEFAULT_ACCOUNTS = [
    { name: 'Admin Đạt Nguyễn', email: 'datnguyenwork86@gmail.com', passHash: '69c0006f1008b55ead84b28ac34b9c6411f960c6a77bb58dbd26332fb7d7ff18', role: 'admin', active: true, expiresAt: '', courses: [...ALL_COURSE_IDS] }
];

let accountsList = safeGet('infrabim_accounts_v4', DEFAULT_ACCOUNTS);
// Migrate any legacy stored plaintext admin record to hashed format
const adminAcc = accountsList.find(a => a.email.toLowerCase() === 'datnguyenwork86@gmail.com');
if (!adminAcc) {
    accountsList.unshift(DEFAULT_ACCOUNTS[0]);
    safeSet('infrabim_accounts_v4', accountsList);
} else {
    let changed = false;
    if ((adminAcc.courses || []).length < ALL_COURSE_IDS.length) { adminAcc.courses = [...ALL_COURSE_IDS]; changed = true; }
    if (adminAcc.pass && !adminAcc.passHash) { adminAcc.passHash = hashPassword(adminAcc.pass); delete adminAcc.pass; changed = true; }
    if (changed) safeSet('infrabim_accounts_v4', accountsList);
}

let fbConfig = safeGet('infrabim_fb_config_v3', DEFAULT_FIREBASE_CONFIG);
let fbReady = false, fbAuth = null, fbDb = null;

let currentUser = safeGet('infrabim_session_v3', null);
let completedSet = [], submissionsMap = {}, qaqcMap = {}, quizMap = {}, notesMap = {}, draftsMap = {}, fileLinksMap = {};
let lastVisited = null;
let customVideosMap = safeGet('infrabim_custom_videos_v3', {});
let darkMode = safeGet('infrabim_dark_v2', false);

let activeCourseId = 'bridge';
let activeLessonId = '2.0';
let libFilter = 'all';
let hubFilter = 'all';
let sidebarFilter = 'all';
let collapsedMods = {};
let bridgeSandboxTab = 'girder';
let activeCareerTrack = 'starter';
let vpTimer = null, vpPlaying = false, vpScene = 0, vpSpeed = 1, vpVoiceOn = true, vpSpeedIdx = 0;
const vpSpeeds = [1, 1.25, 1.5, 0.85];
let svgLightboxZoom = 1;

function lessonKey(cId, lId) { return `${cId}:${lId}`; }
function userDataKey(email) { return `infrabim_udata_v3_${(email || 'guest').toLowerCase()}`; }

function loadUserData(email) {
    const d = safeGet(userDataKey(email || 'guest'), {});
    completedSet = d.done || [];
    submissionsMap = d.subs || {};
    qaqcMap = d.qaqc || {};
    quizMap = d.quiz || {};
    notesMap = d.notes || {};
    draftsMap = d.drafts || {};
    fileLinksMap = d.fileLinks || {};
    lastVisited = d.lastVisited || null;
}

function saveStorage() {
    const emailKey = currentUser ? currentUser.email : 'guest';
    const payload = { done: completedSet, subs: submissionsMap, qaqc: qaqcMap, quiz: quizMap, notes: notesMap, drafts: draftsMap, fileLinks: fileLinksMap, lastVisited };
    safeSet(userDataKey(emailKey), payload);
    if (currentUser && fbReady && fbDb) {
        fbDb.collection('users').doc(currentUser.email.toLowerCase()).set({ progress: payload }, { merge: true }).catch(() => {});
    }
}

function isFreePreviewLesson(courseId, lessonId) {
    return FREE_PREVIEW_KEYS.includes(lessonKey(courseId, lessonId));
}

function getFirstFreeLessonForCourse(courseId) {
    const prefix = `${courseId}:`;
    const found = FREE_PREVIEW_KEYS.find(k => k.startsWith(prefix));
    return found ? found.slice(prefix.length) : null;
}

function hasCourseAccess(courseId) {
    if (!currentUser) return false;
    if (currentUser.role === 'admin') return true;
    return Array.isArray(currentUser.courses) && currentUser.courses.includes(courseId);
}

function canAccessLesson(courseId, lessonId) {
    return hasCourseAccess(courseId) || isFreePreviewLesson(courseId, lessonId);
}

function isAccountExpired(acc) {
    if (!acc || !acc.expiresAt) return false;
    return acc.expiresAt < new Date().toISOString().slice(0, 10);
}

// =============================================================================
// AUTHENTICATION MODAL & FIREBASE CLOUD
// =============================================================================
function loadScriptUrl(src) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
        const s = document.createElement('script'); s.src = src; s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
    });
}

async function initFirebaseIfConfigured() {
    const cfg = fbConfig && fbConfig.apiKey ? fbConfig : DEFAULT_FIREBASE_CONFIG;
    const badge = document.getElementById('auth-mode-badge');
    if (!cfg || !cfg.apiKey || !cfg.projectId) {
        fbReady = false;
        if (badge) { badge.textContent = 'Local Mode'; badge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30'; }
        return false;
    }
    try {
        await loadScriptUrl('https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-app-compat.js');
        await loadScriptUrl('https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-auth-compat.js');
        await loadScriptUrl('https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-firestore-compat.js');
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        fbAuth = firebase.auth(); fbDb = firebase.firestore(); fbReady = true;
        if (badge) { badge.textContent = 'Firebase Cloud'; badge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'; }
        return true;
    } catch (err) { fbReady = false; return false; }
}

function openLoginModal(reasonMsg = '') {
    const gate = document.getElementById('auth-gate');
    const errEl = document.getElementById('login-error');
    const noteEl = document.getElementById('login-reason-banner');
    if (errEl) errEl.classList.add('hidden');
    if (noteEl) {
        if (reasonMsg) { noteEl.textContent = reasonMsg; noteEl.classList.remove('hidden'); }
        else noteEl.classList.add('hidden');
    }
    if (gate) { gate.classList.remove('hidden'); gate.classList.add('flex'); }
    const em = document.getElementById('login-email');
    if (em) setTimeout(() => em.focus(), 80);
}

function closeLoginModal() {
    const gate = document.getElementById('auth-gate');
    if (gate) { gate.classList.add('hidden'); gate.classList.remove('flex'); }
}

async function handleLoginSubmit(e) {
    e.preventDefault();
    const email = (document.getElementById('login-email').value || '').trim().toLowerCase();
    const pass = document.getElementById('login-password').value || '';
    const errEl = document.getElementById('login-error');
    errEl.classList.add('hidden');

    if (fbReady && fbAuth && fbDb) {
        try {
            await fbAuth.signInWithEmailAndPassword(email, pass);
            const snap = await fbDb.collection('users').doc(email).get();
            const profile = snap.exists ? snap.data() : { name: email.split('@')[0], email, role: 'user', active: true, courses: ['bridge'] };
            if (profile.active === false) throw new Error('Tài khoản của bạn đã bị Admin khóa.');
            if (isAccountExpired(profile)) throw new Error('Tài khoản của bạn đã hết hạn sử dụng.');
            currentUser = { ...profile, email };
            if (profile.progress) safeSet(userDataKey(email), profile.progress);
            completeLogin();
        } catch (ex) {
            errEl.textContent = ex.message || 'Đăng nhập Firebase thất bại. Kiểm tra Email/Mật khẩu.';
            errEl.classList.remove('hidden');
        }
        return;
    }

    const acc = accountsList.find(a => a.email.toLowerCase() === email && verifyAccountPassword(a, pass));
    if (!acc) {
        errEl.textContent = 'Sai email hoặc mật khẩu. Vui lòng kiểm tra lại hoặc liên hệ Giảng viên để nhận Link kích hoạt.';
        errEl.classList.remove('hidden');
        return;
    }
    if (!acc.active) { errEl.textContent = 'Tài khoản này đang bị tạm khóa bởi Quản trị viên.'; errEl.classList.remove('hidden'); return; }
    if (isAccountExpired(acc)) { errEl.textContent = `Tài khoản đã hết hạn vào ngày ${acc.expiresAt}. Vui lòng liên hệ Admin để gia hạn.`; errEl.classList.remove('hidden'); return; }
    const { pass: _p, passHash: _ph, ...safeSession } = acc;
    currentUser = { ...safeSession };
    completeLogin();
}

function updateHeroAuthCTA() {
    const ctaTxt = document.getElementById('hero-primary-cta-text');
    if (!ctaTxt) return;
    if (currentUser && currentUser.email) {
        if (lastVisited && lastVisited.c && lastVisited.l && canAccessLesson(lastVisited.c, lastVisited.l)) {
            const c = getCourse(lastVisited.c);
            ctaTxt.textContent = `Tiếp tục học: ${c.shortTitle} · Bài ${lastVisited.l}`;
        } else {
            ctaTxt.textContent = 'Vào học ngay: Khóa 2 · Revit Cầu Đường (Bài 2.0)';
        }
    } else {
        ctaTxt.textContent = 'Học thử Miễn phí 7 Khóa (Mở ngay Bài 2.0)';
    }
}

function openHeroPrimaryAction() {
    if (currentUser && lastVisited && lastVisited.c && lastVisited.l && canAccessLesson(lastVisited.c, lastVisited.l)) {
        enterCourse(lastVisited.c, lastVisited.l, 'lecture');
    } else {
        enterCourse('bridge', '2.0', 'lecture');
    }
}

function updateHeaderAuthUI() {
    const header = document.getElementById('app-header');
    const aiRoot = document.getElementById('ai-tutor-root');
    const admBtn = document.getElementById('gnav-admin');
    const userPill = document.getElementById('user-pill');
    const guestLoginBtn = document.getElementById('guest-login-btn');
    if (header) header.classList.remove('hidden');
    if (aiRoot) aiRoot.classList.remove('hidden');

    if (currentUser && currentUser.email) {
        const initials = (currentUser.name || currentUser.email).split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        document.getElementById('user-avatar').textContent = initials || 'HV';
        document.getElementById('user-name-label').textContent = currentUser.name || currentUser.email;
        if (userPill) userPill.classList.remove('hidden');
        if (guestLoginBtn) guestLoginBtn.classList.add('hidden');
        if (admBtn) admBtn.classList.toggle('hidden', currentUser.role !== 'admin');
    } else {
        if (userPill) userPill.classList.add('hidden');
        if (guestLoginBtn) guestLoginBtn.classList.remove('hidden');
        if (admBtn) admBtn.classList.add('hidden');
    }
    updateHeroAuthCTA();
}

function completeLogin() {
    safeSet('infrabim_session_v3', currentUser);
    loadUserData(currentUser.email);
    closeLoginModal();
    updateHeaderAuthUI();
    openGlobalView('library');
    showToast(`Xin chào, ${currentUser.name}! Đã mở khóa đầy đủ quyền truy cập.`);
}

function logoutUser() {
    if (fbReady && fbAuth) fbAuth.signOut().catch(() => {});
    currentUser = null;
    safeSet('infrabim_session_v3', null);
    loadUserData('guest');
    updateHeaderAuthUI();
    const pw = document.getElementById('login-password'); if (pw) pw.value = '';
    openGlobalView('library');
    showToast('Đã đăng xuất. Bạn vẫn có thể học thử miễn phí 10 bài trải đều đủ 7 khóa.');
}

// =============================================================================
// HELPERS, COUNTS, DARK MODE & GLOBAL SEARCH
// =============================================================================
function getCourse(cId) { return COURSES.find(c => c.id === cId) || COURSES[0]; }
function getModuleTitle(m) { return (m && (m.name || m.title)) || ''; }
function getFlatLessons(course) {
    const arr = [];
    course.modules.forEach((m, mi) => m.lessons.forEach(l => arr.push({ modIdx: mi + 1, modName: getModuleTitle(m), lesson: l })));
    return arr;
}
function getAllFlat() {
    const arr = [];
    COURSES.forEach(c => getFlatLessons(c).forEach(x => arr.push({ course: c, ...x })));
    return arr;
}

function syncDynamicCounts() {
    const totalCourses = COURSES.length;
    const all = getAllFlat();
    const totalLessons = all.length;
    const totalQuizzes = all.reduce((acc, x) => acc + ((x.lesson.quizzes && x.lesson.quizzes.length) || 1), 0);
    const countsById = {};
    COURSES.forEach(c => { countsById[c.id] = getFlatLessons(c).length; });

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('hero-course-count', totalCourses);
    setText('hero-lesson-count', totalLessons);
    setText('hero-quiz-count', totalQuizzes);
    setText('hero-bridge-count', countsById.bridge || 0);
    setText('hero-pyrevit-count', countsById.pyrevit || 0);
    setText('hero-csharp-count', countsById.csharp_api || 0);
    setText('lib-filter-all', `Tất cả (${totalCourses} Khóa · ${totalLessons} Bài)`);
    setText('ghub-total-lessons', totalLessons);
    setText('ghub-total-courses', totalCourses);
    setText('adm-vid-total-count', totalLessons);

    setText('hub-fbtn-all', `Tất cả (${totalLessons} bài)`);
    setText('hub-fbtn-pyrevit', `K1: pyRevit (${countsById.pyrevit || 0})`);
    setText('hub-fbtn-bridge', `K2: Cầu Đường (${countsById.bridge || 0})`);
    setText('hub-fbtn-coord', `K3: Coordinator (${countsById.coord || 0})`);
    setText('hub-fbtn-building', `K4: Building (${countsById.building || 0})`);
    setText('hub-fbtn-dynamo', `K5: Dynamo (${countsById.dynamo || 0})`);
    setText('hub-fbtn-advanced_infra', `K6: Cầu Lớn & IFC (${countsById.advanced_infra || 0})`);
    setText('hub-fbtn-csharp_api', `K7: C# .NET 8 (${countsById.csharp_api || 0})`);
}

function getBestScore(cId, lId) {
    const list = submissionsMap[lessonKey(cId, lId)] || [];
    return list.length ? Math.max(...list.map(x => x.score)) : null;
}

function applyDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('dark-toggle-icon');
    if (darkMode) { html.classList.add('dark'); if (icon) icon.className = 'fa-solid fa-sun text-amber-400'; }
    else { html.classList.remove('dark'); if (icon) icon.className = 'fa-solid fa-moon'; }
}
function toggleDarkMode() {
    darkMode = !darkMode;
    safeSet('infrabim_dark_v2', darkMode);
    applyDarkMode();
    showToast(darkMode ? 'Đã bật chế độ Tối (Dark Mode) bảo vệ mắt.' : 'Đã chuyển sang chế độ Sáng.');
}

// SVG LIGHTBOX ZOOM & PAN (Width-based scaling prevents top/left clipping!)
function openSvgLightbox(svgHtml, caption) {
    const m = document.getElementById('svg-lightbox-modal');
    const st = document.getElementById('svg-lightbox-stage');
    const cap = document.getElementById('svg-lightbox-caption');
    if (!m || !st) return;
    svgLightboxZoom = 1;
    st.innerHTML = svgHtml;
    st.scrollTop = 0; st.scrollLeft = 0;
    if (cap) cap.textContent = caption || 'Sơ đồ kỹ thuật phóng to';
    applySvgZoom();
    m.classList.remove('hidden'); m.classList.add('flex');
}
function zoomSvgLightbox(delta) {
    svgLightboxZoom = delta === 0 ? 1 : Math.min(2.4, Math.max(0.7, +(svgLightboxZoom + delta).toFixed(2)));
    applySvgZoom();
}
function applySvgZoom() {
    const svg = document.querySelector('#svg-lightbox-stage svg');
    if (svg) {
        svg.style.transform = 'none';
        svg.style.maxWidth = 'none';
        svg.style.width = `${Math.round(svgLightboxZoom * 100)}%`;
    }
    const lbl = document.getElementById('svg-zoom-pct');
    if (lbl) lbl.textContent = `${Math.round(svgLightboxZoom * 100)}%`;
}
function closeSvgLightbox() {
    const m = document.getElementById('svg-lightbox-modal');
    if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
}

// GLOBAL SEARCH
function openSearchModal() {
    const m = document.getElementById('search-modal');
    m.classList.remove('hidden'); m.classList.add('flex');
    const inp = document.getElementById('global-search-input');
    inp.value = ''; inp.focus();
    runGlobalSearch();
}
function closeSearchModal() {
    const m = document.getElementById('search-modal');
    m.classList.add('hidden'); m.classList.remove('flex');
}
function runGlobalSearch() {
    const q = (document.getElementById('global-search-input').value || '').toLowerCase().trim();
    const box = document.getElementById('global-search-results');
    const all = getAllFlat();
    const matchedLessons = all.filter(it =>
        !q || it.lesson.title.toLowerCase().includes(q) || it.lesson.subtitle.toLowerCase().includes(q) ||
        it.lesson.id.toLowerCase().includes(q) || it.course.shortTitle.toLowerCase().includes(q)
    ).slice(0, 12);

    const matchedRefs = [];
    if (q) {
        COURSES.forEach(c => (c.reference || []).forEach(r => {
            if (r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.snippet.toLowerCase().includes(q)) {
                matchedRefs.push({ course: c, ref: r });
            }
        }));
    }

    let html = '';
    if (matchedLessons.length) {
        html += `<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 pt-1">Bài học (${matchedLessons.length})</div>`;
        html += matchedLessons.map(it => {
            const isFree = isFreePreviewLesson(it.course.id, it.lesson.id);
            return `<button onclick="closeSearchModal(); enterCourse('${it.course.id}', '${it.lesson.id}', 'lecture')" class="w-full text-left p-2.5 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 border border-transparent hover:border-indigo-200 flex items-start justify-between gap-3 transition-colors">
                <div class="min-w-0">
                    <div class="text-xs font-bold text-slate-900 truncate">Bài ${it.lesson.id}: ${it.lesson.title} ${isFree ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 text-[9px] font-extrabold">FREE</span>' : ''}</div>
                    <div class="text-[11px] text-slate-500 truncate mt-0.5">${it.course.shortTitle} · ${it.modName}</div>
                </div>
                <i class="fa-solid fa-arrow-right text-xs text-indigo-500 mt-1 shrink-0"></i>
            </button>`;
        }).join('');
    }
    if (matchedRefs.length) {
        html += `<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 pt-2">Từ điển &amp; Công thức (${matchedRefs.length})</div>`;
        html += matchedRefs.slice(0, 5).map(it => `
            <button onclick="closeSearchModal(); activeCourseId='${it.course.id}'; openGlobalView('course'); renderCourseSidebar(); switchCourseSubView('reference');" class="w-full text-left p-2.5 rounded-xl hover:bg-teal-50 dark:hover:bg-slate-800 border border-transparent hover:border-teal-200 flex items-start justify-between gap-3 transition-colors">
                <div class="min-w-0">
                    <div class="text-xs font-mono font-bold text-teal-700 truncate">${it.ref.name}</div>
                    <div class="text-[11px] text-slate-500 truncate">${it.ref.desc}</div>
                </div>
                <span class="text-[10px] font-bold text-slate-400 shrink-0">${it.course.shortTitle}</span>
            </button>`).join('');
    }
    if (!html) html = `<div class="text-center py-8 text-xs text-slate-400">Không tìm thấy kết quả cho "${q}". Thử: Đá kê gối, InfraWorks, Dynamo, Coupler, IFC 4.3, Zamil...</div>`;
    box.innerHTML = html;
}

document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearchModal(); }
    if (e.key === 'Escape') { closeSearchModal(); closeFilePreview(); closeSvgLightbox(); closeCourseOverviewModal(); closeLoginModal(); }
});

function updateGlobalProgressUI() {
    const total = getAllFlat().length;
    const done = completedSet.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const pEl = document.getElementById('global-pct'), cEl = document.getElementById('global-cnt'), bEl = document.getElementById('global-bar');
    if (pEl) pEl.textContent = `${pct}%`;
    if (cEl) cEl.textContent = `(${done}/${total})`;
    if (bEl) bEl.style.width = `${pct}%`;
}

// =============================================================================
// INTERACTIVE CAREER LEARNING PATH & LIBRARY VIEW
// =============================================================================
const CAREER_PATHS = {
    starter: {
        title: 'Sinh viên / Kỹ sư Cầu Đường mới bắt đầu Revit',
        desc: 'Đi từ con số 0 đến dựng hoàn chỉnh mô hình cầu LOD 350–400, xuất Shop Drawing BBS & đối soát BOQ < 2%.',
        steps: [
            { c: 'bridge', l: '2.0', label: '1. Bridge Template .rte & VN-2000 (Bài 2.0–2.2)' },
            { c: 'bridge', l: '2.3B', label: '2. Mố/Trụ, Đá kê gối & Cáp PT 3D (Bài 2.3–2.4B)' },
            { c: 'bridge', l: '2.5', label: '3. Rebar Shape, Coupler & Dầm I/Hộp (Bài 2.5–2.9B)' },
            { c: 'bridge', l: '2.13B', label: '4. Bộ Bản Vẽ TCVN, Parameter & BOQ (Bài 2.10–2.14)' }
        ],
        ctaCourse: 'bridge', ctaLesson: '2.0', ctaText: 'Học thử Bài 2.0 (Miễn phí)'
    },
    transition: {
        title: 'Kỹ sư Revit Dân dụng muốn chuyển sang Cầu Đường & Tự động hóa',
        desc: 'Tận dụng nền tảng Revit sẵn có để làm chủ siêu cao Civil 3D – InfraWorks, Adaptive cầu cong, Cầu thép & Dynamo không cần code.',
        steps: [
            { c: 'bridge', l: '2.2B', label: '1. Civil 3D → InfraWorks → Revit (Bài 2.2B)' },
            { c: 'bridge', l: '2.7', label: '2. Adaptive Dầm I33, Dầm Hộp & Cầu Thép (Bài 2.7–2.8C)' },
            { c: 'dynamo', l: '5.1', label: '3. Khóa 5: Dynamo Cầu Đường (10 Bài thực chiến)' },
            { c: 'building', l: '4.10', label: '4. Mở rộng Nhà xưởng Thép Zamil & Auto-Join (Bài 4.10–4.12)' }
        ],
        ctaCourse: 'bridge', ctaLesson: '2.5', ctaText: 'Học thử Bài 2.5 Rebar (Miễn phí)'
    },
    lead: {
        title: 'BIM Senior muốn lên BIM Dev (C# .NET 8) / Coordinator / Principal Infra BIM',
        desc: 'Tự động hóa doanh nghiệp bằng pyRevit (18 bài) & C# .NET 8 Add-in Cầu Đường (12 bài), quản trị ISO 19650 CDE, Cầu dây văng & OpenBIM IFC 4.3.',
        steps: [
            { c: 'pyrevit', l: '1.0', label: '1. Khóa 1: pyRevit & Revit API Cầu Đường (18 Bài sâu)' },
            { c: 'coord', l: '3.1', label: '2. Khóa 3: BIM Coordinator ISO 19650 & 4D/5D (12 Bài)' },
            { c: 'advanced_infra', l: '6.1', label: '3. Khóa 6: Cầu Dây Văng, Midas/SBIM & IFC 4.3 (8 Bài)' },
            { c: 'csharp_api', l: '7.1', label: '4. Khóa 7: C# .NET 8 Add-in Cầu Đường Thương Mại (12 Bài)' }
        ],
        ctaCourse: 'csharp_api', ctaLesson: '7.1', ctaText: 'Học thử Bài 7.1 C# .NET 8 (Miễn phí)'
    }
};

function selectCareerTrack(trackId) {
    activeCareerTrack = trackId;
    document.querySelectorAll('.career-tab-btn').forEach(b => {
        const on = b.dataset.track === trackId;
        b.className = on
            ? 'career-tab-btn px-3.5 py-2 rounded-xl text-xs font-extrabold bg-indigo-600 text-white shadow-xs transition-all'
            : 'career-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-indigo-50 text-slate-700 border border-slate-200 transition-all';
    });
    const box = document.getElementById('career-path-body');
    const tr = CAREER_PATHS[trackId] || CAREER_PATHS.starter;
    if (!box) return;
    const isUnlocked = hasCourseAccess(tr.ctaCourse);
    const ctaLabel = isUnlocked ? `Vào học ngay · Bài ${tr.ctaLesson}` : tr.ctaText;
    box.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="space-y-1.5">
                <div class="text-sm font-extrabold text-slate-900">${tr.title}</div>
                <p class="text-xs text-slate-600">${tr.desc}</p>
            </div>
            <button onclick="enterCourse('${tr.ctaCourse}', '${tr.ctaLesson}', 'lecture')" class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold shrink-0 flex items-center gap-2 shadow-xs">
                <i class="fa-solid fa-play"></i> ${ctaLabel}
            </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
            ${tr.steps.map(s => `<button onclick="enterCourse('${s.c}', '${s.l}', 'lecture')" class="p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-left text-xs font-bold text-slate-800 transition-all flex items-center justify-between gap-2"><span>${s.label}</span><i class="fa-solid fa-chevron-right text-[10px] text-indigo-500 shrink-0"></i></button>`).join('')}
        </div>`;
}

function openGlobalView(viewName) {
    stopVideo();
    document.querySelectorAll('.global-view').forEach(v => v.classList.add('hidden'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove('hidden');

    const mobBtn = document.getElementById('mobile-menu-btn');
    if (mobBtn) {
        if (viewName === 'course') { mobBtn.classList.remove('hidden'); mobBtn.classList.add('lg:hidden'); }
        else mobBtn.classList.add('hidden');
    }
    document.querySelectorAll('.gnav-btn').forEach(b => {
        b.className = 'gnav-btn px-2 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors';
    });
    const act = document.getElementById(`gnav-${viewName}`);
    if (act) act.className = 'gnav-btn px-2 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1.5 transition-colors';

    if (viewName === 'admin' && (!currentUser || currentUser.role !== 'admin')) {
        openLoginModal('Vui lòng đăng nhập tài khoản Quản trị viên (Admin) để truy cập mục Quản trị.');
        openGlobalView('library'); return;
    }
    if (viewName === 'library') { renderLibrary(); selectCareerTrack(activeCareerTrack); updateHeroAuthCTA(); }
    if (viewName === 'hub') renderGlobalHub();
    if (viewName === 'admin') renderAdminPanel();
    updateGlobalProgressUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterLibrary(f) {
    libFilter = f;
    document.querySelectorAll('.lib-filter').forEach(b => {
        b.className = b.dataset.f === f
            ? 'lib-filter px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white shadow-xs'
            : 'lib-filter px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200';
    });
    renderLibrary();
}

function renderLibrary() {
    const grid = document.getElementById('library-cards-grid');
    const themeStyles = {
        indigo: { bar: 'bg-indigo-600', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', btn: 'bg-indigo-600 hover:bg-indigo-700', iconBg: 'bg-indigo-600' },
        teal: { bar: 'bg-teal-600', badge: 'bg-teal-50 text-teal-700 border-teal-200', btn: 'bg-teal-600 hover:bg-teal-700', iconBg: 'bg-teal-600' },
        amber: { bar: 'bg-amber-500', badge: 'bg-amber-50 text-amber-800 border-amber-200', btn: 'bg-amber-600 hover:bg-amber-700', iconBg: 'bg-amber-500' },
        sky: { bar: 'bg-sky-600', badge: 'bg-sky-50 text-sky-700 border-sky-200', btn: 'bg-sky-600 hover:bg-sky-700', iconBg: 'bg-sky-600' },
        purple: { bar: 'bg-purple-600', badge: 'bg-purple-50 text-purple-700 border-purple-200', btn: 'bg-purple-600 hover:bg-purple-700', iconBg: 'bg-purple-600' },
        rose: { bar: 'bg-rose-600', badge: 'bg-rose-50 text-rose-700 border-rose-200', btn: 'bg-rose-600 hover:bg-rose-700', iconBg: 'bg-rose-600' },
        emerald: { bar: 'bg-emerald-600', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', btn: 'bg-emerald-600 hover:bg-emerald-700', iconBg: 'bg-emerald-600' }
    };

    const list = COURSES.filter(c => libFilter === 'all' || c.id === libFilter);
    grid.innerHTML = list.map(c => {
        const th = themeStyles[c.theme] || themeStyles.indigo;
        const flat = getFlatLessons(c);
        const done = flat.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length;
        const pct = Math.round((done / flat.length) * 100);
        const hasAccess = hasCourseAccess(c.id);
        const freeLessonId = getFirstFreeLessonForCourse(c.id);
        const freeCount = FREE_PREVIEW_KEYS.filter(k => k.startsWith(`${c.id}:`)).length;
        return `
            <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5">
                <div class="space-y-4">
                    <div class="flex items-start justify-between gap-3">
                        <div class="w-12 h-12 rounded-2xl ${th.iconBg} text-white flex items-center justify-center text-xl shadow-sm shrink-0">
                            <i class="fa-solid ${c.icon}"></i>
                        </div>
                        <div class="flex flex-wrap items-center justify-end gap-1.5">
                            ${freeCount > 0 && !hasAccess ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold">★ ${freeCount} BÀI HỌC THỬ MIỄN PHÍ</span>` : ''}
                            <span class="px-2.5 py-1 rounded-lg border text-[10px] font-extrabold uppercase tracking-wider ${th.badge}">${c.badge}</span>
                        </div>
                    </div>
                    <div>
                        <h3 class="text-lg font-extrabold text-slate-900 leading-snug">${c.title}</h3>
                        <div class="text-xs font-semibold text-slate-500 mt-1 flex flex-wrap items-center gap-3">
                            <span><i class="fa-solid fa-layer-group mr-1"></i>${c.modules.length} Module · ${flat.length} Bài</span>
                            <span><i class="fa-solid fa-signal mr-1"></i>${c.level}</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">${(c.desc || '').replace(/\{lessonCount\}/g, flat.length)}</p>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${(c.tags || []).map(t => `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium">${t}</span>`).join('')}
                    </div>
                    ${COURSE_OVERVIEWS[c.id] ? `
                    <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                        <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5"><i class="fa-solid fa-bullseye text-indigo-500"></i> Sau khóa học bạn làm được:</div>
                        <ul class="text-[11px] text-slate-700 space-y-1">
                            ${COURSE_OVERVIEWS[c.id].goals.slice(0, 2).map(g => `<li class="flex items-start gap-1.5"><i class="fa-solid fa-check text-emerald-600 mt-0.5 shrink-0"></i><span>${g}</span></li>`).join('')}
                        </ul>
                    </div>` : ''}
                </div>
                <div class="pt-4 border-t border-slate-100 space-y-3">
                    <div class="space-y-1">
                        <div class="flex justify-between text-xs"><span class="text-slate-500 font-medium">Tiến độ hoàn thành</span><span class="font-bold text-slate-800">${pct}% (${done}/${flat.length})</span></div>
                        <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${th.bar} transition-all duration-500" style="width:${pct}%"></div></div>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button onclick="openCourseOverviewModal('${c.id}')" class="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5">
                            <i class="fa-solid fa-map-location-dot"></i> Tổng quan
                        </button>
                        ${hasAccess ? `
                        <button onclick="enterCourse('${c.id}')" class="flex-1 py-2.5 px-4 rounded-xl ${th.btn} text-white text-xs sm:text-sm font-bold shadow-xs transition-colors flex items-center justify-center gap-2">
                            ${done > 0 ? 'Tiếp tục học' : 'Vào học ngay'} <i class="fa-solid fa-arrow-right"></i>
                        </button>` : (freeLessonId ? `
                        <button onclick="enterCourse('${c.id}', '${freeLessonId}', 'lecture')" class="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors flex items-center justify-center gap-2">
                            <i class="fa-solid fa-unlock"></i> Học thử Bài ${freeLessonId}
                        </button>` : `
                        <button onclick="openLoginModal('Đăng nhập tài khoản học viên để mở khóa toàn bộ ${flat.length} bài của khóa ${c.shortTitle}.')" class="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2">
                            <i class="fa-solid fa-lock"></i> Đăng nhập để học
                        </button>`)}
                        ${hasAccess ? (pct === 100 ? `
                        <button onclick="openCertModal('${c.id}')" class="px-3 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 text-xs font-bold flex items-center gap-1" title="In Chứng chỉ"><i class="fa-solid fa-award"></i></button>` : `
                        <button onclick="openCertModal('${c.id}')" class="px-3 py-2.5 rounded-xl bg-slate-100 text-slate-400 border border-slate-200 text-xs font-bold flex items-center gap-1 cursor-not-allowed" title="Hoàn thành 100% để mở khóa Chứng chỉ"><i class="fa-solid fa-lock"></i></button>`) : ''}
                    </div>
                </div>
            </div>`;
    }).join('');
}

// =============================================================================
// COURSE PLAYER, ACCORDION SIDEBAR, 3-QUESTION QUIZ & QA/QC
// =============================================================================
function openBridgeSimulatorPreview() {
    activeCourseId = 'bridge';
    activeLessonId = '2.0';
    openGlobalView('course');
    renderCourseSidebar();
    switchCourseSubView('sandbox');
}

function enterCourse(cId, lId = null, targetTab = 'lecture') {
    const course = getCourse(cId);
    const flat = getFlatLessons(course);
    let targetLessonId = lId || (hasCourseAccess(cId) ? flat[0].lesson.id : (getFirstFreeLessonForCourse(cId) || flat[0].lesson.id));

    if (!canAccessLesson(cId, targetLessonId)) {
        openLoginModal(`Bài ${targetLessonId} thuộc khóa "${course.shortTitle}" dành cho học viên đã kích hoạt tài khoản. (Bạn có thể học thử miễn phí 10 bài trải đều đủ 7 khóa và dùng Bridge Simulator!)`);
        return;
    }

    activeCourseId = cId;
    activeLessonId = targetLessonId;
    lastVisited = { c: cId, l: targetLessonId };
    saveStorage();
    openGlobalView('course');
    renderCourseSidebar();
    switchCourseSubView('lesson');
    renderLesson();
    switchLessonTab(targetTab);
    if (typeof updateAIContextPill === 'function') updateAIContextPill();
}

function switchCourseSubView(sub) {
    stopVideo();
    if (!hasCourseAccess(activeCourseId) && !getFirstFreeLessonForCourse(activeCourseId) && sub !== 'overview') {
        openLoginModal('Vui lòng đăng nhập để truy cập đầy đủ khóa học này.');
        return;
    }
    document.querySelectorAll('.csub-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById(`csub-${sub}`).classList.remove('hidden');
    if (sub === 'overview') renderCourseOverviewPage();
    if (sub === 'project') renderProjectBrief();
    if (sub === 'sandbox') renderCourseSandbox();
    if (sub === 'reference') renderCourseReference();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setSidebarFilter(f) {
    sidebarFilter = f;
    renderCourseSidebar();
}
function toggleModAccordion(key) {
    collapsedMods[key] = !collapsedMods[key];
    renderCourseSidebar();
}

function renderCourseSidebar() {
    const c = getCourse(activeCourseId);
    const flat = getFlatLessons(c);
    const done = flat.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length;
    const pct = Math.round((done / flat.length) * 100);

    const badgeColors = { indigo: 'bg-indigo-100 text-indigo-700', teal: 'bg-teal-100 text-teal-700', amber: 'bg-amber-100 text-amber-800', sky: 'bg-sky-100 text-sky-700', purple: 'bg-purple-100 text-purple-700', rose: 'bg-rose-100 text-rose-700', emerald: 'bg-emerald-100 text-emerald-800' };
    const barColors = { indigo: 'bg-indigo-600', teal: 'bg-teal-600', amber: 'bg-amber-500', sky: 'bg-sky-600', purple: 'bg-purple-600', rose: 'bg-rose-600', emerald: 'bg-emerald-600' };
    const activeBg = { indigo: 'bg-indigo-600', teal: 'bg-teal-600', amber: 'bg-amber-600', sky: 'bg-sky-600', purple: 'bg-purple-600', rose: 'bg-rose-600', emerald: 'bg-emerald-600' };

    const bEl = document.getElementById('sb-course-badge');
    bEl.textContent = c.badge;
    bEl.className = `inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-1 ${badgeColors[c.theme] || badgeColors.indigo}`;
    document.getElementById('sb-course-title').textContent = c.title;
    const bar = document.getElementById('sb-course-bar');
    bar.style.width = `${pct}%`;
    bar.className = `h-full transition-all duration-500 ${barColors[c.theme] || barColors.indigo}`;
    document.getElementById('sb-course-pct').textContent = `${pct}%`;
    document.getElementById('sb-sandbox-sub').textContent = c.sandboxSub;
    document.getElementById('sb-ref-sub').textContent = c.refSub;
    const proj = getProjectForCourse(c.id);
    const pSub = document.getElementById('sb-project-sub');
    if (pSub) pSub.textContent = `Hồ sơ ${proj.code}`;

    // Sidebar filter bar
    const fBar = document.getElementById('sb-filter-bar');
    if (fBar) {
        const filters = [
            { id: 'all', lb: 'Tất cả' },
            { id: 'todo', lb: 'Chưa học' },
            { id: 'audio', lb: 'Audio VN' },
            { id: 'free', lb: 'Học thử' }
        ];
        fBar.innerHTML = filters.map(fl => `<button onclick="setSidebarFilter('${fl.id}')" class="px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${sidebarFilter === fl.id ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}">${fl.lb}</button>`).join('');
    }

    const box = document.getElementById('sb-modules-list');
    box.innerHTML = c.modules.map((m, mi) => {
        const mKey = `${c.id}_m${mi}`;
        const isCollapsed = !!collapsedMods[mKey];
        const filteredLessons = m.lessons.filter(l => {
            if (sidebarFilter === 'todo') return !completedSet.includes(lessonKey(c.id, l.id));
            if (sidebarFilter === 'audio') return hasStudioAudio(c.id, l.id);
            if (sidebarFilter === 'free') return isFreePreviewLesson(c.id, l.id);
            return true;
        });
        if (!filteredLessons.length) return '';
        const lesHtml = filteredLessons.map(l => {
            const isAct = l.id === activeLessonId;
            const isDone = completedSet.includes(lessonKey(c.id, l.id));
            const best = getBestScore(c.id, l.id);
            const unlocked = canAccessLesson(c.id, l.id);
            const isFree = isFreePreviewLesson(c.id, l.id);
            const ic = !unlocked
                ? `<i class="fa-solid fa-lock text-slate-400 text-[10px] mt-0.5 shrink-0"></i>`
                : (isDone ? `<i class="fa-solid fa-circle-check ${isAct ? 'text-white' : 'text-emerald-500'} text-xs mt-0.5 shrink-0"></i>`
                          : `<span class="w-4 h-4 rounded-full border ${isAct ? 'border-white/70 text-white' : 'border-slate-300 text-slate-500'} text-[9px] font-mono flex items-center justify-center shrink-0 mt-0.5">${l.id}</span>`);
            const freeTag = (isFree && !hasCourseAccess(c.id)) ? `<span class="px-1 py-0.5 rounded text-[9px] font-extrabold shrink-0 ${isAct ? 'bg-white/25 text-white' : 'bg-emerald-100 text-emerald-700'}">FREE</span>` : '';
            const hasAud = hasStudioAudio(c.id, l.id) ? `<span class="px-1 py-0.5 rounded text-[9px] font-bold shrink-0 ${isAct ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-700'}" title="Có giọng đọc Studio Tiếng Việt"><i class="fa-solid fa-volume-high"></i></span>` : '';
            const sc = best !== null ? `<span class="ml-auto px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${isAct ? 'bg-white/20 text-white' : (best >= 80 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800')}">${best}</span>` : '';
            return `<button onclick="selectLesson('${l.id}')" class="w-full text-left px-2.5 py-2 rounded-xl flex items-start gap-2 text-xs transition-all ${isAct ? (activeBg[c.theme] || 'bg-indigo-600') + ' text-white font-semibold shadow-xs' : (unlocked ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-slate-50 text-slate-400')}">${ic}<span class="leading-snug flex-1 line-clamp-2">${l.id}. ${l.title}</span>${freeTag}${hasAud}${sc}</button>`;
        }).join('');
        return `<div class="rounded-xl border border-slate-100 bg-slate-50/40 overflow-hidden">
            <button onclick="toggleModAccordion('${mKey}')" class="w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left hover:bg-slate-100/80 transition-colors">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 leading-snug">${getModuleTitle(m)}</span>
                <i class="fa-solid fa-chevron-${isCollapsed ? 'right' : 'down'} text-[10px] text-slate-400 shrink-0"></i>
            </button>
            <div class="${isCollapsed ? 'hidden' : 'p-1 space-y-0.5'}">${lesHtml}</div>
        </div>`;
    }).join('') || `<div class="text-center py-6 text-xs text-slate-400">Không có bài học khớp bộ lọc.</div>`;
}

function selectLesson(lId) {
    if (!canAccessLesson(activeCourseId, lId)) {
        openLoginModal(`Bài ${lId} yêu cầu đăng nhập tài khoản học viên. Bạn có thể học thử miễn phí 10 bài trải đều đủ 7 khóa hoặc đăng nhập để mở khóa toàn bộ 94 bài!`);
        return;
    }
    stopVideo();
    activeLessonId = lId;
    lastVisited = { c: activeCourseId, l: lId };
    saveStorage();
    switchCourseSubView('lesson');
    renderCourseSidebar();
    renderLesson();
    if (typeof updateAIContextPill === 'function') updateAIContextPill();
}

function stepLesson(delta) {
    const flat = getFlatLessons(getCourse(activeCourseId));
    const idx = flat.findIndex(x => x.lesson.id === activeLessonId);
    const n = idx + delta;
    if (n >= 0 && n < flat.length) selectLesson(flat[n].lesson.id);
}

function getCurLessonData() {
    const c = getCourse(activeCourseId);
    const flat = getFlatLessons(c);
    const item = flat.find(x => x.lesson.id === activeLessonId) || flat[0];
    return { course: c, flat, item, lesson: item.lesson };
}

function jumpToLessonSection(elId) {
    const el = document.getElementById(elId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderLesson() {
    const { course, flat, item, lesson } = getCurLessonData();
    const key = lessonKey(course.id, lesson.id);
    const isDone = completedSet.includes(key);
    const best = getBestScore(course.id, lesson.id);
    const idx = flat.findIndex(x => x.lesson.id === lesson.id);

    document.getElementById('les-mod-badge').textContent = `MODULE ${item.modIdx}`;
    document.getElementById('les-id-badge').textContent = `BÀI ${lesson.id}`;
    document.getElementById('les-title').textContent = lesson.title;
    document.getElementById('les-subtitle').textContent = lesson.subtitle;
    document.getElementById('btn-prev-les').disabled = idx === 0;
    document.getElementById('btn-next-les').disabled = idx === flat.length - 1;

    // Free Preview Banner if guest
    const fpBanner = document.getElementById('guest-preview-banner');
    if (fpBanner) {
        fpBanner.classList.toggle('hidden', !!currentUser);
    }

    // Revit Shortcut Cheatsheet Pills
    const scBox = document.getElementById('les-shortcuts-bar');
    if (scBox) {
        const scs = lesson.shortcuts || [];
        scBox.innerHTML = scs.length
            ? `<span class="text-[10px] font-extrabold uppercase text-slate-400 mr-1"><i class="fa-solid fa-keyboard mr-1 text-indigo-500"></i>Lệnh &amp; Phím tắt:</span>` +
              scs.map(s => `<span class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-[10px] font-bold text-slate-700">${s}</span>`).join('')
            : '';
    }

    const stB = document.getElementById('les-status-badge');
    stB.textContent = isDone ? 'Đã hoàn thành' : 'Đang học';
    stB.className = isDone ? 'px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold' : 'px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold';
    const scB = document.getElementById('les-score-badge');
    if (best !== null) { scB.textContent = `Điểm cao nhất: ${best}/100`; scB.classList.remove('hidden'); } else scB.classList.add('hidden');

    // Project Continuity Banner
    const projObj = getProjectForCourse(course.id);
    const ctxObj = getLessonContinuity(course.id, lesson.id);
    document.getElementById('ctx-proj-code').textContent = projObj.code;
    document.getElementById('ctx-in').textContent = ctxObj.i;
    document.getElementById('ctx-task').textContent = ctxObj.t;
    document.getElementById('ctx-out').textContent = ctxObj.o;
    const dLink = document.getElementById('ctx-drive-link'), dLbl = document.getElementById('ctx-drive-label');
    if (dLink && dLbl) {
        if (ctxObj.d && ctxObj.d.url) { dLink.href = ctxObj.d.url; dLbl.textContent = ctxObj.d.lb; dLink.classList.remove('hidden'); dLink.classList.add('flex'); }
        else { dLink.classList.add('hidden'); dLink.classList.remove('flex'); }
    }
    const pBtnLbl = document.getElementById('ctx-project-btn-label');
    if (pBtnLbl) pBtnLbl.textContent = course.id === 'building' ? 'Hồ sơ VNC-TW01 & Snowdon' : 'Hồ Sơ Dự Án Chuẩn';

    // Tab 1 Content
    document.getElementById('lec-manual').textContent = lesson.manual;
    document.getElementById('lec-pro').textContent = lesson.pro;
    document.getElementById('lec-svg-cap').textContent = lesson.svgCap;
    const svgBox = document.getElementById('lec-svg-box');
    svgBox.innerHTML = `<div class="svg-card-stage zoomable-svg w-full flex justify-center" onclick="openSvgLightbox(this.innerHTML, '${(lesson.svgCap || '').replace(/'/g, '')}')" title="Bấm để phóng to sơ đồ kỹ thuật">${getDiagramSVG(lesson.svg)}</div>`;
    document.getElementById('lec-theory').innerHTML = lesson.theory;
    document.getElementById('lec-pitfall').textContent = lesson.pitfall || 'Luôn kiểm tra đơn vị hệ mét (mm/m) và tọa độ gốc trước khi đồng bộ sang mô hình chính.';
    document.getElementById('lec-snippet-title').innerHTML = `<i class="fa-solid fa-code text-emerald-400"></i> ${lesson.snippetTitle}`;
    document.getElementById('lec-snippet-body').textContent = lesson.snippet;

    // 3-Question Progressive Mini Quiz
    renderMiniQuiz(lesson.quizzes || [lesson.quiz], key);

    // Notes
    const noteEl = document.getElementById('lesson-note-input');
    if (noteEl) noteEl.value = notesMap[key] || '';
    const nSt = document.getElementById('note-save-status');
    if (nSt) nSt.textContent = notesMap[key] ? 'Đã lưu ghi chú' : 'Tự động lưu theo tài khoản';

    document.getElementById('btn-mark-complete').innerHTML = isDone
        ? `<i class="fa-solid fa-rotate-left"></i> Bỏ đánh dấu hoàn thành`
        : `<i class="fa-solid fa-circle-check"></i> Đánh dấu hoàn thành bài học`;

    // Tab 2 Video
    vpScene = 0;
    renderVideoScene(false);
    document.getElementById('vp-yt-links').innerHTML = (lesson.yt || []).map(y => {
        const href = y.url ? y.url : `https://www.youtube.com/results?search_query=${encodeURIComponent(y.q)}`;
        const badge = y.src ? `<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-[10px]">${y.src}</span>` : `<span class="text-[11px] text-slate-500">Mở trên YouTube</span>`;
        return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 flex items-center justify-between gap-2 transition-colors"><div class="flex items-center gap-2.5 min-w-0"><i class="fa-brands fa-youtube text-rose-600 text-lg shrink-0"></i><div class="min-w-0"><div class="text-xs font-bold text-slate-800 truncate">${y.t}</div><div class="mt-0.5">${badge}</div></div></div><i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-400 shrink-0"></i></a>`;
    }).join('');

    // Tab 3 QA/QC & Practice
    renderQaQc(key, lesson.qaqc || []);
    document.getElementById('input-files-grid').innerHTML = (lesson.inputs || []).map((f, i) => `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
            <div><span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-bold">${f.type}</span><div class="font-mono text-xs font-bold text-slate-900 mt-1.5 break-all">${f.name}</div></div>
            <div class="flex gap-1.5">
                <button onclick="previewInput(${i})" class="flex-1 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold"><i class="fa-regular fa-eye mr-1"></i>Xem</button>
                <button onclick="downloadInput(${i})" class="flex-1 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold"><i class="fa-solid fa-download mr-1"></i>Tải</button>
            </div>
        </div>`).join('');
    document.getElementById('prac-reqs').innerHTML = (lesson.reqs || []).map(r => `<li>${r}</li>`).join('');
    const savedDraft = draftsMap[key];
    document.getElementById('submit-editor').value = (savedDraft !== undefined && savedDraft !== '') ? savedDraft : (lesson.starter || '');
    const dBadge = document.getElementById('draft-save-badge');
    if (dBadge) dBadge.textContent = savedDraft ? 'Đã khôi phục bài nháp' : 'Tự động lưu nháp';
    const fUrlEl = document.getElementById('submit-drive-url');
    if (fUrlEl) fUrlEl.value = fileLinksMap[key] || '';
    document.getElementById('uploaded-file-label').textContent = 'Hoặc nhập trực tiếp vào trình soạn thảo bên dưới';

    const hist = submissionsMap[key] || [];
    const isAdmin = currentUser && currentUser.role === 'admin';
    const bBug = document.getElementById('btn-preset-buggy'), bPerf = document.getElementById('btn-preset-perfect');
    if (bBug) bBug.classList.toggle('hidden', !isAdmin);
    if (bPerf) bPerf.classList.toggle('hidden', !(isAdmin || (best !== null && best >= 80)));
    if (hist.length) { document.getElementById('result-card').classList.remove('hidden'); renderResultUI(hist[0]); }
    else document.getElementById('result-card').classList.add('hidden');

    // Tab 4 Mini Lab
    renderMiniLab(course.id, lesson.id);
}

// 3-QUESTION PROGRESSIVE QUIZ ENGINE
function renderMiniQuiz(quizzes, key) {
    const container = document.getElementById('quiz-list-container');
    const pEl = document.getElementById('quiz-status-pill');
    if (!container) return;
    const saved = (typeof quizMap[key] === 'object' && quizMap[key] !== null) ? quizMap[key] : {};
    const labels = ['Câu 1 · Chuẩn BIM', 'Câu 2 · Thông số / Tính toán', 'Câu 3 · Xử lý Lỗi Hiện trường'];

    let correctCnt = 0;
    quizzes.forEach((q, qi) => { if (saved[qi] === q.ans) correctCnt++; });
    if (pEl) {
        const answeredCnt = Object.keys(saved).length;
        pEl.textContent = answeredCnt ? `Đúng ${correctCnt}/${quizzes.length} câu` : `Gồm ${quizzes.length} câu hỏi phân bậc`;
        pEl.className = correctCnt === quizzes.length ? 'text-xs font-extrabold text-emerald-600' : 'text-[11px] font-bold text-indigo-600';
    }

    container.innerHTML = quizzes.map((q, qi) => {
        const chosen = saved[qi];
        const answered = chosen !== undefined;
        const ok = answered && chosen === q.ans;
        return `<div class="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-extrabold uppercase">${labels[qi] || `Câu ${qi + 1}`}</span>
                ${answered ? `<span class="text-[11px] font-extrabold ${ok ? 'text-emerald-600' : 'text-rose-600'}">${ok ? '✔ Chính xác' : '✖ Chưa đúng'}</span>` : ''}
            </div>
            <p class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">${q.q}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${q.opts.map((o, oi) => {
                    let cls = 'bg-white hover:bg-indigo-50 border-slate-200 text-slate-700';
                    if (answered) {
                        if (oi === q.ans) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                        else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                    }
                    return `<button onclick="answerMiniQuiz(${qi}, ${oi})" class="p-2.5 rounded-xl border text-left text-xs transition-all flex items-start gap-2 ${cls}"><span class="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">${String.fromCharCode(65 + oi)}</span><span class="leading-snug">${o}</span></button>`;
                }).join('')}
            </div>
            ${answered ? `<div class="p-2.5 rounded-xl text-xs leading-relaxed ${ok ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-amber-50 border border-amber-200 text-amber-900'}"><strong>Giải thích kỹ sư:</strong> ${q.exp}</div>` : ''}
        </div>`;
    }).join('');
}

function answerMiniQuiz(qIdx, optIdx) {
    const { course, lesson } = getCurLessonData();
    const key = lessonKey(course.id, lesson.id);
    if (typeof quizMap[key] !== 'object' || quizMap[key] === null) quizMap[key] = {};
    quizMap[key][qIdx] = optIdx;
    saveStorage();
    renderMiniQuiz(lesson.quizzes || [lesson.quiz], key);
}

function saveLessonNote() {
    const { course, lesson } = getCurLessonData();
    const key = lessonKey(course.id, lesson.id);
    notesMap[key] = document.getElementById('lesson-note-input').value;
    saveStorage();
    const st = document.getElementById('note-save-status');
    if (st) st.textContent = 'Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}

function renderQaQc(key, items) {
    const checked = qaqcMap[key] || [];
    const box = document.getElementById('qaqc-list');
    const done = checked.filter(Boolean).length;
    document.getElementById('qaqc-progress').textContent = `${done}/${items.length} đạt`;
    box.innerHTML = items.map((txt, idx) => {
        const isChk = !!checked[idx];
        return `<label class="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${isChk ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}"><input type="checkbox" ${isChk ? 'checked' : ''} onchange="toggleQaQc('${key}', ${idx}, ${items.length})" class="mt-0.5 accent-emerald-600"><span class="text-xs sm:text-sm font-medium leading-snug">${txt}</span></label>`;
    }).join('');
}
function toggleQaQc(key, idx, len) {
    if (!qaqcMap[key]) qaqcMap[key] = [];
    qaqcMap[key][idx] = !qaqcMap[key][idx];
    saveStorage();
    renderQaQc(key, getCurLessonData().lesson.qaqc || []);
}

function switchLessonTab(tab) {
    if (tab !== 'video') stopVideo();
    document.querySelectorAll('.ltab-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById(`panel-${tab}`).classList.remove('hidden');
    document.querySelectorAll('.ltab-btn').forEach(b => {
        b.className = 'ltab-btn px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center gap-1.5 whitespace-nowrap';
    });
    document.getElementById(`ltab-${tab}`).className = 'ltab-btn px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold bg-indigo-600 text-white shadow-xs flex items-center gap-1.5 whitespace-nowrap';
}

function toggleMarkComplete() {
    const { course, lesson } = getCurLessonData();
    const key = lessonKey(course.id, lesson.id);
    const idx = completedSet.indexOf(key);
    if (idx >= 0) { completedSet.splice(idx, 1); showToast(`Đã bỏ đánh dấu hoàn thành Bài ${lesson.id}`); }
    else { completedSet.push(key); showToast(`Hoàn thành Bài ${lesson.id}!`); }
    saveStorage(); renderLesson(); renderCourseSidebar(); updateGlobalProgressUI();
}

function copyLectureSnippet() {
    copyToClipboard(document.getElementById('lec-snippet-body').textContent, 'Đã sao chép mã nguồn / quy chuẩn mẫu!');
}

// FILE INPUT / SUBMIT / GRADING
function triggerDownload(name, content, mime, bom) {
    const blob = new Blob([bom ? '\uFEFF' + content : content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function downloadInput(i) { const f = getCurLessonData().lesson.inputs[i]; if (f) triggerDownload(f.name, f.content, f.mime, f.bom); }
function downloadAllLessonInputs() { (getCurLessonData().lesson.inputs || []).forEach((f, i) => setTimeout(() => triggerDownload(f.name, f.content, f.mime, f.bom), i * 250)); }
function previewInput(i) {
    const f = getCurLessonData().lesson.inputs[i]; if (!f) return;
    document.getElementById('modal-file-name').textContent = f.name;
    document.getElementById('modal-file-content').textContent = f.content;
    document.getElementById('modal-download-btn').onclick = () => downloadInput(i);
    const m = document.getElementById('file-preview-modal'); m.classList.remove('hidden'); m.classList.add('flex');
}
function closeFilePreview() { const m = document.getElementById('file-preview-modal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } }

function handleDragOver(e) { e.preventDefault(); document.getElementById('dropzone-main').classList.add('dropzone-active'); }
function handleDragLeave() { document.getElementById('dropzone-main').classList.remove('dropzone-active'); }
function readFileToEditor(file) {
    const r = new FileReader();
    r.onload = ev => { document.getElementById('submit-editor').value = ev.target.result; document.getElementById('uploaded-file-label').textContent = `Đã nạp file: ${file.name}`; saveLessonDraft(); showToast(`Đã nạp ${file.name}`); };
    r.readAsText(file, 'UTF-8');
}
function handleDropFile(e) { e.preventDefault(); handleDragLeave(); if (e.dataTransfer.files.length) readFileToEditor(e.dataTransfer.files[0]); }
function handleFileSelect(e) { if (e.target.files.length) readFileToEditor(e.target.files[0]); }
function loadPreset(type) {
    const { lesson } = getCurLessonData();
    document.getElementById('submit-editor').value = lesson[type] || '';
    saveLessonDraft();
    showToast(type === 'perfect' ? 'Đã nạp bài mẫu chuẩn.' : (type === 'buggy' ? 'Đã nạp bài có lỗi.' : 'Đã nạp lại khung bài làm.'));
}
function saveLessonDraft() {
    const { course, lesson } = getCurLessonData();
    const key = lessonKey(course.id, lesson.id);
    draftsMap[key] = document.getElementById('submit-editor').value;
    const fEl = document.getElementById('submit-drive-url');
    if (fEl) fileLinksMap[key] = fEl.value.trim();
    saveStorage();
    const dBadge = document.getElementById('draft-save-badge');
    if (dBadge) dBadge.textContent = 'Đã lưu nháp ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}
function stripCommentLines(text) {
    return (text || '').split('\n').filter(line => { const t = line.trim(); return t && !t.startsWith('#') && !t.startsWith('//'); }).join('\n');
}
function gradeCurrentSubmission() {
    const { course, lesson } = getCurLessonData();
    const rawCode = document.getElementById('submit-editor').value.trim();
    const code = stripCommentLines(rawCode);
    if (!code || code.length < 10) { showToast('Vui lòng viết câu trả lời / công thức thật (không chỉ để dòng hướng dẫn # TODO) trước khi nộp!'); return; }
    let tw = 0, ew = 0;
    const resList = (lesson.rubric || []).map(r => {
        tw += r.w;
        const ok = r.fn(code);
        if (ok) ew += r.w;
        return { l: r.l, w: r.w, ok, h: r.h };
    });
    const score = tw ? Math.round((ew / tw) * 100) : 100;
    const passed = score >= 80;
    const now = new Date();
    const time = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + now.toLocaleDateString('vi-VN');
    const rec = { score, passed, time, resList };
    const key = lessonKey(course.id, lesson.id);
    if (!submissionsMap[key]) submissionsMap[key] = [];
    submissionsMap[key].unshift(rec);
    if (passed && !completedSet.includes(key)) completedSet.push(key);
    saveStorage();
    document.getElementById('result-card').classList.remove('hidden');
    renderResultUI(rec);
    renderCourseSidebar();
    updateGlobalProgressUI();
    const bPerf = document.getElementById('btn-preset-perfect');
    if (bPerf && passed) bPerf.classList.remove('hidden');
    document.getElementById('result-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast(passed ? `Xuất sắc! Đạt ${score}/100 điểm.` : `Đạt ${score}/100 điểm — Xem góp ý chi tiết bên dưới.`);
}
function renderResultUI(rec) {
    document.getElementById('res-time').textContent = `Chấm lúc: ${rec.time}`;
    document.getElementById('res-score').textContent = rec.score;
    const ring = document.getElementById('res-ring');
    ring.style.strokeDashoffset = 264 - (264 * rec.score / 100);
    ring.setAttribute('stroke', rec.score >= 80 ? '#10B981' : (rec.score >= 50 ? '#F59E0B' : '#EF4444'));
    const b = document.getElementById('res-badge');
    b.textContent = rec.passed ? 'ĐẠT CHUẨN BIM' : 'CẦN CẢI THIỆN';
    b.className = rec.passed ? 'mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800' : 'mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800';
    document.getElementById('res-summary').textContent = rec.passed
        ? 'Bạn đã nắm vững bản chất kỹ thuật & chuẩn BIM quốc tế của bài học này. Có thể chuyển sang bài tiếp theo!'
        : 'Bài làm vẫn còn thiếu một số tiêu chí kỹ thuật cốt lõi (xem mục đánh dấu đỏ bên dưới) — bổ sung và nộp lại để đạt >= 80 điểm.';
    document.getElementById('res-rubric').innerHTML = (rec.resList || []).map(r => `
        <div class="p-3 rounded-xl border ${r.ok ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'} flex items-start justify-between gap-3 text-xs">
            <div class="flex items-start gap-2"><i class="fa-solid ${r.ok ? 'fa-circle-check text-emerald-600' : 'fa-circle-xmark text-rose-600'} mt-0.5"></i><div><div class="font-bold text-slate-900">${r.l}</div>${!r.ok ? `<div class="text-rose-700 mt-0.5">Gợi ý: ${r.h}</div>` : ''}</div></div>
            <span class="font-mono font-extrabold shrink-0 ${r.ok ? 'text-emerald-700' : 'text-rose-700'}">${r.ok ? r.w : 0}/${r.w}đ</span>
        </div>`).join('');
}
function copyForGemini1on1() {
    const { course, lesson } = getCurLessonData();
    const code = document.getElementById('submit-editor').value;
    const txt = `Hãy chấm sâu 1-1 bài tập của tôi trong khóa "${course.title}" — Bài ${lesson.id}: ${lesson.title}.\nYêu cầu: ${(lesson.reqs || []).join(' ')}\n\nBài nộp của tôi:\n${code}`;
    copyToClipboard(txt, 'Đã sao chép bài nộp — hãy dán gửi Trợ lý AI / Giảng viên để nhận phản hồi 1-1!');
}

// =============================================================================
// VIDEO PLAYER & STUDIO AUDIO (6 MP3 TRACKS + EXPANDED 6-STEP REVIT SCRIPTS)
// =============================================================================
const STUDIO_AUDIO_TRACKS = {
    'bridge:2.1': './audio/narration_bai_2_1_setup.mp3',
    'bridge:2.4': './audio/narration_bai_2_4_tru_suoi_cho.mp3',
    'bridge:2.5': './audio/narration_bai_2_5_rebar.mp3',
    'bridge:2.6': './audio/narration_bai_2_6_coupler.mp3',
    'bridge:2.7': './audio/narration_bai_2_7_dam_i.mp3',
    'bridge:2.11': './audio/narration_bai_2_11_param.mp3'
};

const DETAILED_VIDEO_SCRIPTS = Object.assign({
    'bridge:2.4': [
        { t: 'Bước 1: Đọc Hồ Sơ Cầu Suối Chợ N2 (02. Sub/03. TRU_N2)', at: 0, menu: '02. Sub → 03. TRU_N2 → TOA DO COC & BE MO TRU_N2.xlsx', action: '3 Nhịp · T1 & T2', clicks: ['1. Mở 01. Gen-N2 & 02. Sub trên Drive', '2. Đọc sơ đồ 18.6 + 24.54 + 18.6m', '3. Kiểm tra tọa độ Trụ T1 & Trụ T2'], props: [['Dự án', 'Cầu Suối Chợ N2 (Km7+677)'], ['Tâm Trụ T1', 'X=1218309.30, Y=608501.60'], ['Tâm Trụ T2', 'X=1218330.54, Y=608488.78']], browser: '02. Sub > 03. TRU_N2', d: 'Mở hồ sơ thực tế Cầu Suối Chợ Nhánh 2 dài 75.59m gồm 3 nhịp 18.6 + 24.54 + 18.6m, bề rộng 10.5m, tra chính xác tọa độ VN-2000 tâm hai trụ giữa T1 và T2.' },
        { t: 'Bước 2: Chọn Template & Bật Can Host Rebar = Yes', at: 20, menu: 'File → New → Family → Metric Structural Framing / Generic Model', action: 'Can Host Rebar = Yes', clicks: ['1. Mở Family Template kết cấu', '2. Bật Family Category: Bridge Piers', '3. Tick chọn Can Host Rebar = Yes'], props: [['Can Host Rebar', 'Checked (Yes) ✔'], ['Material', 'Concrete C30 (T1–T2)'], ['Mục tiêu', 'Đặt thép 21.00t chuẩn']], browser: 'Properties > Structural', d: 'Chọn đúng Category kết cấu và bắt buộc tick chọn thuộc tính Can Host Rebar = Yes ngay từ bước tạo Family để về sau có thể bố trí cốt thép 3D trơn tru.' },
        { t: 'Bước 3: Dựng Bệ Trụ (150.26 m³) & Thân Trụ (59.74 m³)', at: 35, menu: 'Create → Extrusion / Blend → Reference Planes (Lock)', action: 'Bệ + Thân Trụ C30', clicks: ['1. Khóa Reference Planes theo tâm T1/T2', '2. Dựng Bệ trụ C30 (4 cọc/trụ)', '3. Dựng Thân trụ C30 liên kết lên cao độ Xà mũ'], props: [['Bệ 2 Trụ', '150.258 m³ (9.15t thép)'], ['Thân 2 Trụ', '59.742 m³ (2.41t thép)'], ['Móng trụ', '4 cọc khoan nhồi / trụ']], browser: '3D Views > Trụ T1–T2', d: 'Khóa chặt hệ mặt phẳng tham chiếu, dựng khối bệ trụ C30 (150.26 m³) nằm trên 4 cọc khoan nhồi mỗi trụ và khối thân trụ C30 (59.74 m³) nối lên đáy xà mũ.' },
        { t: 'Bước 4: Dựng Xà Mũ Vát (68.97 m³) & Đá Kê Gối', at: 50, menu: 'Create → Swept Blend / Extrusion → Xà mũ & Đá kê gối', action: 'Xà mũ C30 + 16 Chốt', clicks: ['1. Dựng Xà mũ vát 2 đầu (68.97 m³)', '2. Gắn Ụ chống xô (0.58 m³) + 16 chốt U5-R32', '3. Dựng Đá kê gối cho 28 gối trên T1–T2'], props: [['Xà mũ 2 Trụ', '68.970 m³ (9.44t thép)'], ['Ụ chống xô', '0.576 m³ + 16 chốt R32'], ['Gối trên trụ', '200×300×52 & 200×500×63']], browser: 'Elevations > Front (T1)', d: 'Dựng xà mũ trụ vát hai đầu bằng Extrusion/Swept Blend với tổng khối lượng 68.97 m³, bổ sung ụ chống xô 0.58 m³ cùng 16 thanh chốt mạ kẽm U5-R32 dài 650mm.' },
        { t: 'Bước 5: Đặt Ống Gen Cáp PT / Thép Xà Mũ & Check Clash', at: 64, menu: 'Collaborate → Interference Check → Rebar vs Anchor/Chốt', action: 'Kiểm tra xung đột 3D', clicks: ['1. Kiểm tra vùng giao thép chủ thân trụ & xà mũ', '2. Đặt ống gen/chốt neo chống xô U5-R32', '3. Chạy Interference Check sạch 0 va chạm'], props: [['Chốt chống xô', '16 thanh U5-R32 (L=650)'], ['Thép xà mũ', '9.441 tấn (06.THKL)'], ['Clash Check', '0 lỗi va chạm P1 ✔']], browser: '3D Views > Clash Check', d: 'Mô phỏng bố trí thép chủ đỉnh thân trụ giao với thép xà mũ và các chốt chống xô U5-R32, chạy kiểm tra xung đột 3D trước khi phát hành bản vẽ.' },
        { t: 'Bước 6: Đặt Trụ T1–T2 theo VN-2000 & Đối Soát 279.55 m³', at: 76, menu: 'View → Schedules → Structural Foundations/Columns BOQ', action: 'Khớp 279.55 m³ ✔', clicks: ['1. Đặt Trụ T1 & T2 đúng tọa độ VN-2000', '2. Xuất Schedule Bê tông & Cốt thép 2 Trụ', '3. Đối soát 279.546 m³ C30 & 21.001t thép'], props: [['Tổng BT 2 Trụ', '279.546 m³ C30'], ['Tổng Thép 2 Trụ', '21.001 tấn (06.THKL)'], ['Sai số cho phép', '< 2.0% ✔']], browser: 'Schedules > BOQ Trụ N2', d: 'Đặt hai trụ T1 và T2 đúng tọa độ VN-2000 của Cầu Suối Chợ Nhánh 2, xuất bảng thống kê và đối soát khớp mốc 279.546 m³ bê tông C30 và 21.001 tấn cốt thép.' }
    ],
    'bridge:2.7': [
        { t: 'Bước 1: So Sánh 3 Loại Dầm I Thật (I33 · I24.54 · I18.6)', at: 0, menu: '03. KCPT (Hố Voi) & 03. Sup (Suối Chợ N2)', action: 'I33 / I24.54 / I18.6', clicks: ['1. Đọc DAM I33 Cầu Hố Voi (16 dầm C50)', '2. Đọc I24.54 (7 dầm) & I18.6 (14 dầm) Suối Chợ', '3. Xác định bộ biến L_Span & H_Girder'], props: [['Cầu Hố Voi', '16 × I33 (233.79 m³ C50)'], ['Suối Chợ N2', '7×I24.54 + 14×I18.6 (131.09 m³)'], ['Bê tông dầm', 'C50 căng trước']], browser: '03. KCPT / 03. Sup', d: 'So sánh trực tiếp 3 loại dầm I bê tông C50 căng trước thật của hai dự án: 16 dầm I33 Cầu Hố Voi (233.79 m³) và 21 dầm I24.54 / I18.6 Cầu Suối Chợ Nhánh 2 (131.09 m³).' },
        { t: 'Bước 2: Mở Metric Generic Model Adaptive.rft & Đặt 2 Điểm', at: 18, menu: 'File → New → Family → Metric Generic Model Adaptive.rft', action: '2 Adaptive Points', clicks: ['1. Mở Metric Generic Model Adaptive.rft', '2. Đặt 2 Placement Points (Point 1 & 2)', '3. Nối Reference Line (3D Snapping)'], props: [['Template', 'Generic Model Adaptive'], ['Placement', '2 Adaptive Points (Đầu-Cuối)'], ['3D Snapping', 'Enabled ✔']], browser: 'Ref. Level > Adaptive', d: 'Mở template Metric Generic Model Adaptive.rft, đặt 2 điểm thích nghi đầu–cuối và nối bằng Reference Line bật chế độ 3D Snapping để dầm tự bám theo trắc dọc cầu.' },
        { t: 'Bước 3: Bật Always Vertical & Dựng 3 Tiết Diện Bầu–Thân–Bầu', at: 32, menu: 'Family Properties → Always Vertical = Checked → Create Form', action: 'Always Vertical ✔', clicks: ['1. Tick Always Vertical để tránh xoắn dầm', '2. Dựng tiết diện bầu đầu dầm & giữa nhịp', '3. Loft (Create Form) dọc Reference Line'], props: [['Always Vertical', 'Checked (Tránh xoắn) ✔'], ['Biến đổi tiết diện', 'Bầu đầu dầm → Sườn giữa'], ['Vật liệu', 'Concrete C50 (Precast)']], browser: '3D Views > Girder Form', d: 'Bắt buộc tick Always Vertical để mặt cắt dầm luôn thẳng đứng không bị xoắn theo độ dốc dọc, sau đó dựng tiết diện bầu đầu dầm và sườn giữa nhịp rồi Loft khối 3D.' },
        { t: 'Bước 4: Gán Biến Độ Vồng Camber & Cáp DƯL 12.7mm', at: 46, menu: 'Family Types → Camber_Z & Prestressing_Strands_12.7mm', action: 'Độ vồng & Cáp 12.7', clicks: ['1. Gán biến Camber_Z tại điểm giữa nhịp', '2. Khai báo số tao cáp 12.7mm theo loại dầm', '3. Test co giãn từ 18.6m → 24.54m → 33m'], props: [['Cáp I33 Hố Voi', '2.505 tấn (12.7mm)'], ['Cáp Suối Chợ N2', '4.96t (I24.54) + 6.71t (I18.6)'], ['Co giãn chiều dài', '18.6m / 24.54m / 33.0m ✔']], browser: 'Family Types > Params', d: 'Gán biến độ vồng ngược Camber và thông số cáp dự ứng lực 12.7mm, kiểm thử khả năng tự co giãn của duy nhất 1 Family cho cả 3 chiều dài nhịp 18.6m, 24.54m và 33m.' },
        { t: 'Bước 5: Rải Dầm Lên Đá Kê Gối & Bố Trí Dầm Ngang C35', at: 60, menu: 'Component → Place on Bearings → Dầm ngang & Ván khuôn C25', action: 'Xếp dầm + Dầm ngang', clicks: ['1. Đặt 16 dầm I33 (Hố Voi) / 21 dầm (Suối Chợ)', '2. Dựng Dầm ngang C35 liên kết ngang', '3. Rải tấm ván khuôn BT C25 (930 / 708 tấm)'], props: [['Dầm ngang C35', '20.44 m³ (HV) / 17.90 m³ (SC)'], ['Ván khuôn C25', '930 tấm (HV) / 708 tấm (SC)'], ['Bản LT nhiệt', '11.124 m³ C35 (Suối Chợ)']], browser: '3D Views > Superstructure', d: 'Đặt hệ dầm I lên đúng cao độ đỉnh gối cao su, bổ sung dầm ngang C35, tấm ván khuôn bê tông C25 và bản liên tục nhiệt C35 trên đỉnh trụ T1–T2 của Cầu Suối Chợ.' },
        { t: 'Bước 6: Xuất Schedule Dầm I C50 & Đối Soát 06.THKL', at: 72, menu: 'View → Schedules → Structural Framing (Girder BOQ)', action: 'Khớp 06.THKL (<2%)', clicks: ['1. Xuất Schedule Structural Framing', '2. Nhóm theo Girder Type (I33/I24.54/I18.6)', '3. Đối soát 233.79 m³ (HV) & 131.09 m³ (SC)'], props: [['Mốc Hố Voi', '233.789 m³ C50 · 25.14t thép'], ['Mốc Suối Chợ N2', '131.094 m³ C50 · 13.20t thép'], ['Đánh giá QA/QC', 'Sai số < 2.0% ✔']], browser: 'Schedules > Girder BOQ', d: 'Xuất bảng thống kê Structural Framing và đối soát thể tích bê tông C50 cùng khối lượng cốt thép thường khớp sát mốc 06.THKL của cả hai cầu.' }
    ],
    'bridge:2.1': [
        { t: 'Bước 1: Đọc Hồ Sơ 01.TONG QUAN & Tọa độ Cầu Hố Voi', at: 0, menu: '01. TONG QUAN → TOA DO CAU HO VOI.xlsx', action: '1×33m · B=25m', clicks: ['1. Mở 01. TONG QUAN trên Drive', '2. Đọc 1. BTC CAU HO VOI_1x33.DWG', '3. Kiểm tra 17 cọc M1 + 11 cọc M2'], props: [['Sơ đồ nhịp', '1 × 33.0 m (16×I33)'], ['Chiều dài / Rộng', '56.858 m / 25.0 m'], ['Tổng số cọc', '28 cọc D1000']], browser: '01. TONG QUAN (Drive)', d: 'Tải bộ 7 thư mục hồ sơ thiết kế kỹ thuật từ Google Drive, bắt đầu từ thư mục 01. TONG QUAN và file TOA DO CAU HO VOI.xlsx để nắm rõ sơ đồ 1 nhịp 33m, bề rộng 25m và 16 dầm I33.' },
        { t: 'Bước 2: Thiết lập Hệ Tọa Độ VN-2000 (< 33km Internal Origin)', at: 26, menu: 'Manage → Coordinates → Specify Coordinates at Point', action: 'Shared Coordinates', clicks: ['1. Giữ Mố M1 gần Internal Origin (0,0)', '2. Nhập VN-2000 G(1223541.34, 605926.81)', '3. Publish Coordinates sang file Link'], props: [['Mố M1 (Tâm G)', 'X=1223541.34, Y=605926.81'], ['Mố M2 (Tâm G)', 'X=1223575.89, Y=605911.64'], ['Bán kính an toàn', '< 33 km ✔']], browser: 'Site > Survey Point', d: 'Thiết lập hệ tọa độ chuẩn VN-2000 trong file Master Coordinates, giữ mô hình nằm gần gốc Internal Origin dưới 33 km để hình học không bị sai số.' },
        { t: 'Bước 3: Tách Federated Model (Sub / Super / Rebar < 300MB)', at: 39, menu: 'Collaborate → Link Revit → By Shared Coordinates', action: 'Federated Model', clicks: ['1. Tách File Substructure (2 Mố + 28 Cọc)', '2. Tách File Superstructure (16 Dầm I33)', '3. Tách riêng File Rebar & Coupler'], props: [['File Sub', '2 Mố C30 + 28 Cọc D1000'], ['File Super', '16 Dầm I33 C50 + BMC'], ['Ngưỡng dung lượng', '< 250–300 MB / file']], browser: 'Revit Links > Shared', d: 'Chia nhỏ mô hình theo chiến lược Federated Model thành 3 file riêng biệt gồm kết cấu phần dưới (2 mố & 28 cọc), kết cấu phần trên (16 dầm I33) và file cốt thép riêng để mỗi file dưới 300MB.' },
        { t: 'Bước 4: Phân 5 Worksets Chuẩn & Đặt Tên File ISO 19650', at: 55, menu: 'Collaborate → Worksets → ISO 19650 Naming', action: '[A2][C01] Ready', clicks: ['1. Tạo 5 Worksets (01_Grids → 05_Rebar)', '2. Đặt tên HTC-BCM-BR-KM13+593_CAUHOVOI', '3. Kiểm tra QA/QC trước khi dựng Mố'], props: [['Tên file chuẩn', 'HTC-BCM-BR-KM13+593...'], ['Worksets', '5 Worksets chuẩn cầu'], ['Trạng thái CDE', '[A2][C01]']], browser: 'Worksets > Active', d: 'Phân chia 5 Worksets chuẩn gồm lưới trục, phần dưới, phần trên, gối khe co giãn và cốt thép, đặt tên file chuẩn ISO 19650 trước khi triển khai các bài tiếp theo.' }
    ],
    'bridge:2.5': [
        { t: 'Bước 1: Mở Template Metric Rebar Shape.rft & Chọn 2D/3D', at: 0, menu: 'File → New → Family → Metric Rebar Shape.rft', action: 'Template Rebar Shape', clicks: ['1. File → New → Family', '2. Chọn Metric Rebar Shape.rft', '3. Bật Multi-Planar cho đai xoắn D1000'], props: [['Template', 'Metric Rebar Shape.rft'], ['Shape Def.', 'Planar / Multi-Planar'], ['Dự án', 'Cầu Hố Voi (Km13+593)']], browser: 'Families > Rebar Shapes', d: 'Mở đúng template Metric Rebar Shape.rft. Với thép chữ U bản mặt cầu hay thép đai mố M1 giữ mặc định 2D (Planar), còn với đai xoắn cọc khoan nhồi D1000 thì bật chế độ Multi-Planar để tạo hình xoắn 3D.' },
        { t: 'Bước 2: Dựng Reference Planes & Gán Shared Parameter A, B, C, D', at: 20, menu: 'Create → Reference Plane → Dimension → Label (Shared)', action: 'Shared Params A, B, C', clicks: ['1. Kẻ Reference Planes (RP)', '2. Đo Dimension từng đoạn thẳng', '3. Gán Shared Parameter A, B, C, D'], props: [['Label A', 'Shared (GUID chuẩn)'], ['Label B', 'Shared (GUID chuẩn)'], ['Label C', 'Shared (GUID chuẩn)']], browser: 'Ref. Level (Floor Plan)', d: 'Dựng hệ mặt phẳng tham chiếu Reference Planes và đo kích thước các đoạn thẳng. Bắt buộc gán Label bằng Shared Parameter chuẩn của Revit (A, B, C, D) — tuyệt đối không tự tạo Family Parameter bằng tay.' },
        { t: 'Bước 3: Vẽ Rebar Line, Khóa Đầu Mút & Chọn Major Segment', at: 39, menu: 'Create → Rebar Line → Lock → Major Segment', action: 'Vẽ & Khóa Rebar Line', clicks: ['1. Chọn công cụ Rebar Line', '2. Vẽ bám Reference Planes & Lock', '3. Tick Major Segment cạnh chính'], props: [['Line Style', 'Rebar Line'], ['Constraints', 'Locked to Ref. Planes'], ['Major Segment', 'Checked (Cạnh B)']], browser: 'Ref. Level > Rebar Shape', d: 'Dùng lệnh Rebar Line vẽ đường tâm thanh thép và khóa chặt các đầu mút vào mặt phẳng tham chiếu, sau đó chọn cạnh chính làm Major Segment để định hướng uốn.' },
        { t: 'Bước 4: Thiết lập Bán Kính Uốn TCVN 5574 / BS 8666 trong Bar Type', at: 52, menu: 'Structure → Rebar → Edit Type → Standard Bend Diameter', action: 'Bend Dia: 4d / 7d', clicks: ['1. Chọn Rebar Bar Type (D16/D25)', '2. Đặt Bend Dia = 4d (D<=16)', '3. Đặt Bend Dia = 7d (D>=20)'], props: [['D <= 16mm', '4 × d (TCVN / BS 8666)'], ['D >= 20mm', '7 × d (TCVN / BS 8666)'], ['Hook 90°', '12 × d (>= 150mm)']], browser: 'Families > Structural Rebar', d: 'Mở Rebar Bar Type trong dự án Cầu Hố Voi để thiết lập đường kính trục uốn tối thiểu theo TCVN 5574 và BS 8666: 4d với thép D<=16mm, và 7d với thép từ D20 trở lên.' },
        { t: 'Bước 5: Load vào Mố M1 & 28 Cọc D1000 — Kiểm tra Bar Length', at: 70, menu: 'Load into Project → Structure → Rebar → Place in Host', action: 'Test trên Mố M1 & Cọc', clicks: ['1. Load into Project (Cầu Hố Voi)', '2. Đặt thép vào Mố M1 / Cọc D1000', '3. Soi A, B, C & Bar Length'], props: [['Host', 'Mố M1 & 28 Cọc D1000'], ['Shape Code', '21 (Chữ U) / 77 (Xoắn)'], ['Bar Length', 'Tự động khai triển']], browser: '3D Views > {3D - KCPD}', d: 'Nạp Family vào mô hình Mố M1 và 28 cọc khoan nhồi D1000 của Cầu Hố Voi, đặt thử nhóm thanh thép rồi kiểm tra các đoạn A, B, C và chiều dài cắt Bar Length.' },
        { t: 'Bước 6: Xuất Bảng BBS & Đối Soát Khối Lượng 06.THKL', at: 83, menu: 'View → Schedules → Structural Rebar Schedule (BBS)', action: 'Đối soát 06.THKL', clicks: ['1. Mở Rebar Schedule (BBS)', '2. Kiểm tra cột A, B, C, Weight_kg', '3. Đối soát 147.07t Mố & 110.23t Cọc'], props: [['Thép Mố M1-M2', '147.07 tấn (06.THKL)'], ['Thép 28 Cọc', '110.23 tấn (06.THKL)'], ['Sai số cho phép', '< 2.0% ✔']], browser: 'Schedules > Rebar BBS', d: 'Xuất bảng thống kê cốt thép BBS và đối soát tổng khối lượng khớp với hồ sơ 06.THKL của Cầu Hố Voi (147.07 tấn thép mố, 110.23 tấn thép cọc).' }
    ],
    'bridge:2.6': [
        { t: 'Bước 1: Mở Template Metric Structural Rebar Coupler.rft', at: 0, menu: 'File → New → Family → Metric Structural Rebar Coupler.rft', action: 'Template Coupler', clicks: ['1. File → New → Family', '2. Chọn Metric Structural Rebar Coupler.rft', '3. Kiểm tra Bar Size 1 & Bar Size 2'], props: [['Template', 'Rebar Coupler.rft'], ['Liên kết sẵn', 'Bar Size 1 & Bar Size 2'], ['Dự án', 'Cầu Hố Voi (5,376 bộ)']], browser: 'Families > Rebar Couplers', d: 'Mở đúng mẫu Metric Structural Rebar Coupler.rft. Mẫu này có sẵn hai trục liên kết trực tiếp vào đầu hai thanh cốt thép nên khi đổi đường kính, ống nối tự động bám theo.' },
        { t: 'Bước 2: Dựng Khối 3D Ống Nối (Revolve) & Gán Biến OD, Len', at: 26, menu: 'Create → Revolve → Dimension → Coupler_OD / Coupler_Len', action: 'Dựng 3D Revolve', clicks: ['1. Create → Revolve quanh trục tâm', '2. Vát mép 2 đầu ống nối ren', '3. Gán biến Coupler_OD & Coupler_Len'], props: [['Geometry', 'Revolve 360° (Vát mép)'], ['Coupler_OD', '46 mm (D32)'], ['Coupler_Len', '92 mm (D32)']], browser: '3D Views > {3D Coupler}', d: 'Dùng lệnh Revolve dựng khối ba chiều ống nối ren có vát mép hai đầu và gán biến đường kính ngoài Coupler_OD cùng chiều dài ống nối Coupler_Len.' },
        { t: 'Bước 3: Nạp Lookup Table CSV & Viết Công Thức size_lookup()', at: 38, menu: 'Family Types → Manage Lookup Tables → Import CSV', action: 'size_lookup() CSV', clicks: ['1. Family Types → Manage Lookup Tables', '2. Import Coupler_Catalogue_Lookup.csv', '3. Nhập công thức size_lookup(...)'], props: [['Lookup CSV', 'Coupler_Catalogue.csv'], ['Formula OD', 'size_lookup(..., Bar_Dia)'], ['Cỡ áp dụng', 'D20 · D25 · D32 · D40']], browser: 'Family Types > Formulas', d: 'Mở Family Types, bấm Manage Lookup Tables nạp file CSV catalogue, sau đó viết công thức size_lookup() để 1 Family tự động đổi kích thước cho mọi cỡ thép D20–D40.' },
        { t: 'Bước 4: Cấu hình End Treatment & Khe Hở Tâm Gap = 4mm', at: 55, menu: 'Structure → Rebar Coupler → Edit Type → End Treatment', action: 'Gap_Center = 4mm', clicks: ['1. Chọn Type Coupler trong dự án', '2. Gán End Treatment: Parallel Thread', '3. Đặt Gap = 4mm (Trừ -2mm/đầu)'], props: [['End Treatment', 'Parallel Thread (Ren song song)'], ['Gap_Center', '4.0 mm'], ['Bar Cut Adj.', '-2.0 mm / đầu thanh']], browser: 'Type Properties > Coupler', d: 'Mở Type Properties của ống nối để cấu hình End Treatment dạng ren song song và khai báo khe hở tâm 4mm, giúp Revit tự trừ đúng 2mm cho mỗi đầu thanh thép khi xuất BBS.' },
        { t: 'Bước 5: Đặt Nối So Le 50% Trên 28 Cọc D1000 Cầu Hố Voi', at: 72, menu: 'Structure → Rebar Coupler → Place Between Two Bars', action: 'So le 50% >= 600mm', clicks: ['1. Chọn 2 thanh thép nối đầu nhau', '2. Bố trí so le tối đa 50% mặt cắt', '3. Kiểm tra khoảng hở đầm bê tông'], props: [['Tỷ lệ nối', 'Max 50% / 1 mặt cắt'], ['Khoảng so le', '>= 600–700 mm'], ['4 Cỡ nối', 'D32-32 · 32-25 · 25-20 · 20-20']], browser: '3D Views > Cọc D1000', d: 'Đặt các ống nối so le tối đa 50% số thanh trên một mặt cắt, khoảng cách hai mặt cắt nối tối thiểu 600–700mm và kiểm tra khoảng hở đầm bê tông.' },
        { t: 'Bước 6: Xuất Coupler Schedule & Đối Soát Đủ 5,376 Bộ (06.THKL)', at: 84, menu: 'View → Schedules → Structural Rebar Coupler Schedule', action: 'Khớp 5,376 bộ ✔', clicks: ['1. Tạo Structural Rebar Coupler Schedule', '2. Group by Type & Bar Size', '3. Đối soát 528 + 816 + 1,344 + 2,688'], props: [['D32-D32-25', '528 bộ (06.THKL)'], ['D32-D25 / 25-20', '816 / 1,344 bộ'], ['D20-D20', '2,688 bộ (Tổng 5,376)']], browser: 'Schedules > Coupler BOQ', d: 'Tạo bảng Structural Rebar Coupler Schedule, nhóm theo từng cỡ nối và đối soát đủ 5,376 bộ với file 0. THKL CAU HO VOI.xlsx.' }
    ],
    'bridge:2.11': [
        { t: 'Bước 1: Phân biệt 4 Loại Parameter (Family/Project/Shared/Global)', at: 0, menu: 'Manage → Parameters (Project / Shared / Global)', action: '4 Loại Parameter', clicks: ['1. Hình học nội bộ → Family Param', '2. Lọc 1 file → Project Param', '3. Tag & BOQ đa Link → Shared Param'], props: [['Family Param', 'L_Wing, Skew_Angle'], ['Shared Param', 'WBS_Pour, Uniclass (GUID)'], ['Global Param', 'Khe co giãn = 40mm']], browser: 'Manage > Settings', d: 'Phân biệt rạch ròi 4 loại tham biến: hình học nội bộ dùng Family, lọc 1 file dùng Project, Tag & gộp BOQ đa Link bắt buộc dùng Shared, khóa khe hở chung dùng Global Parameter.' },
        { t: 'Bước 2: Khóa 1 File SharedParameters.txt Duy Nhất (Read-only)', at: 26, menu: 'Manage → Shared Parameters → Browse (CDE Read-only)', action: 'Quản lý GUID chuẩn', clicks: ['1. Tạo 1 file SharedParameters.txt gốc', '2. Đặt Read-only trên CDE / ACC', '3. Không xóa & tạo lại biến trùng tên'], props: [['Master File', 'HTC_SharedParams.txt'], ['Phân quyền', 'Read-only cho Modeler'], ['GUID Rule', '100% Duy nhất toàn DA']], browser: 'CDE > 00_BIM_Standards', d: 'Thiết lập duy nhất 1 file Shared Parameters đặt chế độ Read-only trên CDE. Tuyệt đối không xóa rồi tạo lại biến cùng tên vì sẽ làm thay đổi GUID gây mất dữ liệu Tag và Schedule.' },
        { t: 'Bước 3: Phân Tách Chuẩn Instance vs Type Parameter', at: 43, menu: 'Manage → Project Parameters → Add → Instance / Type', action: 'Instance vs Type', clicks: ['1. WBS_Pour_Sequence → Instance', '2. Concrete_Grade → Instance/Type', '3. Bearing_Manufacturer → Type'], props: [['WBS_Pour', 'Instance (Theo đợt đổ)'], ['Rebar Partition', 'Instance (M1 / M2 / CKN)'], ['Manufacturer', 'Type (Dùng chung)']], browser: 'Parameter Properties', d: 'Phân tách chuẩn giữa Instance và Type: mã đợt đổ bê tông theo 05.TCTC thay đổi theo từng bệ mố, thân mố, cọc nên là Instance; mã nhà sản xuất gối cầu dùng chung đặt là Type.' },
        { t: 'Bước 4: Quy Tắc Đặt Tên Có Tiền Tố Bộ Môn (Naming Convention)', at: 60, menu: 'Parameter Naming → HTC_STR_ / HTC_ISO_ / HTC_WBS_', action: 'Tiền tố chuẩn hóa', clicks: ['1. Nhóm ISO: HTC_ISO_Uniclass', '2. Nhóm Kết cấu: HTC_STR_Concrete', '3. Nhóm Tiến độ: HTC_WBS_Pour'], props: [['Prefix ISO', 'HTC_ISO_Uniclass_Ss'], ['Prefix STR', 'HTC_STR_ConcreteGrade'], ['Prefix WBS', 'HTC_WBS_PourSeq']], browser: 'Shared Parameter Groups', d: 'Áp dụng quy tắc đặt tên có tiền tố bộ môn rõ ràng giúp tìm kiếm và lọc nhanh hàng trăm tham biến trong bảng thống kê.' },
        { t: 'Bước 5: Kiểm Soát QA/QC Dữ Liệu Trống bằng Working Schedule', at: 68, menu: 'View → Schedules → Multi-Category → Filter (is blank)', action: '0% Ô dữ liệu trống', clicks: ['1. Tạo Working Schedule lọc "is blank"', '2. Bật View Filter tô màu C30/C35/C50', '3. Sửa sạch 100% trước khi phát hành'], props: [['Filter C30', 'Màu Xanh (Mố & Cọc)'], ['Filter C35', 'Màu Cam (BMC & Dầm ngang)'], ['Filter C50', 'Màu Tím (16 Dầm I33)']], browser: 'Schedules > QAQC_Check', d: 'Tạo Working Schedule lọc các ô tham biến bị bỏ trống và bật View Filter tô màu theo mác bê tông C30, C35, C50 để kiểm soát chất lượng Cầu Hố Voi tức thì.' },
        { t: 'Bước 6: Ánh Xạ Shared Parameters sang IFC / COBie (LOD 500)', at: 82, menu: 'File → Export → IFC → Modify Setup → Property Sets', action: 'Bàn giao IFC/COBie', clicks: ['1. File → Export → IFC4.3', '2. Bật Export user defined Psets', '3. Kiểm tra dữ liệu vận hành cầu'], props: [['Định dạng', 'IFC 4.3 (Bridge) / COBie'], ['Property Set', 'Pset_BridgeCommon'], ['Trạng thái', 'Sẵn sàng bảo trì LOD 500']], browser: 'Export > IFC4.3 Bridge', d: 'Ánh xạ toàn bộ Shared Parameters sang chuẩn IFC/COBie để bàn giao hồ sơ hoàn công và quản lý bảo trì công trình Cầu Hố Voi lâu dài.' }
    ]
}, window.EXTRA_DETAILED_VIDEO_SCRIPTS || {});

function getEnrichedVideoScenes(course, lesson) {
    const key = `${course.id}:${lesson.id}`;
    if (window.EXTRA_DETAILED_VIDEO_SCRIPTS && window.EXTRA_DETAILED_VIDEO_SCRIPTS[key]) return window.EXTRA_DETAILED_VIDEO_SCRIPTS[key];
    if (DETAILED_VIDEO_SCRIPTS[key]) return DETAILED_VIDEO_SCRIPTS[key];
    const proj = getProjectForCourse(course.id);
    const ctx = getLessonContinuity(course.id, lesson.id);
    const menus = [`File → Open → ${proj.code} (INPUT)`, `Structure / Modify → Thao tác chính`, `Properties → Kiểm tra Sơ đồ & Tham biến`, `View → Schedules → Nghiệm thu QA/QC`];
    const actions = ['1. Chuẩn bị INPUT', '2. Thao tác trên Revit', '3. Kiểm tra 3D & Lỗi', '4. Nghiệm thu OUTPUT'];
    return (lesson.video || []).map((sc, i) => ({
        t: sc.t, at: i * 15, menu: menus[i] || `Bước ${i + 1}`, action: actions[i] || `Bước ${i + 1}`,
        clicks: [`1. Mở gói ${ctx.d ? ctx.d.lb : proj.code}`, `2. Thực hiện: ${sc.t}`, `3. Kiểm tra theo chuẩn BIM`],
        props: [['Dự án', proj.code], ['Bước', `${i + 1} / ${(lesson.video || []).length}`], ['Trạng thái', 'Chuẩn BIM']],
        browser: i === 3 ? 'Schedules > BOQ & QA/QC' : '3D Views > {3D}',
        d: `${sc.d} ${i === 0 ? `Đầu vào: ${ctx.i}.` : (i === 1 ? `Áp dụng: ${lesson.pro}` : (i === 2 ? `Lưu ý hiện trường: ${lesson.pitfall || 'Kiểm tra đơn vị và tham biến.'}` : `Đầu ra: ${ctx.o}.`))}`
    }));
}

function buildStepVisualHTML(course, lesson, scenes, idx) {
    const sc = scenes[idx] || scenes[0];
    const proj = getProjectForCourse(course.id);
    const isDiagramStep = (scenes.length >= 6 && (idx === 2 || idx === 4)) || (scenes.length < 6 && idx === 2);
    const isScheduleStep = idx === scenes.length - 1;
    let centerHtml = '';
    if (isDiagramStep) {
        centerHtml = `<div class="bg-white rounded-lg p-2 border border-teal-400/70 shadow-inner">${getDiagramSVG(lesson.svg)}</div>`;
    } else if (isScheduleStep) {
        const qaqc = lesson.qaqc || ['Đúng tiêu chuẩn BIM', '0 Warnings', 'Khớp BOQ'];
        centerHtml = `<div class="bg-slate-950 rounded-lg p-3 border border-emerald-500/40 space-y-2 text-left"><div class="text-[10px] font-mono font-bold text-emerald-400 uppercase flex items-center justify-between"><span><i class="fa-solid fa-table mr-1"></i>REVIT SCHEDULE &amp; QA/QC</span><span>${proj.code}</span></div>${qaqc.map(q => `<div class="p-1.5 rounded bg-slate-900 border border-emerald-500/30 text-[11px] text-emerald-200 flex items-center gap-2"><i class="fa-solid fa-circle-check text-emerald-400 shrink-0"></i><span>${q}</span></div>`).join('')}</div>`;
    } else {
        const snipLines = (lesson.snippet || '').split('\n').slice(0, 4);
        centerHtml = `<div class="bg-slate-950 rounded-lg p-3 border border-indigo-500/40 space-y-2 text-left relative overflow-hidden"><div class="flex items-center justify-between text-[10px] font-mono text-amber-300 font-bold border-b border-slate-800 pb-1.5"><span><i class="fa-solid fa-crosshairs mr-1"></i>${sc.menu}</span><span class="relative flex h-2.5 w-2.5"><span class="revit-pulse absolute inline-flex h-full w-full rounded-full bg-amber-400"></span><span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span></span></div><div class="space-y-1">${(sc.clicks || []).map(cl => `<div class="text-[11px] text-white font-semibold bg-indigo-950/60 border border-indigo-500/30 px-2 py-1 rounded flex items-center gap-1.5"><i class="fa-solid fa-computer-mouse text-amber-400 text-[10px]"></i><span>${cl}</span></div>`).join('')}</div><div class="p-2 rounded bg-slate-900/90 font-mono text-[10px] text-emerald-300 space-y-0.5 overflow-x-auto">${snipLines.map(l => `<div class="truncate">${l.replace(/</g, '&lt;')}</div>`).join('')}</div></div>`;
    }
    return `<div class="w-full max-w-[680px] bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-2xl text-left"><div class="px-3 py-1.5 bg-slate-800 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono"><div class="flex items-center gap-1.5"><span class="w-4 h-4 rounded bg-indigo-600 text-white font-extrabold flex items-center justify-center text-[9px]">R</span><span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">File</span><span class="px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold">Structure</span><span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Manage</span><span class="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">View</span></div><span class="text-teal-300 font-bold truncate">${proj.code} · ${sc.action}</span></div><div class="p-3 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-stretch"><div class="md:col-span-3 p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5"><div class="text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1">Properties</div>${(sc.props || []).map(pr => `<div class="text-[10px]"><div class="text-slate-500">${pr[0]}</div><div class="font-mono font-bold text-amber-300 truncate">${pr[1]}</div></div>`).join('')}</div><div class="md:col-span-6 flex flex-col justify-center">${centerHtml}</div><div class="md:col-span-3 p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5"><div class="text-[9px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1">Project Browser</div><div class="text-[10px] text-slate-400 space-y-1 font-mono"><div>▸ Views (all)</div><div class="pl-2 text-emerald-300 font-bold bg-emerald-950/60 rounded px-1 py-0.5 truncate">▾ ${sc.browser || '3D Views'}</div><div>▸ Schedules/BOQ</div><div>▸ Families</div><div class="pt-1 text-[9px] text-indigo-300">Bước ${idx + 1}/${scenes.length}</div></div></div></div></div>`;
}

function formatMMSS(sec) { const s = Math.max(0, Math.floor(sec || 0)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function hasStudioAudio(courseId, lessonId) { return !!STUDIO_AUDIO_TRACKS[`${courseId}:${lessonId}`]; }
function getStudioAudioUrl(key) { return STUDIO_AUDIO_TRACKS[key] || null; }

function bindStudioAudioElement(key) {
    const audio = document.getElementById('vp-studio-audio');
    const wrap = document.getElementById('vp-native-audio-wrap');
    const hint = document.getElementById('vp-studio-hint-bar');
    if (!audio) return;
    const isStudio = !!STUDIO_AUDIO_TRACKS[key];
    if (wrap) wrap.classList.toggle('hidden', !isStudio);
    if (hint) hint.classList.toggle('hidden', isStudio);
    if (!isStudio) { try { audio.pause(); } catch (e) {} audio.removeAttribute('src'); audio.dataset.key = ''; return; }
    if (audio.dataset.key !== key) {
        audio.src = getStudioAudioUrl(key);
        audio.dataset.key = key;
        audio.volume = 1.0;
        audio.load();
    }
    audio.onerror = () => {
        if (vpPlaying && vpVoiceOn) {
            const { course, lesson } = getCurLessonData();
            const scenes = getEnrichedVideoScenes(course, lesson);
            const sc = scenes[vpScene] || scenes[0];
            runStepWithOptionalTTS(sc, scenes.length, true);
        }
    };
    audio.onplay = () => {
        vpPlaying = true;
        const b = document.getElementById('vp-play-btn'); if (b) b.innerHTML = '<i class="fa-solid fa-pause"></i> Tạm dừng';
        const d = document.getElementById('vp-live-dot'); if (d) d.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse';
        const st = document.getElementById('vp-audio-status'); if (st) st.textContent = audio.muted ? 'Đang chạy bài giảng (Đã tắt tiếng)' : '🔊 Đang phát giọng đọc Studio Tiếng Việt (MP3)...';
    };
    audio.onpause = () => {
        if (!audio.ended) {
            vpPlaying = false;
            const b = document.getElementById('vp-play-btn'); if (b) b.innerHTML = '<i class="fa-solid fa-play"></i> Phát bài giảng (Studio VN)';
            const d = document.getElementById('vp-live-dot'); if (d) d.className = 'w-2.5 h-2.5 rounded-full bg-slate-500';
        }
    };
    audio.ontimeupdate = () => {
        const dur = audio.duration || 95, cur = audio.currentTime || 0;
        document.getElementById('vp-pfill').style.width = `${Math.min(100, (cur / dur) * 100)}%`;
        document.getElementById('vp-t-cur').textContent = formatMMSS(cur);
        document.getElementById('vp-t-tot').textContent = formatMMSS(dur);
        const { course, lesson } = getCurLessonData();
        const scenes = getEnrichedVideoScenes(course, lesson);
        let targetIdx = 0;
        for (let i = 0; i < scenes.length; i++) if (cur >= (scenes[i].at || 0)) targetIdx = i;
        if (targetIdx !== vpScene) { vpScene = targetIdx; renderVideoScene(false); }
    };
    audio.onended = () => { stopVideo(); const st = document.getElementById('vp-audio-status'); if (st) st.textContent = '✔ Đã hoàn thành bài giảng Studio Tiếng Việt'; };
}

// v3.0 Vietnamese Speech Synthesis Engine (handles async voiceschanged, natural voice ranking, sentence chunking & Chrome 15s keepalive)
let vpTTSKeepalive = null;
let vpSelectedVoiceURI = '';
window.__activeUtter = null;

function getAllVietnameseVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis.getVoices) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const vi = all.filter(v => /^vi(-|_|$)/i.test(v.lang) || /vietnam|hoaimy|namminh|tieng viet|linh/i.test(v.name || ''));
    const score = v => {
        const n = (v.name || '').toLowerCase();
        if (n.includes('hoaimy') && n.includes('natural')) return 100;
        if (n.includes('namminh') && n.includes('natural')) return 95;
        if (n.includes('google') && n.includes('tiếng việt')) return 90;
        if (n.includes('google')) return 85;
        if (n.includes('linh') || n.includes('natural')) return 80;
        if (n.includes('microsoft')) return 75;
        return 50;
    };
    return vi.sort((a, b) => score(b) - score(a));
}

function getVietnameseTTSVoice() {
    const list = getAllVietnameseVoices();
    if (!list.length) return null;
    if (vpSelectedVoiceURI) {
        const picked = list.find(v => v.voiceURI === vpSelectedVoiceURI);
        if (picked) return picked;
    }
    return list[0];
}

function populateVoiceSelector() {
    const sel = document.getElementById('vp-voice-select');
    if (!sel) return;
    const viList = getAllVietnameseVoices();
    if (!viList.length) {
        sel.innerHTML = '<option value="">Giọng mặc định trình duyệt (vi-VN)</option>';
        return;
    }
    const cur = vpSelectedVoiceURI || viList[0].voiceURI;
    sel.innerHTML = viList.map(v => `<option value="${v.voiceURI.replace(/"/g, '&quot;')}" ${v.voiceURI === cur ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('');
    vpSelectedVoiceURI = cur;
}

function onVoiceSelectChange(val) {
    vpSelectedVoiceURI = val || '';
    if (vpPlaying) {
        const { course, lesson } = getCurLessonData();
        if (course && lesson && !hasStudioAudio(course.id, lesson.id)) {
            const scenes = getEnrichedVideoScenes(course, lesson);
            runStepWithOptionalTTS(scenes[vpScene] || scenes[0], scenes.length);
        }
    }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            populateVoiceSelector();
            if (activeCourseId && activeLessonId && !vpPlaying) renderVideoScene(false);
        });
    } catch (e) {}
}

function stopTTSPlayback() {
    clearInterval(vpTTSKeepalive);
    vpTTSKeepalive = null;
    window.__activeUtter = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
    }
}

function splitSpeechChunks(text) {
    const clean = (text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const rawParts = clean.split(/(?<=[.!?。;:])\s+/);
    const chunks = [];
    let buf = '';
    rawParts.forEach(p => {
        if ((buf + ' ' + p).trim().length <= 175) buf = (buf + ' ' + p).trim();
        else { if (buf) chunks.push(buf); buf = p.trim(); }
    });
    if (buf) chunks.push(buf);
    return chunks.length ? chunks : [clean];
}

function speakVietnameseChunks(chunks, onAllDone, onErr) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !chunks.length) {
        if (onErr) onErr();
        return;
    }
    stopTTSPlayback();
    const voice = getVietnameseTTSVoice();
    let idx = 0;

    // Chrome desktop keepalive prevents long TTS sessions from pausing after ~15s
    vpTTSKeepalive = setInterval(() => {
        try {
            if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
                window.speechSynthesis.pause();
                window.speechSynthesis.resume();
            }
        } catch (e) {}
    }, 9000);

    const speakNext = () => {
        if (!vpPlaying && onAllDone) { stopTTSPlayback(); return; }
        if (idx >= chunks.length) {
            clearInterval(vpTTSKeepalive); vpTTSKeepalive = null;
            if (onAllDone) onAllDone();
            return;
        }
        const utter = new SpeechSynthesisUtterance(chunks[idx++]);
        if (voice) utter.voice = voice;
        utter.lang = (voice && voice.lang) ? voice.lang : 'vi-VN';
        utter.rate = vpSpeed;
        utter.volume = 1.0;
        window.__activeUtter = utter;
        utter.onend = () => { speakNext(); };
        utter.onerror = (ev) => {
            if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
            clearInterval(vpTTSKeepalive); vpTTSKeepalive = null;
            if (onErr) onErr();
        };
        window.speechSynthesis.speak(utter);
    };

    // Tiny 40ms delay avoids Chrome cancel()->speak() same-tick drop
    setTimeout(speakNext, 40);
}

function testVideoAudio() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Trình duyệt này không hỗ trợ giọng đọc TTS. Hãy mở trên Chrome hoặc Microsoft Edge.');
        return;
    }
    populateVoiceSelector();
    stopTTSPlayback();
    const voice = getVietnameseTTSVoice();
    const utter = new SpeechSynthesisUtterance('Xin chào kỹ sư! Hệ thống âm thanh bài giảng InfraBIM Pro Academy đã sẵn sàng hoạt động.');
    if (voice) utter.voice = voice;
    utter.lang = (voice && voice.lang) ? voice.lang : 'vi-VN';
    utter.rate = vpSpeed;
    utter.volume = 1.0;
    window.__activeUtter = utter;
    setTimeout(() => window.speechSynthesis.speak(utter), 40);
    showToast(voice ? `🔊 Đang thử loa bằng giọng: ${voice.name}` : '🔊 Đang thử loa bằng giọng mặc định Tiếng Việt (vi-VN)...');
}

function toEmbedVideoUrl(rawUrl) {
    if (!rawUrl) return null;
    const yt = rawUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/);
    if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
    const gd = rawUrl.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (gd) return `https://drive.google.com/file/d/${gd[1]}/preview`;
    return rawUrl;
}
function renderCustomVideoEmbed(key) {
    const box = document.getElementById('vp-custom-embed-box'), ifr = document.getElementById('vp-custom-iframe'), lnk = document.getElementById('vp-custom-open-link');
    if (!box || !ifr) return;
    const url = customVideosMap[key];
    if (!url) { box.classList.add('hidden'); ifr.src = ''; return; }
    box.classList.remove('hidden'); ifr.src = toEmbedVideoUrl(url); if (lnk) lnk.href = url;
}

function renderVideoScene(startPlayback = false) {
    const { course, lesson } = getCurLessonData();
    const key = `${course.id}:${lesson.id}`;
    const scenes = getEnrichedVideoScenes(course, lesson);
    const sc = scenes[vpScene] || scenes[0];
    const isStudio = hasStudioAudio(course.id, lesson.id);
    const hasSpeechAPI = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const viVoice = getVietnameseTTSVoice();
    populateVoiceSelector();
    bindStudioAudioElement(key);
    renderCustomVideoEmbed(key);
    document.getElementById('vp-scene-badge').textContent = `Bước ${vpScene + 1} / ${scenes.length}`;
    const mp = document.getElementById('vp-menu-path'); if (mp) mp.textContent = sc.menu;
    const ac = document.getElementById('vp-action-chip'); if (ac) ac.textContent = sc.action;
    document.getElementById('vp-sub-title').textContent = sc.t;
    document.getElementById('vp-sub-text').textContent = sc.d;
    document.getElementById('vp-stage').innerHTML = buildStepVisualHTML(course, lesson, scenes, vpScene);
    document.getElementById('vp-dots').innerHTML = scenes.map((_, i) => `<button onclick="jumpVideoScene(${i}, true)" class="w-2.5 h-2.5 rounded-full transition-transform ${i === vpScene ? 'bg-emerald-400 scale-125' : 'bg-slate-600'}" aria-label="Bước ${i + 1}"></button>`).join('');
    const playBtn = document.getElementById('vp-play-btn');
    if (playBtn && !vpPlaying) {
        playBtn.innerHTML = isStudio ? '<i class="fa-solid fa-play"></i> Phát bài giảng (Studio VN)' : (hasSpeechAPI ? '<i class="fa-solid fa-play"></i> Phát Slide + Giọng đọc VN' : '<i class="fa-solid fa-play"></i> Phát Slide từng bước');
    }
    const voiceBtn = document.getElementById('vp-voice-btn');
    if (voiceBtn) {
        voiceBtn.classList.toggle('hidden', !isStudio && !hasSpeechAPI);
    }
    const stEl = document.getElementById('vp-audio-status');
    if (stEl && !vpPlaying) {
        stEl.innerHTML = isStudio
            ? '<span class="text-emerald-300 font-bold">★ Giọng đọc Studio Tiếng Việt chuẩn (MP3 · Dự phòng TTS tự động)</span>'
            : (hasSpeechAPI
                ? `<span class="text-sky-300">🔊 Sẵn sàng thuyết minh Tiếng Việt (${viVoice ? viVoice.name : 'vi-VN mặc định'})</span>`
                : '<span class="text-amber-300">Chế độ Slide Từng bước (Trình duyệt không hỗ trợ TTS)</span>');
    }
    if (!isStudio) {
        document.getElementById('vp-pfill').style.width = `${((vpScene + 1) / scenes.length) * 100}%`;
        document.getElementById('vp-t-cur').textContent = formatMMSS((vpScene + 1) * 15);
        const totEl = document.getElementById('vp-t-tot'); if (totEl) totEl.textContent = formatMMSS(scenes.length * 15);
    }
    const trBox = document.getElementById('vp-transcript-list');
    if (trBox) {
        trBox.innerHTML = scenes.map((s, i) => `<button onclick="jumpVideoScene(${i}, true)" class="w-full text-left p-3 rounded-xl border transition-all ${i === vpScene ? 'border-indigo-400 bg-indigo-50/70 shadow-xs' : 'border-slate-200 hover:bg-slate-50'}"><div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold ${i === vpScene ? 'text-indigo-700' : 'text-slate-800'}">${i === vpScene ? '▶ ' : ''}${s.t}</span><span class="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">${formatMMSS(s.at || i * 15)} · ${s.menu}</span></div><p class="text-xs text-slate-600 mt-1 leading-relaxed">${s.d}</p></button>`).join('');
    }
    if (startPlayback && vpPlaying) {
        if (isStudio) playStudioAudioFrom(key, sc.at || 0);
        else runStepWithOptionalTTS(sc, scenes.length, false);
    }
}

function playStudioAudioFrom(key, startSec) {
    const audio = document.getElementById('vp-studio-audio');
    if (!audio) return;
    bindStudioAudioElement(key);
    audio.playbackRate = vpSpeed;
    audio.volume = 1.0;
    audio.muted = !vpVoiceOn;

    const doSeekAndPlay = () => {
        if (typeof startSec === 'number' && !isNaN(startSec) && startSec > 0) {
            try { audio.currentTime = startSec; } catch (e) {}
        }
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
            p.catch(() => {
                // Automatic fallback to Vietnamese TTS if MP3 is missing (e.g. standalone index.html) or blocked!
                const { course, lesson } = getCurLessonData();
                const scenes = getEnrichedVideoScenes(course, lesson);
                runStepWithOptionalTTS(scenes[vpScene] || scenes[0], scenes.length, true);
            });
        }
    };

    if (audio.readyState >= 1) doSeekAndPlay();
    else {
        audio.addEventListener('loadedmetadata', doSeekAndPlay, { once: true });
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
            p.catch(() => {
                const { course, lesson } = getCurLessonData();
                const scenes = getEnrichedVideoScenes(course, lesson);
                runStepWithOptionalTTS(scenes[vpScene] || scenes[0], scenes.length, true);
            });
        }
    }
}

function runStepWithOptionalTTS(sc, totalScenes, isMp3Fallback = false) {
    clearTimeout(vpTimer);
    const hasSpeechAPI = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (vpVoiceOn && hasSpeechAPI) {
        const chunks = splitSpeechChunks(`${sc.t}. ${sc.d}`);
        const voice = getVietnameseTTSVoice();
        const stEl = document.getElementById('vp-audio-status');
        if (stEl) {
            stEl.innerHTML = `<span class="text-sky-300">🔊 Đang đọc thuyết minh Tiếng Việt (${voice ? voice.name : 'vi-VN'})${isMp3Fallback ? ' · Dự phòng MP3' : ''}...</span>`;
        }
        speakVietnameseChunks(
            chunks,
            () => {
                if (!vpPlaying) return;
                if (vpScene < totalScenes - 1) { vpScene++; renderVideoScene(true); }
                else stopVideo();
            },
            () => runSilentStepTimer(totalScenes)
        );
        return;
    }
    const stEl = document.getElementById('vp-audio-status');
    if (stEl) stEl.innerHTML = vpVoiceOn ? '<span class="text-amber-300">Đang chiếu Slide tự động (Trình duyệt chưa hỗ trợ TTS)</span>' : '<span class="text-slate-400">Đang chiếu Slide (Đã tắt tiếng)</span>';
    runSilentStepTimer(totalScenes);
}

function runSilentStepTimer(totalScenes) {
    clearTimeout(vpTimer);
    vpTimer = setTimeout(() => { if (!vpPlaying) return; if (vpScene < totalScenes - 1) { vpScene++; renderVideoScene(true); } else stopVideo(); }, Math.round(5200 / vpSpeed));
}
function jumpVideoScene(idx, playNow = false) { clearTimeout(vpTimer); stopTTSPlayback(); vpScene = idx; if (playNow) vpPlaying = true; renderVideoScene(playNow); }
function toggleVideoPlay() {
    if (vpPlaying) { stopVideo(); return; }
    vpPlaying = true;
    document.getElementById('vp-play-btn').innerHTML = '<i class="fa-solid fa-pause"></i> Tạm dừng';
    document.getElementById('vp-live-dot').className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse';
    renderVideoScene(true);
}
function stopVideo() {
    vpPlaying = false; clearTimeout(vpTimer); stopTTSPlayback();
    const audio = document.getElementById('vp-studio-audio');
    if (audio) { try { audio.pause(); } catch (e) {} }
    const { course, lesson } = getCurLessonData();
    const isStudio = course && lesson && hasStudioAudio(course.id, lesson.id);
    const hasSpeechAPI = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const b = document.getElementById('vp-play-btn');
    if (b) b.innerHTML = isStudio ? '<i class="fa-solid fa-play"></i> Phát bài giảng (Studio VN)' : (hasSpeechAPI ? '<i class="fa-solid fa-play"></i> Phát Slide + Giọng đọc VN' : '<i class="fa-solid fa-play"></i> Phát Slide từng bước');
    const d = document.getElementById('vp-live-dot'); if (d) d.className = 'w-2.5 h-2.5 rounded-full bg-slate-500';
}
function toggleVideoVoice() {
    vpVoiceOn = !vpVoiceOn;
    const audio = document.getElementById('vp-studio-audio'); if (audio) audio.muted = !vpVoiceOn;
    if (!vpVoiceOn) stopTTSPlayback();
    const btn = document.getElementById('vp-voice-btn');
    if (btn) btn.innerHTML = vpVoiceOn ? '<i class="fa-solid fa-volume-high"></i> Giọng đọc VN: BẬT' : '<i class="fa-solid fa-volume-xmark"></i> Giọng đọc VN: TẮT';
    if (vpVoiceOn && vpPlaying) {
        const { course, lesson } = getCurLessonData();
        if (course && lesson && !hasStudioAudio(course.id, lesson.id)) {
            const scenes = getEnrichedVideoScenes(course, lesson);
            runStepWithOptionalTTS(scenes[vpScene] || scenes[0], scenes.length, false);
        }
    }
}
function stepVideoScene(d) { const { course, lesson } = getCurLessonData(); const scenes = getEnrichedVideoScenes(course, lesson); const n = vpScene + d; if (n >= 0 && n < scenes.length) jumpVideoScene(n, vpPlaying); }
function toggleVideoSpeed() {
    vpSpeedIdx = (vpSpeedIdx + 1) % vpSpeeds.length; vpSpeed = vpSpeeds[vpSpeedIdx];
    document.getElementById('vp-speed-btn').textContent = `${vpSpeed}x`;
    const audio = document.getElementById('vp-studio-audio'); if (audio) audio.playbackRate = vpSpeed;
}
function seekVideo(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const { course, lesson } = getCurLessonData();
    if (hasStudioAudio(course.id, lesson.id)) {
        const audio = document.getElementById('vp-studio-audio');
        const dur = (audio && audio.duration) ? audio.duration : 95;
        if (audio) { try { audio.currentTime = pct * dur; } catch (ex) {} }
    } else {
        const scenes = getEnrichedVideoScenes(course, lesson);
        jumpVideoScene(Math.min(scenes.length - 1, Math.floor(pct * scenes.length)), vpPlaying);
    }
}

// =============================================================================
// COURSE REFERENCE, GLOBAL HUB, CERTIFICATES & ADMIN (6 COURSES K1-K6)
// =============================================================================
function renderCourseReference() {
    const c = getCourse(activeCourseId);
    const q = (document.getElementById('ref-search').value || '').toLowerCase().trim();
    document.getElementById('ref-title').textContent = `Từ điển & Tài liệu Tra cứu — ${c.shortTitle}`;
    const list = (c.reference || []).filter(r => !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.snippet.toLowerCase().includes(q));
    document.getElementById('ref-grid').innerHTML = list.map(r => `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2">
            <div class="font-mono text-xs sm:text-sm font-extrabold text-indigo-700">${r.name}</div>
            <p class="text-xs text-slate-600 leading-relaxed">${r.desc}</p>
            <pre class="p-2.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] overflow-x-auto">${r.snippet}</pre>
        </div>`).join('') || '<div class="col-span-2 text-center py-8 text-xs text-slate-400">Không có mục tra cứu khớp từ khóa.</div>';
}

function setHubFilter(f) {
    hubFilter = f;
    document.querySelectorAll('.hub-fbtn').forEach(b => {
        b.className = b.dataset.f === f ? 'hub-fbtn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white' : 'hub-fbtn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700';
    });
    renderGlobalHub();
}
function renderGlobalHub() {
    const all = getAllFlat();
    let passedCnt = 0, scoredCnt = 0, scoreSum = 0;
    all.forEach(it => { const b = getBestScore(it.course.id, it.lesson.id); if (b !== null) { scoredCnt++; scoreSum += b; if (b >= 80) passedCnt++; } });
    const topCoursePct = Math.max(...COURSES.map(c => { const fl = getFlatLessons(c); const dn = fl.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length; return Math.round((dn / fl.length) * 100); }));
    document.getElementById('ghub-passed').textContent = `${passedCnt} / ${all.length}`;
    document.getElementById('ghub-avg').textContent = scoredCnt ? Math.round(scoreSum / scoredCnt) : 0;
    document.getElementById('ghub-top').textContent = `${topCoursePct}%`;
    const filtered = all.filter(item => hubFilter === 'all' || item.course.id === hubFilter);
    const tagColors = { indigo: 'bg-indigo-100 text-indigo-700', teal: 'bg-teal-100 text-teal-700', amber: 'bg-amber-100 text-amber-800', sky: 'bg-sky-100 text-sky-700', purple: 'bg-purple-100 text-purple-700', rose: 'bg-rose-100 text-rose-700', emerald: 'bg-emerald-100 text-emerald-800' };
    document.getElementById('ghub-tbody').innerHTML = filtered.map(item => {
        const key = lessonKey(item.course.id, item.lesson.id);
        const hist = submissionsMap[key] || [];
        const best = hist.length ? Math.max(...hist.map(h => h.score)) : null;
        const latestTime = hist.length ? hist[0].time : '—';
        let statusBadge = `<span class="inline-block whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500">Chưa nộp</span>`;
        if (best !== null) statusBadge = best >= 80 ? `<span class="inline-block whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">Đạt chuẩn</span>` : `<span class="inline-block whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">Cần cải thiện</span>`;
        return `<tr class="hover:bg-slate-50/80 transition-colors"><td class="py-3 px-4"><div class="flex items-center gap-2"><span class="whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-bold ${tagColors[item.course.theme] || tagColors.indigo}">${item.course.shortTitle}</span><span class="font-mono text-xs font-bold text-slate-500 whitespace-nowrap">Bài ${item.lesson.id}</span></div><div class="font-semibold text-slate-900 mt-0.5">${item.lesson.title}</div></td><td class="py-3 px-4 whitespace-nowrap">${statusBadge}</td><td class="py-3 px-4 text-center whitespace-nowrap font-extrabold ${best >= 80 ? 'text-emerald-600' : (best !== null ? 'text-amber-600' : 'text-slate-400')}">${best !== null ? best + '/100' : '—'}</td><td class="py-3 px-4 text-xs text-slate-500 font-mono whitespace-nowrap">${latestTime}</td><td class="py-3 px-4 text-right whitespace-nowrap"><button onclick="enterCourse('${item.course.id}', '${item.lesson.id}', 'practice')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors whitespace-nowrap">Mở bài tập</button></td></tr>`;
    }).join('');
}

function toggleCourseSidebar() { document.getElementById('course-sidebar').classList.toggle('-translate-x-full'); document.getElementById('sidebar-backdrop').classList.toggle('hidden'); }
function closeMobileSidebar() { if (window.innerWidth < 1024) { document.getElementById('course-sidebar').classList.add('-translate-x-full'); document.getElementById('sidebar-backdrop').classList.add('hidden'); } }
function resetAllProgress() {
    if (!window.confirm('Bạn có chắc chắn muốn XÓA TOÀN BỘ tiến độ học tập, điểm số Quiz, QA/QC và lịch sử nộp bài của tất cả 94 bài học không? Hành động này không thể hoàn tác.')) return;
    completedSet = []; submissionsMap = {}; qaqcMap = {}; quizMap = {}; lastVisited = null; saveStorage();
    updateGlobalProgressUI(); updateHeroAuthCTA(); renderLibrary(); renderGlobalHub();
    showToast('Đã đặt lại toàn bộ tiến độ, Quiz, QA/QC và bảng điểm.');
}
let toastTimer = null;
function showToast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    el.classList.remove('-translate-y-4', 'opacity-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('-translate-y-4', 'opacity-0'), 3000);
}

function openCertModal(courseId) {
    const c = getCourse(courseId), flat = getFlatLessons(c);
    const done = flat.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length;
    if (!flat.length || done < flat.length) { showToast(`Hoàn thành 100% bài học (${done}/${flat.length}) để mở khóa Chứng chỉ khóa học.`); return; }
    const name = currentUser ? (currentUser.name || currentUser.email) : 'Học viên';
    const hash = Math.abs((name + courseId).split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0)).toString(36).toUpperCase().slice(0, 6);
    document.getElementById('cert-student-name').textContent = name;
    document.getElementById('cert-course-title').textContent = c.title;
    document.getElementById('cert-date').textContent = new Date().toLocaleDateString('vi-VN');
    document.getElementById('cert-code').textContent = `INFRABIM-2026-${hash}`;
    const m = document.getElementById('cert-modal'); m.classList.remove('hidden'); m.classList.add('flex');
}
function closeCertModal() { const m = document.getElementById('cert-modal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } }

// ADMIN PANEL (UPDATED FOR ALL 6 COURSES K1-K6)
function switchAdminTab(tab) {
    document.querySelectorAll('.apanel').forEach(p => p.classList.add('hidden'));
    document.getElementById(`apanel-${tab}`).classList.remove('hidden');
    document.querySelectorAll('.atab-btn').forEach(b => { b.className = 'atab-btn px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700'; });
    document.getElementById(`atab-${tab}`).className = 'atab-btn px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white';
    if (tab === 'firebase') renderFirebaseConfigUI();
    if (tab === 'videos') renderAdminVideosUI();
}
function renderAdminPanel() {
    const total = accountsList.length;
    const active = accountsList.filter(a => a.active && !isAccountExpired(a)).length;
    document.getElementById('adm-kpi-total').textContent = total;
    document.getElementById('adm-kpi-active').textContent = active;
    document.getElementById('adm-kpi-locked').textContent = total - active;
    document.getElementById('adm-kpi-mode').textContent = fbReady ? 'Firebase Cloud' : 'Local Mode';

    const allCount = getAllFlat().length;
    const cLabels = { pyrevit: 'K1', bridge: 'K2', coord: 'K3', building: 'K4', dynamo: 'K5', advanced_infra: 'K6', csharp_api: 'K7' };
    const cCols = { pyrevit: 'bg-indigo-100 text-indigo-700', bridge: 'bg-teal-100 text-teal-700', coord: 'bg-amber-100 text-amber-800', building: 'bg-sky-100 text-sky-700', dynamo: 'bg-purple-100 text-purple-700', advanced_infra: 'bg-rose-100 text-rose-700', csharp_api: 'bg-emerald-100 text-emerald-800' };

    document.getElementById('adm-users-tbody').innerHTML = accountsList.map((a, idx) => {
        const uData = safeGet(userDataKey(a.email), {});
        const doneCnt = (uData.done || []).length;
        const exp = isAccountExpired(a);
        const statusBadge = !a.active ? `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">Đã khóa</span>`
            : (exp ? `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">Hết hạn</span>`
                   : `<span class="inline-block whitespace-nowrap px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">Hoạt động</span>`);
        const cBadges = (a.courses || []).map(cid => `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${cCols[cid] || 'bg-slate-100'}">${cLabels[cid] || cid}</span>`).join(' ');
        return `<tr class="hover:bg-slate-50/80 transition-colors">
            <td class="py-3 px-4"><div class="font-bold text-slate-900 flex items-center gap-1.5">${a.name} ${a.role === 'admin' ? '<span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-rose-600 text-white uppercase">Admin</span>' : ''}</div><div class="font-mono text-[11px] text-slate-500">${a.email}</div></td>
            <td class="py-3 px-4"><div class="flex flex-wrap gap-1">${cBadges || '<span class="text-slate-400 text-xs">Chưa cấp</span>'}</div></td>
            <td class="py-3 px-4 text-center font-mono text-xs font-bold text-indigo-600">${doneCnt}/${allCount}</td>
            <td class="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">${a.expiresAt || 'Vĩnh viễn'}</td>
            <td class="py-3 px-4 whitespace-nowrap">${statusBadge}</td>
            <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                ${a.role !== 'admin' ? `<button onclick="copyStudentInviteLink(${idx})" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"><i class="fa-solid fa-link mr-1"></i>Copy Link</button>` : ''}
                <button onclick="editAdminUser(${idx})" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 text-xs font-semibold">Sửa</button>
                <button onclick="toggleAdminUserLock(${idx})" class="px-2.5 py-1 rounded-lg ${a.active ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-700'} text-xs font-semibold">${a.active ? 'Khóa' : 'Mở'}</button>
                ${a.email !== (currentUser && currentUser.email) ? `<button onclick="deleteAdminUser(${idx})" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">Xóa</button>` : ''}
            </td>
        </tr>`;
    }).join('');
    renderFirebaseConfigUI();
}
function saveAdminUserForm(e) {
    e.preventDefault();
    const orig = document.getElementById('adm-edit-orig-email').value.trim().toLowerCase();
    const name = document.getElementById('adm-u-name').value.trim();
    const email = document.getElementById('adm-u-email').value.trim().toLowerCase();
    const passInput = document.getElementById('adm-u-pass').value.trim();
    const role = document.getElementById('adm-u-role').value;
    const expiresAt = document.getElementById('adm-u-exp').value;
    const courses = ALL_COURSE_IDS.filter(cid => { const el = document.getElementById(`adm-c-${cid}`); return el && el.checked; });
    const existIdx = accountsList.findIndex(a => a.email.toLowerCase() === (orig || email));
    const prev = existIdx >= 0 ? accountsList[existIdx] : null;
    const passHash = (passInput && passInput !== '••••••••') ? hashPassword(passInput) : (prev ? prev.passHash : hashPassword('123456'));
    const rec = { name, email, passHash, role, active: prev ? prev.active : true, expiresAt, courses };
    if (existIdx >= 0) accountsList[existIdx] = rec; else accountsList.push(rec);
    safeSet('infrabim_accounts_v4', accountsList);
    if (fbReady && fbDb) fbDb.collection('users').doc(email).set({ name, email, role, active: rec.active, expiresAt, courses }, { merge: true }).catch(() => {});
    resetAdminForm(); renderAdminPanel(); showToast(`Đã lưu tài khoản ${email} (mật khẩu đã băm SHA-256).`);
}
function editAdminUser(idx) {
    const a = accountsList[idx]; if (!a) return;
    document.getElementById('adm-form-title').innerHTML = `<i class="fa-solid fa-user-pen text-amber-600"></i> Chỉnh sửa tài khoản: ${a.email}`;
    document.getElementById('adm-edit-orig-email').value = a.email;
    document.getElementById('adm-u-name').value = a.name;
    document.getElementById('adm-u-email').value = a.email;
    document.getElementById('adm-u-pass').value = '••••••••';
    document.getElementById('adm-u-role').value = a.role;
    document.getElementById('adm-u-exp').value = a.expiresAt || '';
    ALL_COURSE_IDS.forEach(cid => { const el = document.getElementById(`adm-c-${cid}`); if (el) el.checked = (a.courses || []).includes(cid); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
function resetAdminForm() {
    document.getElementById('adm-form-title').innerHTML = `<i class="fa-solid fa-user-plus text-indigo-600"></i> Thêm tài khoản học viên mới`;
    document.getElementById('adm-edit-orig-email').value = '';
    document.getElementById('adm-u-name').value = '';
    document.getElementById('adm-u-email').value = '';
    document.getElementById('adm-u-pass').value = '123456';
    document.getElementById('adm-u-role').value = 'user';
    document.getElementById('adm-u-exp').value = '';
    ALL_COURSE_IDS.forEach(cid => { const el = document.getElementById(`adm-c-${cid}`); if (el) el.checked = (cid === 'bridge' || cid === 'dynamo'); });
}
function toggleAdminUserLock(idx) {
    const a = accountsList[idx]; if (!a) return;
    a.active = !a.active; safeSet('infrabim_accounts_v4', accountsList);
    if (fbReady && fbDb) fbDb.collection('users').doc(a.email).set({ active: a.active }, { merge: true }).catch(() => {});
    renderAdminPanel(); showToast(a.active ? `Đã mở khóa ${a.email}` : `Đã khóa ${a.email}`);
}
function deleteAdminUser(idx) {
    const a = accountsList[idx]; if (!a) return;
    if (!window.confirm(`Xóa tài khoản ${a.email}?`)) return;
    accountsList.splice(idx, 1); safeSet('infrabim_accounts_v4', accountsList);
    if (fbReady && fbDb) fbDb.collection('users').doc(a.email).delete().catch(() => {});
    renderAdminPanel(); showToast(`Đã xóa ${a.email}`);
}
function exportAccountsJSON() { triggerDownload('infrabim_accounts.json', JSON.stringify(accountsList, null, 2), 'application/json', false); }
function importAccountsJSON(e) {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = ev => { try { const parsed = JSON.parse(ev.target.result); if (Array.isArray(parsed) && parsed.length) { accountsList = parsed; safeSet('infrabim_accounts_v4', accountsList); renderAdminPanel(); showToast(`Đã nhập ${parsed.length} tài khoản!`); } } catch (err) { showToast('File JSON không hợp lệ.'); } };
    r.readAsText(file, 'UTF-8');
}
function renderFirebaseConfigUI() {
    const cfg = fbConfig || DEFAULT_FIREBASE_CONFIG;
    ['apiKey', 'authDomain', 'projectId', 'appId'].forEach(k => { const el = document.getElementById(`fb-${k}`); if (el) el.value = cfg[k] || ''; });
    const box = document.getElementById('fb-status-box');
    if (box) box.innerHTML = fbReady ? `<span class="text-emerald-700 font-bold">✔ Đang kết nối Firebase Cloud (${cfg.projectId})</span>` : `<span class="text-amber-700 font-bold">● Đang chạy Local Mode. Nhập 4 trường phía trên để đồng bộ Firebase Cloud.</span>`;
}
async function saveFirebaseConfig() {
    fbConfig = { apiKey: document.getElementById('fb-apiKey').value.trim(), authDomain: document.getElementById('fb-authDomain').value.trim(), projectId: document.getElementById('fb-projectId').value.trim(), appId: document.getElementById('fb-appId').value.trim() };
    safeSet('infrabim_fb_config_v3', fbConfig);
    const ok = await initFirebaseIfConfigured(); renderAdminPanel();
    showToast(ok ? 'Đã kết nối Firebase Cloud thành công!' : 'Đã lưu cấu hình. Kiểm tra lại apiKey/projectId.');
}
function clearFirebaseConfig() { fbConfig = { apiKey: '', authDomain: '', projectId: '', appId: '' }; safeSet('infrabim_fb_config_v3', fbConfig); fbReady = false; renderAdminPanel(); showToast('Đã về Local Mode.'); }
function copyFirebaseEmbedSnippet() {
    const txt = `const DEFAULT_FIREBASE_CONFIG = ${JSON.stringify({ apiKey: document.getElementById('fb-apiKey').value.trim(), authDomain: document.getElementById('fb-authDomain').value.trim(), projectId: document.getElementById('fb-projectId').value.trim(), appId: document.getElementById('fb-appId').value.trim() }, null, 4)};`;
    copyToClipboard(txt, 'Đã copy DEFAULT_FIREBASE_CONFIG!');
}
function copyFirestoreRules() { copyToClipboard(document.getElementById('firestore-rules-pre').textContent, 'Đã sao chép Firestore Rules!'); }
function renderAdminVideosUI() {
    const sel = document.getElementById('adm-vid-lesson'), list = document.getElementById('adm-vid-list');
    if (!sel || !list) return;
    const all = getAllFlat();
    if (sel.options.length !== all.length) sel.innerHTML = all.map(it => `<option value="${it.course.id}:${it.lesson.id}">[${it.course.shortTitle}] Bài ${it.lesson.id}: ${it.lesson.title}</option>`).join('');
    const entries = Object.entries(customVideosMap).filter(([, u]) => u);
    list.innerHTML = entries.length ? entries.map(([k, u]) => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"><div class="min-w-0 flex-1"><span class="font-mono font-bold text-indigo-700">${k}</span> · <a href="${u}" target="_blank" rel="noopener noreferrer" class="text-slate-600 hover:underline truncate inline-block max-w-md align-bottom">${u}</a></div><button onclick="deleteCustomLessonVideo('${k}')" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold">Xóa</button></div>`).join('') : '<div class="text-xs text-slate-400 italic">Chưa gắn link video thực tế nào.</div>';
}
function saveCustomLessonVideo() {
    const key = document.getElementById('adm-vid-lesson').value, url = (document.getElementById('adm-vid-url').value || '').trim();
    if (!url) { showToast('Vui lòng dán link YouTube hoặc Google Drive!'); return; }
    customVideosMap[key] = url; safeSet('infrabim_custom_videos_v3', customVideosMap); document.getElementById('adm-vid-url').value = ''; renderAdminVideosUI(); showToast(`Đã gắn video cho bài ${key}!`);
}
function deleteCustomLessonVideo(key) { delete customVideosMap[key]; safeSet('infrabim_custom_videos_v3', customVideosMap); renderAdminVideosUI(); showToast(`Đã gỡ video bài ${key}.`); }

function copyStudentInviteLink(idx) {
    const a = accountsList[idx]; if (!a) return;
    const payload = { n: a.name, e: a.email, h: a.passHash || hashPassword(a.pass || '123456'), c: a.courses || [], x: a.expiresAt || '', a: a.active !== false };
    const token = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const inviteUrl = `${window.location.origin}${window.location.pathname}?invite=${token}`;
    copyToClipboard(`Chào ${a.name}, đây là Link kích hoạt tài khoản học tại InfraBIM Pro Academy v2.5:\n${inviteUrl}\n(Email đăng nhập: ${a.email})`, `Đã copy Link kích hoạt cho ${a.name}!`);
}
function processStudentInviteFromURL() {
    try {
        const tok = new URLSearchParams(window.location.search).get('invite');
        if (!tok) return false;
        const obj = JSON.parse(decodeURIComponent(escape(atob(tok.replace(/-/g, '+').replace(/_/g, '/')))));
        if (!obj || !obj.e || (!obj.p && !obj.h)) return false;
        const passHash = obj.h || hashPassword(String(obj.p));
        const rec = { name: obj.n || 'Học viên', email: String(obj.e).toLowerCase(), passHash, role: 'user', active: obj.a !== false, expiresAt: obj.x || '', courses: Array.isArray(obj.c) ? obj.c : [] };
        const idx = accountsList.findIndex(x => x.email.toLowerCase() === rec.email);
        if (idx >= 0) accountsList[idx] = rec; else accountsList.push(rec);
        safeSet('infrabim_accounts_v4', accountsList);
        const { passHash: _ph, ...safeSession } = rec;
        currentUser = { ...safeSession }; safeSet('infrabim_session_v3', currentUser);
        if (window.history && window.history.replaceState) window.history.replaceState({}, document.title, window.location.pathname);
        showToast(`Kích hoạt thành công tài khoản ${rec.name}!`);
        return true;
    } catch (e) { return false; }
}

// =============================================================================
// FIXED & COMPLETE COURSE OVERVIEWS (6 COURSES — 100% SYNCED WITH REAL MODULES)
// =============================================================================
const COURSE_OVERVIEWS = {
    pyrevit: {
        audience: 'Kỹ sư Kết cấu / Cầu Đường / BIM Specialist muốn tự động hóa thao tác lặp bằng Python & Revit API.',
        duration: '5 Module · 18 Bài thực chiến sâu Cầu Đường (Revit 2024–2027) · Tự xây bộ Extension công ty',
        goals: [
            'Làm chủ Revit API: FilteredElementCollector, Transaction, Feet ↔ mm & ma trận VN-2000 GetTotalTransform().',
            'Tự viết script đặt 28 cọc D1000, rải 16 dầm I33 theo tim cong & cắt mặt cắt trụ xoay xiên.',
            'Tự động hóa Sheet, Viewport, Auto-Tag, đồng bộ 2 chiều Excel BOQ & gắn Event Hooks chặn Import CAD.',
            'Xây dựng giao diện WPF (XAML) và đóng gói .extension triển khai qua Git cho toàn công ty.'
        ],
        moduleTakeaways: [
            'Module 1 (Hệ Tọa Độ & Dữ Liệu Ngoài): Làm chủ GetTotalTransform() VN-2000 và đọc CSV đặt hàng loạt cọc/trụ.',
            'Module 2 (Hình Học 3D & Tim Tuyến Cầu Cong): Thành thạo Vector XYZ, CrossProduct và ComputeDerivatives() rải trụ cong.',
            'Module 3 (Kết Cấu Biến Thiên & Free-Form Rebar): Điều khiển Adaptive Component và tạo Free-Form Rebar + Solid Clash.',
            'Module 4 (Tự Động Hóa Hồ Sơ & WPF): Tự cắt ViewSection trụ xiên, chặn cảnh báo IFailuresPreprocessor & giao diện XAML.',
            'Module 5 (Bản vẽ, Excel, Hooks & Triển khai): Auto-Sheet/Tag, đồng bộ 2 chiều Excel, Event Hooks QA/QC và đóng gói Git.'
        ],
        capstone: 'Sở hữu trọn bộ Toolbar pyRevit mang thương hiệu riêng chạy trực tiếp trên Cầu Hố Voi / Suối Chợ N2, cắt giảm 60–80% giờ công thủ công.'
    },
    bridge: {
        audience: 'Kỹ sư Cầu Đường & Hạ tầng muốn làm chủ toàn diện Revit Cầu Đường LOD 350–400 từ Template, Civil 3D–InfraWorks, Đá kê gối, Cáp PT, Rebar/Coupler đến Cầu thép, Cống hộp & Bộ bản vẽ TCVN.',
        duration: '5 Module · 22 Bài thực chiến · 3 Dự án Cầu Thật (Hố Voi, Suối Chợ N2 & FHWA Cầu Thép)',
        goals: [
            'Tạo Bridge Template (.rte) chuẩn QĐ 258, khóa VN-2000 & đồng bộ Civil 3D → InfraWorks → Revit (.IMX).',
            'Dựng Mố/Trụ T1–T2, tính chuẩn cao độ Đá kê gối bù siêu cao/Camber và dựng 3D Cáp DƯL + Bursting Rebar.',
            'Làm chủ Rebar Shape (TCVN/BS 8666), Coupler Lookup Table (5,376/4,128 cóc nối), Dầm I/Hộp, Cầu Thép Liên Hợp, Cầu Cạn Metro & Cống Hộp.',
            'Triển khai trọn bộ Shop Drawing BBS, Bản vẽ GA TCVN xuất DWG Shared Coordinates & đối soát BOQ 06.THKL < 2%.'
        ],
        moduleTakeaways: [
            'Module 1 (Template, VN-2000 & Civil 3D–InfraWorks): Khởi tạo .rte chuẩn TCVN, Federated Model <300MB và liên thông động AEC Collection.',
            'Module 2 (Phần Dưới, Đá Kê Gối & Cáp PT 3D): Dựng Mố/Trụ T1–T2, tính cao độ Đá kê gối H≥150mm và dựng quỹ đạo 3D PT Ducts + vùng neo.',
            'Module 3 (Rebar Shape & Coupler Family): Dựng thư viện hình dạng thép chuẩn BS 8666/TCVN và Coupler tra Lookup Table CSV tự động.',
            'Module 4 (Dầm I/Hộp, Cầu Thép, Segmental & Công trình trên tuyến): Bao phủ trọn bộ Dầm I33, Dầm Hộp Parabol, Cầu Thép FHWA, Cầu Cạn Metro, Cọc, Cống Hộp & Tường chắn.',
            'Module 5 (Shop Drawing, Bản vẽ GA TCVN, Parameter & BOQ): Quản trị vòng đời 4 loại Parameter, xuất DWG giữ VN-2000, Địa chất 3D & đối soát BOQ < 2%.'
        ],
        capstone: 'Tự tin đảm nhận trọn gói triển khai BIM LOD 350–400 cho mọi loại cầu đường bộ, cầu vượt thép, cầu cạn và công trình trên tuyến cao tốc.'
    },
    coord: {
        audience: 'BIM Senior / Chủ trì bộ môn muốn thăng tiến lên vai trò BIM Coordinator / Assistant BIM Manager theo chuẩn ISO 19650-2.',
        duration: '5 Module · 12 Bài thực chiến · Bộ biểu mẫu BEP, MIDP, Clash Matrix & RACI',
        goals: [
            'Đọc hiểu EIR, soạn Post-Contract BEP sắc gọn, lập LOIN & gom TIDP thành MIDP chuẩn ISO 19650-2.',
            'Quản trị CDE 4 vùng (WIP → Shared → Published → Archived) và kiểm soát tên file 7 trường.',
            'Chạy Clash Navisworks/ACC, gom nhóm Issue BCF giảm 90% nhiễu & chủ trì họp ICE 45 phút ra Action Log.',
            'Audit Model Health, liên kết 4D Tiến độ Timeliner / 5D BOQ và nghiệm thu bàn giao IFC 4.3 / COBie.'
        ],
        moduleTakeaways: [
            'Module 1 (Tư duy Quản lý & ISO 19650 – CDE): Chuyển dịch tư duy Coordinator, hệ sinh thái EIR/BEP/MIDP và quản trị CDE 4 vùng.',
            'Module 2 (Phối hợp Đa bộ môn & Clash Detection): Chiến lược Federation NWC/NWF, Clash Matrix, Grouping & vòng đời BCF.',
            'Module 3 (Kiểm soát Chất lượng Audit & QA/QC): Bảng KPI Model Health Check và tự động hóa Dashboard báo cáo Chủ đầu tư.',
            'Module 4 (Điều hành Họp ICE & Lãnh đạo): Kịch bản họp ICE 45 phút, quản trị rủi ro RACI và lộ trình lên BIM Manager.',
            'Module 5 (Thực chiến BEP, CDE, 4D/5D & Bàn giao IFC 4.3): Hoàn thiện toàn bộ luồng dự án từ ngày khởi công tới bàn giao AIM.'
        ],
        capstone: 'Sở hữu bộ công cụ quản trị thực chiến để điều phối tự tin mọi dự án hạ tầng giao thông hoặc nhà cao tầng quy mô lớn.'
    },
    building: {
        audience: 'Kỹ sư Kết cấu Dân dụng, Nhà cao tầng & Nhà công nghiệp muốn chuẩn hóa LOD 350–400, CBWD MEP & Tự động hóa.',
        duration: '5 Module · 12 Bài thực chiến · Case Study Tháp VNC-TW01 & Autodesk Snowdon Towers',
        goals: [
            'Dựng chuẩn hệ kết cấu nhà cao tầng (Lõi cứng, Dầm/Sàn chuyển C50, PT Slab, Tường vây Top-Down).',
            'Bố trí cốt thép LOD 400, tối ưu nối chồng 45d vs Coupler D25–D32 và kiểm soát lỗ mở MEP (CBWD).',
            'Triển khai Nhà xưởng kết cấu thép Zamil (Steel Connections, Cầu trục) & Cải tạo Scan-to-BIM Point Cloud Phasing.',
            'Tự động hóa Auto-Join Geometry (Cột/Vách → Dầm → Sàn), Auto-Sheet & đối soát hàm lượng thép 48–65 kg/m².'
        ],
        moduleTakeaways: [
            'Module 1 (Hệ Kết Cấu Nhà Cao Tầng & Tầng Hầm): Lõi cứng SSL, đài móng, tường vây Panel & hệ chống tầng hầm.',
            'Module 2 (Cốt Thép, Coupler & BBS): Nối so le cột/vách, Coupler D25–D32, chống chọc thủng Shear Studs & cắt 11.7m.',
            'Module 3 (Phối hợp MEP & Bản vẽ LOD 400): Phối hợp lỗ mở CBWD, chuẩn hóa bản vẽ thi công & kiểm soát hàm lượng thép.',
            'Module 4 (Nhà Cao Tầng Chuyên Sâu): Sàn phẳng cáp DƯL (PT Slab), Dầm chuyển Transfer Girder & Tường vây Top-Down 4D.',
            'Module 5 (Nhà Xưởng Thép, Scan-to-BIM & Tự động hóa): Khung Zamil LOD 400, Point Cloud .RCP Phasing & Script Auto-Join.'
        ],
        capstone: 'Làm chủ trọn gói từ nhà cao tầng, tầng hầm sâu đến nhà xưởng thép tiền chế và cải tạo Scan-to-BIM chuẩn quốc tế.'
    },
    dynamo: {
        audience: 'Kỹ sư Cầu Đường & Hạ tầng chưa biết lập trình nhưng muốn tự động hóa dựng cầu cong, rải cọc/trụ/đá kê gối & đồng bộ Excel nhanh gấp 5 lần.',
        duration: '4 Module · 10 Bài thực chiến · Bộ 9 Graph Dynamo Player & Python Bridge',
        goals: [
            'Làm chủ tư duy List Levels (@L2), Lacing (Longest/Cross Product) và xử lý tọa độ VN-2000 giữ Medium Scaling.',
            'Đọc CSV Civil 3D dựng đường tim cầu 3D NurbsCurve, rải cọc/trụ xiên Skew & tự tính hàng trăm Đá kê gối.',
            'Tự động rải chuỗi Đốt Dầm Hộp Parabol liền mạch, dựng Địa tầng 3D tính ngàm mũi cọc & rải lan can/cột đèn.',
            'Đồng bộ 2 chiều Revit ↔ Excel bằng UniqueId/OpenXML, đóng gói Dynamo Player & bước đệm Python Node CPython3.'
        ],
        moduleTakeaways: [
            'Module 1 (Tư duy Dynamo & Tim Tuyến Civil 3D): List Management, chống vỡ Scaling VN-2000 & dựng NurbsCurve siêu cao.',
            'Module 2 (Tự động hóa Phần Dưới, Đá Kê & Phần Trên): Rải cọc/trụ xoay Azimuth+Skew, tính 200 đá kê gối & đốt dầm hộp parabol.',
            'Module 3 (Địa chất 3D, Phụ kiện ATGT & WBS/BOQ): Geometry.Intersect ngàm mũi cọc, rải lan can Always Vertical & đồng bộ Excel.',
            'Module 4 (Dynamo Player & Python Node): Đóng gói nút bấm cho cả phòng BIM dùng & viết Python CPython3 nối sang pyRevit.'
        ],
        capstone: 'Sở hữu bộ công cụ Dynamo Player giải quyết 80% bài toán lặp của kỹ sư cầu đường mà không cần cài Package ngoài rườm rà.'
    },
    advanced_infra: {
        audience: 'Kỹ sư BIM Cầu Đường muốn vươn tầm Chuyên gia / Principal Infra BIM làm dự án cầu lớn, nút giao & OpenBIM quốc tế.',
        duration: '3 Module · 8 Bài chuyên gia · Kho mẫu buildingSMART IFC 4.3 & Đồ án Capstone 8 Cổng',
        goals: [
            'Mô hình hóa Cầu Dây Văng (Tháp Pylon chia đốt ván khuôn leo, Hộp neo thép, Cáp văng Working Points) & Cầu Vòm.',
            'Phối hợp Nút giao khác mức Civil 3D Corridor ↔ Revit và kiểm tra tĩnh không 3D Clearance Envelope H ≥ 5.0m.',
            'Liên kết Revit Analytical ↔ Midas Civil (.MCT) / SOFiSTiK SBIM (Unrolled View), dựng Temporary Works 4D & Thép Đốt K0 LOD 400.',
            'Xuất và kiểm toán OpenBIM IFC 4.3 (IfcBridge, IfcAlignment, Psets) trên mô hình thật Viadotto Acerno & hoàn thiện Đồ án Capstone.'
        ],
        moduleTakeaways: [
            'Module 1 (Cầu Dây Văng & Nút Giao Khác Mức): Dựng Pylon/Cáp văng theo Working Points và kiểm soát tĩnh không 3D nút giao.',
            'Module 2 (Phân Tích Midas/SBIM, Kết Cấu Tạm & Thép K0): Liên thông FEM, Cofferdam/Xe đúc hẫng 4D và Clear Spacing đốt K0.',
            'Module 3 (OpenBIM IFC 4.3 & Đồ Án Capstone): Bàn giao chuẩn buildingSMART IFC 4.3 và hoàn thiện 8 Cổng Nghiệm Thu G1→G8.'
        ],
        capstone: 'Đạt chuẩn năng lực Principal Structural/Bridge BIM Engineer — đủ bản lĩnh dẫn dắt dự án hạ tầng quy mô quốc gia & quốc tế.'
    },
    csharp_api: {
        audience: 'Kỹ sư Cầu Đường đã biết Revit/pyRevit muốn lên đẳng cấp BIM Software Engineer, phát triển Add-in C# .NET 8 thương mại chạy từ Revit 2024 đến 2027.',
        duration: '4 Module · 12 Bài thực chiến 100% Cầu Đường · 4 Đồ án Add-in + Đóng gói .bundle',
        goals: [
            'Thiết lập Multi-Target .csproj (net48 + net8.0-windows), thư viện lõi InfraBIM.Core.dll (UnitTypeId, Int64 ElementId.Value) & ISelectionFilter.',
            'Thiết kế giao diện WPF MVVM, thanh ProgressBar hủy ngang (TransactionGroup), IFailuresPreprocessor Auto-Join Cầu, TreeView đổi tên & DataGrid Filter C30/C50.',
            'Hoàn thiện 4 Đồ án Add-in C# trên hồ sơ Cầu Hố Voi & Suối Chợ N2: CAD DXF → Cọc/Trụ/BT Lót, Thép Trụ T1 (BarModelDiameter), Ván khuôn Boolean & Auto-Tag VN-2000.',
            'Làm chủ Dynamic Model Update (IUpdater + JSON), Modeless WPF (IExternalEventHandler), Ribbon IExternalApplication & đóng gói .bundle thương mại.'
        ],
        moduleTakeaways: [
            'Module 1 (Nền tảng C# .NET 8 & Kiến trúc Add-in Cầu): Multi-Target .csproj, Extension Methods Core, LINQ BOQ, ISelectionFilter & Debug Revit.exe.',
            'Module 2 (WPF MVVM & Xử lý lỗi Production): WindowInteropHelper, ProgressBar + IFailuresPreprocessor Auto-Join, TreeView đổi tên 2-pass & DataGrid Filter.',
            'Module 3 (4 Đồ án Add-in C# Cầu Đường): CAD DXF → 28 Cọc/Trụ xiên/BT Lót (Floor.Create), Thép 3 vùng Trụ T1, Ván khuôn Boolean DirectShape & Auto-Tag/Dim.',
            'Module 4 (Thời gian thực & Phát hành Thương mại): IUpdater đồng bộ VN-2000, Modeless WPF ExternalEvent, Ribbon 3 Panel & PackageContents.xml .bundle.'
        ],
        capstone: 'Sở hữu trọn bộ InfraBIM_BridgeSuite.bundle chạy 1-click trên Revit 2024–2027, sẵn sàng triển khai nội bộ doanh nghiệp hoặc thương mại hóa trên Autodesk App Store.'
    }
};

function buildCourseOverviewHTML(cId, isModal) {
    const c = getCourse(cId), ov = COURSE_OVERVIEWS[cId];
    if (!ov) return '';
    const flat = getFlatLessons(c);
    const done = flat.filter(x => completedSet.includes(lessonKey(c.id, x.lesson.id))).length;
    const pct = Math.round((done / flat.length) * 100);
    return `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-indigo-600 mb-1">Đối tượng phù hợp</div><div class="text-slate-700 leading-relaxed">${ov.audience}</div></div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-teal-600 mb-1">Quy mô &amp; Dự án thật</div><div class="text-slate-800 font-bold leading-relaxed">${ov.duration}</div></div>
            <div class="p-3.5 rounded-2xl bg-white border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-amber-600 mb-1">Tiến độ của bạn</div><div class="text-slate-900 font-extrabold text-base">${pct}% <span class="text-xs font-normal text-slate-500">(${done}/${flat.length} bài)</span></div></div>
        </div>
        <div class="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-900"><i class="fa-solid fa-bullseye mr-1"></i> Mục tiêu Năng lực Đầu ra:</div>
            <ul class="space-y-1.5 text-xs text-slate-800">${ov.goals.map(g => `<li class="flex items-start gap-2"><i class="fa-solid fa-circle-check text-emerald-600 mt-0.5 shrink-0"></i><span>${g}</span></li>`).join('')}</ul>
        </div>
        <div class="space-y-2.5">
            <div class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Đúc kết Kiến thức từng Module (${c.modules.length} Module):</div>
            ${c.modules.map((m, idx) => `<div class="p-3.5 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                <div class="flex items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-900">${getModuleTitle(m)}</span><span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono text-[10px] font-bold">${m.lessons.length} bài</span></div>
                <p class="text-xs text-slate-600 leading-relaxed">${ov.moduleTakeaways[idx] || ''}</p>
            </div>`).join('')}
        </div>
        <div class="p-4 rounded-2xl bg-slate-900 text-white text-xs space-y-1"><div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300"><i class="fa-solid fa-trophy mr-1"></i> Thành quả sau khóa học</div><p class="text-slate-200 leading-relaxed">${ov.capstone}</p></div>`;
}

function openCourseOverviewModal(cId) {
    const c = getCourse(cId);
    document.getElementById('ovm-badge').textContent = c.badge;
    document.getElementById('ovm-title').textContent = c.title;
    document.getElementById('ovm-body').innerHTML = buildCourseOverviewHTML(cId, true);
    const canEnter = hasCourseAccess(cId) || cId === 'bridge';
    document.getElementById('ovm-footer').innerHTML = `
        <button onclick="closeCourseOverviewModal()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Đóng</button>
        ${canEnter ? `<button onclick="closeCourseOverviewModal(); enterCourse('${cId}')" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-2">${hasCourseAccess(cId) ? 'Vào học khóa này ngay' : 'Học thử miễn phí ngay'} <i class="fa-solid fa-arrow-right"></i></button>`
                   : `<button onclick="closeCourseOverviewModal(); openLoginModal('Đăng nhập để mở khóa toàn bộ khóa ${c.shortTitle}.')" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-extrabold flex items-center gap-2"><i class="fa-solid fa-lock"></i> Đăng nhập để học</button>`}`;
    const m = document.getElementById('course-overview-modal'); m.classList.remove('hidden'); m.classList.add('flex');
}
function closeCourseOverviewModal() { const m = document.getElementById('course-overview-modal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } }
function renderCourseOverviewPage() {
    const c = getCourse(activeCourseId);
    document.getElementById('ov-badge').textContent = c.badge;
    document.getElementById('ov-title').textContent = `Tổng Quan & Lộ Trình — ${c.shortTitle}`;
    document.getElementById('course-overview-mount').innerHTML = buildCourseOverviewHTML(c.id, false);
}

// =============================================================================
// APP BOOTSTRAP (PUBLIC LANDING + FREE PREVIEW FIRST!)
// =============================================================================
window.addEventListener('DOMContentLoaded', async () => {
    applyDarkMode();
    syncDynamicCounts();
    if (typeof loadLocalAIChat === 'function') loadLocalAIChat();
    await initFirebaseIfConfigured();
    processStudentInviteFromURL();
    if (currentUser && currentUser.email) {
        loadUserData(currentUser.email);
    } else {
        loadUserData('guest');
    }
    updateHeaderAuthUI();
    openGlobalView('library');
    updateGlobalProgressUI();
});
