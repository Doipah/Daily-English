import { UNITS, LEVELS, LESSONS, TARGET } from './course.js';
import { CATS } from './vocab.js';
import { BANDS, LEVEL_INFO, BEYOND, PASS, place } from './placement.js';
import { STORIES } from './bible.js';
import { clip, texts } from './audio.js';
import {
  dayKey, addDays, daysBetween, streak, bestStreak, addXp,
  grade, newCard, dueKeys, sameSentence, speechScore, shuffle, words,
} from './core.js';
import { PIC, strip, photo } from './pics.js';

// ── State (localStorage, single user) ─────────────────────────────
const KEY = 'daily-english:v1';
const DEFAULTS = { goal: 20, rate: 0.9, theme: 'auto', xp: 0, days: {}, done: {}, srs: {} };
const load = () => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...DEFAULTS }; }
};
let S = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

// Day / night: 'auto' follows the phone's setting.
const DARK = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const dark = S.theme === 'dark' || (S.theme !== 'light' && DARK.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#15142a' : '#faf5ec';
}
DARK.addEventListener('change', applyTheme);
applyTheme();
navigator.storage?.persist?.();

const today = () => dayKey();
const xpToday = () => S.days[today()]?.xp || 0;
const skipped = (u) => UNITS.indexOf(u) + 1 < (S.place?.start || 1); // tested out by the placement test
const nextLesson = () => LESSONS.find((l) => !S.done[l.id] && !skipped(l.unit));
const isOpen = (l) => !!S.done[l.id] || skipped(l.unit || UNITS.find((u) => u.lessons?.includes(l))) || l.id === nextLesson()?.id; // map stones pass lessons without .unit
const due = () => dueKeys(S.srs, today());

// ── Helpers ───────────────────────────────────────────────────────
const $app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const nl = (s) => esc(s).replace(/\n/g, '<br>');
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const ic = (d, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  home: ic('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  map: ic('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>'),
  review: ic('<path d="M20 12a8 8 0 1 1-2.6-5.9L20 8.5"/><path d="M20 3.5v5h-5"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  sun: ic('<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),
  speaker: ic('<path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
  mic: ic('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  x: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: ic('<path d="M5 12.5l4.5 4.5L19 7"/>'),
  lock: ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  play: ic('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),
  grid: ic('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
  book: ic('<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>'),
  pen: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  flag: ic('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5" fill="currentColor" fill-opacity=".25"/>'),
};
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9A3D"/><stop offset="1" stop-color="#E2456B"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#lg)"/><path d="M15 43a17 17 0 0 1 34 0z" fill="#fff"/><path d="M11 48h42" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M32 11v6M17 18l4 4M47 18l-4 4" stroke="#FFE3A3" stroke-width="4" stroke-linecap="round"/></svg>`;
const BIG_SUN = `<svg viewBox="0 0 200 200" aria-hidden="true"><g class="rays" stroke="#FFB627" stroke-width="10" stroke-linecap="round">${[...Array(12)].map((_, i) => `<path d="M100 14v22" transform="rotate(${i * 30} 100 100)"/>`).join('')}</g><circle cx="100" cy="100" r="48" fill="url(#sg)"/><defs><radialGradient id="sg"><stop offset="0" stop-color="#FFD36B"/><stop offset="1" stop-color="#FF7A3D"/></radialGradient></defs><path d="M80 104q20 22 40 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="84" cy="90" r="6" fill="#fff"/><circle cx="116" cy="90" r="6" fill="#fff"/></svg>`;

let toastT;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2400);
}

// ── Sound: recorded male voice clips, browser TTS as fallback, speech recognition, chime ─────
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function voice() {
  const en = (window.speechSynthesis?.getVoices() || []).filter((v) => /^en[-_]US/i.test(v.lang));
  return en.find((v) => /Samantha|Google US|Aria|Jenny|Ava|Allison/i.test(v.name)) || en[0];
}
// Browser voice: used when a sentence has no recorded clip (or offline before it was ever played).
function speak(text, rate, done) {
  if (!window.speechSynthesis) return done();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  const v = voice();
  if (v) u.voice = v;
  u.onend = u.onerror = done;
  speechSynthesis.speak(u);
}
let player, readId = 0;
const hush = () => { player?.pause(); window.speechSynthesis?.cancel(); };
const stopVoice = () => { readId++; hush(); };
// Clips are recorded at a calm pace (= the "normal" 0.9 setting), so speed maps onto playbackRate.
function say(text, rate = S.rate) {
  hush();
  return new Promise((done) => {
    const a = (player = new Audio(clip(text)));
    a.playbackRate = rate / 0.9;
    a.onended = done;
    a.play().catch((e) => (e.name === 'AbortError' || player !== a ? done() : speak(text, rate, done)));
  });
}
window.speechSynthesis?.getVoices(); // voices load async; warm the list

// Offline voice: every clip saved into the Cache API; sw.js plays them from there when there's no internet.
const AUDIO = 'daily-english-audio';
let clips, dl = null; // dl = { n, total } while downloading
const clipUrls = () => (clips ||= [...new Set([...texts()].map(clip))]);
function offlineCard() {
  const total = clipUrls().length, mb = Math.round(total * 0.018); // ponytail: ~18 KB a clip on average
  if (dl) return `<b>กำลังดาวน์โหลดเสียง ${dl.n.toLocaleString()} / ${dl.total.toLocaleString()}</b><div class="bar"><i style="width:${Math.max(2, (100 * dl.n) / dl.total)}%"></i></div><small class="muted">อยู่หน้านี้หรือไปเรียนต่อก็ได้ ระหว่างนี้ต่อเน็ตไว้</small>`;
  if (S.audioSaved >= total) return `<b>✓ เสียงพร้อมใช้ตอนไม่มีเน็ต</b><small class="muted">${total.toLocaleString()} คลิป ประมาณ ${mb} MB ในเครื่องนี้</small><button class="link" data-act="audio-del">ลบเสียงที่ดาวน์โหลดไว้</button>`;
  return `<b>${S.audioSaved ? `ยังไม่ได้ดาวน์โหลดอีก ${(total - S.audioSaved).toLocaleString()} คลิป` : 'ฟังเสียงผู้ชายได้แม้ไม่มีเน็ต'}</b><small class="muted">ดาวน์โหลดเสียงทั้งหมดเก็บไว้ในเครื่อง ประมาณ ${mb} MB ควรต่อ Wi-Fi</small><button class="btn wide" data-act="audio-save">${S.audioSaved ? 'ดาวน์โหลดส่วนที่เหลือ' : 'ดาวน์โหลดเสียง'}</button>`;
}
// Feedback: a note (plus where it was sent from) goes into Firestore; firestore.rules lets anyone add, nobody read.
const FEEDBACK = 'https://firestore.googleapis.com/v1/projects/daily-english-th/databases/(default)/documents/feedback';
let fbCtx = '';
function openFeedback() {
  const s = run && step();
  fbCtx = run ? `${run.kind} ${run.id || run.cat?.id || run.story?.id || ''} ข้อ ${run.pos + 1}/${run.total} [${s?.t}] ${s?.en || s?.q || s?.word || s?.title || s?.words?.map((w) => w[0]).join(', ') || ''}` : location.hash || '#/';
  fbCtx = fbCtx.replace(/\s+/g, ' ').slice(0, 500);
  document.getElementById('fb-ctx').textContent = `แนบไปด้วย: ${fbCtx}`;
  document.getElementById('feedback').showModal();
}
async function sendFeedback(btn) {
  const box = document.getElementById('fb-text'), text = box.value.trim();
  if (!text) return box.focus();
  const f = (v) => ({ stringValue: v });
  btn.disabled = true;
  try {
    const r = await fetch(FEEDBACK, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ fields: { text: f(text.slice(0, 2000)), ctx: f(fbCtx), at: f(new Date().toISOString()), ua: f(navigator.userAgent.slice(0, 300)) } }) });
    if (!r.ok) throw r.status;
    box.value = ''; document.getElementById('feedback').close(); toast('ส่งแล้ว ขอบคุณมาก 🙏');
  } catch { toast('ส่งไม่ได้ ลองใหม่ตอนมีเน็ตนะ (ข้อความยังอยู่)'); }
  btn.disabled = false;
}
const paintOffline = () => { const el = document.getElementById('offline'); if (el) el.innerHTML = offlineCard(); };
async function saveAudio() {
  if (dl) return;
  if (!window.caches) return toast('เบราว์เซอร์นี้เก็บเสียงไว้ใช้ออฟไลน์ไม่ได้');
  navigator.storage?.persist?.(); // ask the browser not to clear the clips when space runs low
  const c = await caches.open(AUDIO), urls = clipUrls();
  const have = new Set((await c.keys()).map((r) => r.url));
  const todo = urls.filter((u) => !have.has(new URL(u, location.href).href));
  let failed = 0;
  dl = { n: urls.length - todo.length, total: urls.length }; paintOffline();
  await Promise.all([...Array(6)].map(async () => {
    for (let u; (u = todo.shift()); dl.n++, paintOffline()) {
      try { const r = await fetch(u); if (!r.ok) throw r.status; await c.put(u, r); } catch { failed++; }
    }
  }));
  dl = null; S.audioSaved = urls.length - failed; save(); paintOffline();
  toast(failed ? `ยังขาดอีก ${failed} คลิป กดดาวน์โหลดอีกครั้งตอนเน็ตดี` : 'เสียงพร้อมใช้ตอนไม่มีเน็ตแล้ว');
}

let ac;
function chime(ok) {
  try {
    ac ||= new AudioContext();
    const t = ac.currentTime;
    (ok ? [660, 990] : [260, 200]).forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), s = t + i * 0.11;
      o.type = ok ? 'sine' : 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.18, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.25);
      o.connect(g).connect(ac.destination);
      o.start(s);
      o.stop(s + 0.3);
    });
  } catch { /* no audio, no problem */ }
}

// ── Lesson / review runner ────────────────────────────────────────
let run = null, shownStep = null;
const PRAISE = ['ถูกต้อง!', 'เยี่ยมมาก!', 'เก่งมาก!', 'แม่นมาก!', 'ใช่เลย!'];
const prep = (s) => ({
  ...s,
  o: s.opts && shuffle(s.opts),
  tokens: s.t === 'build' ? shuffle([...s.en.split(' '), ...s.extra]) : null,
});
const step = () => run.queue[run.pos];
const INFO = new Set(['teach', 'cards']); // steps that teach, not test
const resetStep = () => Object.assign(run, { chosen: null, pick: [], typed: '', peek: false, fb: null, heard: null, listening: false, spoken: false });

// Every [en, th] word (categories + course), used for wrong options. Course wording wins.
const POOL = [...new Map([...CATS.flatMap((c) => c.words.map(([en, th]) => [en, th])), ...LESSONS.flatMap((l) => l.words)]).entries()];
// accepted alternatives for typed sentences, so reviews grade like the lesson did
const ALT = new Map(LESSONS.flatMap((l) => l.steps).filter((s) => s.t === 'type' && s.alt).map((s) => [s.en, s.alt]));
const picWhy = (en, th) => `${photo(en) ? '' : PIC[en] || ''} ${en} = ${th}`.trim();
// photo if we have one, else the emoji
const art = (en, cls = 'art') => (photo(en) ? `<img class="${cls}" src="${photo(en)}" alt="" loading="lazy">` : `<span class="${cls} emo">${PIC[en] || '💬'}</span>`);
// other pictured words for wrong options: this lesson's first, same kind (photo/emoji) first
// A word and its broader word can't both be options (sneakers are also shoes).
const KIND_OF = { sneakers: 'shoes', boots: 'shoes', sandals: 'shoes', 'flip-flops': 'shoes', 'high heels': 'shoes', jeans: 'pants', laptop: 'computer', 'T-shirt': 'shirt', taxi: 'car' };
const hasPic = (en) => !!(photo(en) || PIC[en]);
const near = (en, n, first = []) => {
  const all = [...new Set([...shuffle(first), ...shuffle(POOL)].map((w) => w[0]))].filter((e) => e !== en && hasPic(e) && KIND_OF[e] !== en && KIND_OF[en] !== e);
  const same = (e) => !photo(e) === !photo(en);
  return [...all.filter(same), ...all.filter((e) => !same(e))].slice(0, n);
};
const tapPic = ([en, th], first, key) => ({ t: 'choice', q: 'แตะภาพที่ตรงกับคำนี้', word: en, opts: [en, ...near(en, 3, first)], say: en, sayFirst: true, why: picWhy(en, th), key });
const meanIt = ([en, th], first) => ({ t: 'choice', q: `"${en}" แปลว่าอะไร?`, opts: [th, ...shuffle(first.filter((w) => w[0] !== en && w[1] !== th)).slice(0, 2).map((w) => w[1])], say: en, sayFirst: true, why: picWhy(en, th) });
const nameIt = ([en, th], first, key) => ({ t: 'choice', q: 'ภาพนี้คือคำว่าอะไร?', show: en, opts: [en, ...near(en, 2, first)], say: en, why: picWhy(en, th), key });

function startLesson(l) {
  const [a, b] = shuffle(l.words.filter(([en]) => hasPic(en)));
  const queue = [{ t: 'cards', words: l.words }, ...(b ? [tapPic(a, l.words), nameIt(b, l.words)] : []), ...l.steps].map(prep);
  run = { kind: 'lesson', id: l.id, lesson: l, queue, pos: 0, total: queue.length,
    q: queue.filter((s) => !INFO.has(s.t)).length, good: 0, miss: 0, firstOk: 0, graded: new Set() };
  resetStep();
}

function reviewStep(k) {
  const c = S.srs[k];
  if (c.kind === 's') {
    // stronger cards get recalled from memory (type), weaker ones built from word tiles
    if (c.box >= 2 || Math.random() < 0.3) return prep({ t: 'type', th: c.th, en: c.en, alt: ALT.get(c.en), key: k });
    const extra = shuffle(POOL.map((p) => p[0]).filter((w) => !w.includes(' ') && !c.en.split(' ').includes(w))).slice(0, 2);
    return prep({ t: 'build', th: c.th, en: c.en, extra, key: k });
  }
  const others = shuffle(POOL.filter((p) => p[0] !== c.en && p[1] !== c.th)).slice(0, 2);
  const why = picWhy(c.en, c.th);
  switch (Math.floor(Math.random() * (hasPic(c.en) ? 5 : 3))) {
    case 3: return prep(tapPic([c.en, c.th], [], k));
    case 4: return prep(nameIt([c.en, c.th], [], k));
    case 0: return prep({ t: 'choice', q: `"${c.en}" แปลว่าอะไร?`, opts: [c.th, ...others.map((p) => p[1])], key: k, why, say: c.en, sayFirst: true });
    case 1: return prep({ t: 'choice', q: `"${c.th}" ภาษาอังกฤษคือ?`, opts: [c.en, ...others.map((p) => p[0])], key: k, why, say: c.en });
    default: return prep({ t: 'listen', en: c.en, opts: [c.en, ...others.map((p) => p[0])], key: k, why });
  }
}

// Category practice: 8 words, least-known first (not in the deck yet, then lowest box).
function startCat(cat) {
  const box = (en) => S.srs['w:' + en]?.box ?? -1;
  const ws = shuffle(cat.words).sort((a, b) => box(a[0]) - box(b[0])).slice(0, 8).map(([en, th]) => [en, th]);
  const quiz = shuffle(ws.map((w, i) => [tapPic, nameIt, meanIt][i % 3](w, cat.words)));
  const queue = [{ t: 'cards', words: ws }, ...quiz].map(prep);
  run = { kind: 'cat', cat, words: ws, queue, pos: 0, total: queue.length, q: quiz.length, good: 0, miss: 0, firstOk: 0, graded: new Set() };
  resetStep();
}

// Placement test: band by band, no feedback, stops at the first band not passed.
const QS_ALL = BANDS.reduce((a, b) => a + b.qs.length, 0);
function startTest() {
  run = { kind: 'test', queue: BANDS[0].qs.map(prep), pos: 0, band: 0, ans: [], total: QS_ALL, good: 0, miss: 0 };
  resetStep();
}
function answerTest(ok) {
  run.ans.push({ band: run.band, u: step().u, ok });
  run.good++; run.pos++; resetStep();
  if (run.pos < run.queue.length) return render();
  const mine = run.ans.filter((a) => a.band === run.band);
  if (mine.filter((a) => a.ok).length / mine.length >= PASS && run.band < BANDS.length - 1) {
    run.band++;
    run.queue.push(...BANDS[run.band].qs.map(prep));
    return render();
  }
  S.place = { ...place(run.ans), at: today() };
  save();
  run.result = { test: S.place };
  chime(true);
  render();
}

// Bible stories: key-word emoji join the picture map; practice is generated from the story lines.
for (const st of STORIES) for (const [en, , e] of st.words) if (e) PIC[en] ??= e;
const clean = (w) => w.replace(/^["'‘“(]+|[.,!?;:"'’”)]+$/g, '');
function startStory(st) {
  const L = st.lines.map(([en, th]) => ({ en, th }));
  const others = (l) => shuffle(L.filter((x) => x !== l));
  const short = shuffle(L.filter((l) => l.en.split(' ').length <= 8 && !/["“‘]/.test(l.en))).slice(0, 2);
  const rest = shuffle(L.filter((l) => !short.includes(l)));
  const extra = (l) => shuffle([...new Set(L.filter((x) => x !== l).flatMap((x) => x.en.split(' ').map(clean)))].filter((w) => w && !words(l.en).includes(words(w)[0]))).slice(0, 3);
  const quiz = [
    ...short.map((l) => ({ t: 'build', th: l.th, en: l.en, extra: extra(l) })),
    ...rest.slice(0, 2).map((l) => ({ t: 'listen', en: l.en, opts: [l.en, ...others(l).slice(0, 2).map((x) => x.en)] })),
    ...rest.slice(2, 3).map((l) => ({ t: 'choice', tag: 'ฟังแล้วแปล', q: 'ประโยคนี้แปลว่าอะไร?', say: l.en, sayFirst: true, opts: [l.th, ...others(l).slice(0, 2).map((x) => x.th)], why: `${l.en}\n= ${l.th}` })),
    ...st.qs.map((q) => ({ t: 'choice', tag: 'เข้าใจเรื่อง', q: q.q, opts: q.opts })),
    ...short.slice(0, 1).map((l) => ({ t: 'speak', en: l.en, th: l.th })),
  ];
  const queue = [{ t: 'cards', words: st.words.map(([en, th]) => [en, th]) }, ...quiz].map(prep);
  run = { kind: 'bible', story: st, short, queue, pos: 0, total: queue.length, q: quiz.length, good: 0, miss: 0, firstOk: 0, graded: new Set() };
  resetStep();
}

function startReview() {
  const d = due();
  const rest = Object.keys(S.srs).filter((k) => !d.includes(k)).sort((a, b) => S.srs[a].box - S.srs[b].box);
  // ponytail: nothing due → practise the weakest cards; a correct answer still moves them up a box.
  const keys = shuffle([...d, ...rest].slice(0, 10));
  run = { kind: 'review', queue: keys.map(reviewStep), pos: 0, total: keys.length, q: keys.length, good: 0, miss: 0, firstOk: 0, graded: new Set() };
  resetStep();
}

function check() {
  const s = step();
  const ok = s.t === 'build' ? sameSentence(run.pick.map((i) => s.tokens[i]).join(' '), s.en)
    : s.t === 'type' ? [s.en, ...(s.alt || [])].some((a) => sameSentence(run.typed, a))
    : run.chosen === s.opts[0];
  if (run.kind === 'test') return answerTest(ok);
  const answer = s.opts ? s.opts[0] : s.en;
  const why = s.why || (s.th ? `${s.en} = ${s.th}` : '');
  run.fb = { ok, answer, why, title: ok ? pick(PRAISE) : 'ยังไม่ถูก ไม่เป็นไรนะ' };
  if (s.key && !run.graded.has(s.key)) {
    run.graded.add(s.key);
    S.srs[s.key] = { ...S.srs[s.key], ...grade(S.srs[s.key], ok) };
    if (ok) run.firstOk++;
    save();
  }
  if (ok) run.good++;
  else { run.miss++; run.queue.push(prep(s)); } // wrong answers come back at the end
  chime(ok);
  const text = s.say || (s.t !== 'choice' && s.en);
  if (text) setTimeout(() => say(text), 250);
  render();
}

function passSpeak(heard) {
  const s = step();
  const why = heard ? `ระบบได้ยินว่า "${heard}"` : 'พูดออกเสียงทุกวัน ปากจะชินเอง';
  run.fb = { ok: true, title: pick(PRAISE), why: s.hide ? `${s.en} = ${s.th}\n${why}` : why };
  run.good++;
  chime(true);
  render();
}

function mic() {
  const s = step(), cur = run;
  const r = new SR();
  r.lang = 'en-US';
  r.maxAlternatives = 3;
  r.interimResults = false;
  run.heard = null;
  run.listening = true;
  hush();
  render();
  r.onresult = (e) => {
    const alts = [...e.results[0]].map((a) => a.transcript);
    cur.heard = alts.map((a) => ({ a, ...speechScore(s.en, a) })).sort((x, y) => y.score - x.score)[0];
  };
  r.onerror = (e) => { if (e.error !== 'no-speech' && e.error !== 'aborted') cur.micError = e.error; };
  r.onend = () => {
    if (run !== cur) return;
    run.listening = false;
    if (run.heard?.score >= 0.7) passSpeak(run.heard.a);
    else render();
  };
  r.start();
}

function next() {
  if (INFO.has(step().t)) run.good++;
  run.pos++;
  resetStep();
  if (run.pos >= run.queue.length) finish();
  else render();
}

function finish() {
  const r = run;
  let xp;
  if (r.kind === 'lesson') {
    xp = 10 + (r.miss ? 0 : 5);
    S.done[r.id] ??= { at: today() };
    for (const [en, th] of r.lesson.words) S.srs['w:' + en] ??= { en, th, kind: 'w', ...newCard() };
    for (const s of r.lesson.steps) if (s.t === 'build' || s.t === 'type') S.srs['s:' + s.en] ??= { en: s.en, th: s.th, kind: 's', ...newCard() };
  } else if (r.kind === 'bible') {
    xp = 10 + (r.miss ? 0 : 5);
    (S.bible ??= {})[r.story.id] = { at: today() };
    for (const [en, th] of r.story.words) S.srs['w:' + en] ??= { en, th, kind: 'w', ...newCard() };
    for (const l of r.short) S.srs['s:' + l.en] ??= { en: l.en, th: l.th, kind: 's', ...newCard() };
  } else if (r.kind === 'cat') {
    xp = 10 + (r.miss ? 0 : 5);
    for (const [en, th] of r.words) S.srs['w:' + en] ??= { en, th, kind: 'w', ...newCard() };
  } else {
    xp = r.firstOk + (r.miss ? 0 : 5);
  }
  const justMet = addXp(S.days, xp, S.goal);
  S.xp += xp;
  save();
  r.result = { xp, acc: Math.round((100 * r.q) / (r.q + r.miss || 1)), justMet, streak: streak(S.days) };
  if (justMet) chime(true);
  render();
}

// ── Views ─────────────────────────────────────────────────────────
const ALL_EX = LESSONS.flatMap((l) => l.steps.filter((s) => s.t === 'teach').flatMap((s) => s.ex)).filter(([en]) => /[.?!]$/.test(en));

function home() {
  const t = today(), xp = xpToday(), g = S.goal, st = streak(S.days, t), met = S.days[t]?.met;
  const C = 2 * Math.PI * 34, pct = Math.min(1, xp / g);
  const nx = nextLesson(), d = due().length, deck = Object.keys(S.srs).length;
  const h = new Date().getHours();
  const greet = h < 12 ? 'อรุณสวัสดิ์ ☀️' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น';
  const head = met ? 'ถึงเป้าหมายวันนี้แล้ว เก่งมาก!' : xp ? `อีกนิดเดียว เหลือ ${g - xp} XP` : 'วันละนิด เริ่มกันเลย';
  const mon = addDays(t, -((new Date(t + 'T12:00').getDay() + 6) % 7));
  const week = 'จ อ พ พฤ ศ ส อา'.split(' ').map((n, i) => {
    const k = addDays(mon, i);
    return `<div class="d ${S.days[k]?.met ? 'met' : ''} ${k === t ? 'today' : ''}"><span>${S.days[k]?.met ? I.check : ''}</span><small>${n}</small></div>`;
  }).join('');
  const [pen, pth] = ALL_EX[daysBetween('2026-01-01', t) % ALL_EX.length];
  const unitsDone = UNITS.reduce((a, u) => a + (u.lessons ? u.lessons.filter((l) => S.done[l.id]).length / u.lessons.length : 0), 0);
  const prog = Math.round((100 * unitsDone) / UNITS.length);
  const nu = nx?.unit;

  return `
  <header class="top">
    <div class="brand">${LOGO}<span>Daily English</span></div>
    <div class="pill sun ${st ? '' : 'off'}" title="วันติดต่อกัน">${I.sun}<b>${st}</b></div>
  </header>
  <section class="hero">
    <div class="hero-row">
      <div class="hero-txt"><p class="greet">${greet}</p><h1>${head}</h1><p class="sub">เป้าหมาย ${g} XP ต่อวัน · สตรีค ${st} วัน</p></div>
      <div class="ring-wrap"><svg class="ring" viewBox="0 0 80 80"><circle class="track" cx="40" cy="40" r="34"/><circle class="fill" cx="40" cy="40" r="34" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg><b>${xp}<small>/${g} XP</small></b></div>
    </div>
    <div class="week">${week}</div>
  </section>
  ${S.place ? '' : `
  <a class="card place-cta" href="#/test">
    <div class="kicker">ยังไม่รู้ว่าควรเริ่มตรงไหน?</div>
    <h3>วัดระดับภาษาอังกฤษ</h3><p>3–15 นาที · มีข้อฟังแล้วแปล · บอกว่าควรเริ่มหน่วยไหน</p>
    <span class="btn ghost">เริ่มวัดระดับ ${I.play}</span>
  </a>`}
  ${nx ? `
  <a class="card next" href="#/lesson/${nx.id}">
    <div class="kicker">${S.place ? `ระดับ ${S.place.level} · ` : ''}หน่วย ${UNITS.indexOf(nu) + 1} · บทที่ ${nu.lessons.findIndex((l) => l.id === nx.id) + 1}/${nu.lessons.length} · ${nu.level}</div>
    <h3>${esc(nx.title)}</h3><p>${esc(nx.th)}</p>
    <span class="btn">${Object.keys(S.done).length ? 'เรียนบทต่อไป' : 'เริ่มบทเรียนแรก'} ${I.play}</span>
  </a>` : `<div class="card next"><div class="kicker">${S.place?.start > UNITS.length ? `ระดับ ${S.place.level} · เกินเนื้อหาคอร์สนี้แล้ว` : 'เรียนครบทุกบทแล้ว'}</div><h3>จบคอร์ส A0 → C2 แล้ว 🎉</h3><p>ต่อจากนี้ทบทวนทุกวันให้คำศัพท์ไม่หาย อ่านเรื่องจากไบเบิล และดูหนังหรือซีรีส์ ลองปิดซับดูทีละฉาก</p></div>`}
  <a class="card rev" href="#/review">
    <div class="rev-ic">${I.review}</div>
    <div><h3>ทบทวนความจำ</h3><p>${d ? `${d} รายการถึงรอบทบทวนวันนี้` : deck ? 'ยังไม่ถึงรอบ แต่ฝึกเพิ่มได้เสมอ' : 'เรียนบทแรกแล้วคำศัพท์จะมาอยู่ที่นี่'}</p></div>
    ${d ? `<b class="count">${d}</b>` : ''}
  </a>
  <div class="card phrase">
    <div class="kicker">ประโยคประจำวัน</div>
    <div class="phrase-row"><button class="sp" data-act="say" data-v="${esc(pen)}" aria-label="ฟัง">${I.speaker}</button><div><b class="en">${esc(pen)}</b><span>${esc(pth)}</span></div></div>
  </div>
  <div class="card target">
    <div class="target-row">
      <div><div class="kicker">เป้าหมายใหญ่</div><h3>ฟังออก แปลได้ พูดสื่อสารได้<br>ภายในสิ้นปี 2027</h3></div>
      <div class="cd"><b>${daysBetween(t, TARGET)}</b><small>วันที่เหลือ</small></div>
    </div>
    <div class="bar"><i style="width:${Math.max(prog, 2)}%"></i></div>
    <small class="muted">เส้นทาง ${prog}% · ${nu ? `ตอนนี้อยู่ ${nu.level} หน่วย ${UNITS.indexOf(nu) + 1}: ${esc(nu.title)}` : 'จบเนื้อหาที่มีแล้ว'}</small>
  </div>`;
}

function path() {
  return `
  <header class="page-h"><h1>เส้นทางสู่การพูดได้</h1><p>18 เดือน · 36 หน่วย · A0 → C2 · ม.ค. 2027 – มิ.ย. 2028</p></header>
  <a class="card place-bar" href="#/test">${S.place
    ? `<span class="lv-badge">${S.place.level}</span><div><b>ระดับของคุณ: ${S.place.level}</b><small>${esc(unitName(S.place.start))} · แตะเพื่อดูผลหรือวัดใหม่</small></div>`
    : `<span class="lv-badge">?</span><div><b>ไม่แน่ใจว่าควรเริ่มตรงไหน?</b><small>วัดระดับก่อน แล้วข้ามหน่วยที่รู้แล้วได้เลย</small></div>`}</a>
  ${LEVELS.map((lv) => `
  <section class="level">
    <div class="lv-h"><span class="lv-badge">${lv.id}</span><div><b>${lv.name}</b><small>${lv.th} · ${lv.months}</small></div></div>
    ${UNITS.filter((u) => u.level === lv.id).map(unitCard).join('')}
  </section>`).join('')}`;
}

function unitCard(u) {
  const n = UNITS.indexOf(u) + 1, ls = u.lessons || [], done = ls.filter((l) => S.done[l.id]).length;
  const state = !ls.length ? (skipped(u) ? 'active' : 'soon') : done === ls.length ? 'complete' : ls.some(isOpen) ? 'active' : 'locked';
  return `
  <article class="unit ${state}">
    <div class="u-h"><span class="u-n">${state === 'complete' ? I.check : n}</span>
      <div><small>หน่วย ${n} · ${u.month}${ls.length ? ` · ${done}/${ls.length} บท` : ''}</small><h3>${esc(u.title)}</h3><p>${esc(u.th)}</p></div></div>
    <p class="u-goal">${esc(u.goal)}</p>
    ${skipped(u) && state !== 'complete' ? '<div class="soon-tag pass">ผ่านจากแบบทดสอบ · เปิดเรียนทบทวนได้</div>' : ''}
    ${ls.length ? `<ol class="trail">${ls.map(stone).join('')}</ol>` : skipped(u) ? '' : '<div class="soon-tag">กำลังเตรียมเนื้อหา</div>'}
  </article>`;
}

function stone(l) {
  const st = S.done[l.id] ? 'done' : l.id === nextLesson()?.id ? 'current' : isOpen(l) ? 'open' : 'locked';
  const attr = st === 'locked' ? 'data-act="locked" role="link" aria-disabled="true"' : `href="#/lesson/${l.id}"`;
  return `<li><a class="stone ${st}" ${attr}><span class="dot">${st === 'done' ? I.check : st === 'locked' ? I.lock : I.play}</span>
    <div><b>${esc(l.title)}</b><small>${esc(l.th)}</small></div>${st === 'current' ? '<em>เริ่ม</em>' : ''}</a></li>`;
}

function reviewPage() {
  const keys = Object.keys(S.srs), d = due().length;
  const strong = keys.filter((k) => S.srs[k].box >= 3).length;
  const list = keys.sort((a, b) => S.srs[a].due.localeCompare(S.srs[b].due));
  return `
  <header class="page-h"><h1>ทบทวนความจำ</h1><p>คลังของคุณ ${keys.length} รายการ · จำแม่นแล้ว ${strong}</p></header>
  <div class="card rev-hero">
    <b class="big">${d}</b><p>รายการถึงรอบทบทวนวันนี้</p>
    ${keys.length ? `<button class="btn" data-act="review-go">${d ? 'เริ่มทบทวน' : 'ฝึกเพิ่ม'} ${I.play}</button>` : '<p class="muted">เรียนบทแรกให้จบ แล้วคำศัพท์กับประโยคจะเข้ามาในคลังอัตโนมัติ</p>'}
  </div>
  <div class="card note"><div class="tag teacher">โน้ตจากครู</div>
    <p>สมองเราลืมเร็วมากถ้าไม่ทบทวน ครูจึงใช้หลัก <b>Spaced Repetition</b> คือทบทวน "ก่อนจะลืมพอดี" แล้วเว้นระยะให้ห่างขึ้นเรื่อย ๆ: 1 → 2 → 4 → 7 → 14 → 30 วัน ถ้าตอบผิด คำนั้นจะกลับมาเริ่มรอบใหม่ ทบทวนวันละไม่กี่นาที ดีกว่าอ่านรวดเดียวทั้งคืน</p>
  </div>
  ${list.length ? `<h2 class="sec">คลังของฉัน</h2><ul class="deck">${list.map((k) => {
    const c = S.srs[k], lv = Math.min(4, Math.ceil(c.box / 2));
    return `<li><button class="sp sm" data-act="say" data-v="${esc(c.en)}" aria-label="ฟัง">${I.speaker}</button>${c.kind === 'w' ? art(c.en, 'art sm') : ''}<div><b>${esc(c.en)}</b><small>${esc(c.th)}</small></div>
      <span class="str" title="ความแม่น">${[1, 2, 3, 4].map((i) => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</span></li>`;
  }).join('')}</ul>` : ''}`;
}

const unitName = (n) => UNITS[n - 1] ? `หน่วย ${n}: ${UNITS[n - 1].title}` : 'ผ่านทุกหน่วยในเส้นทางแล้ว';
const ladder = (lv) => `<ol class="ladder">${Object.entries(LEVEL_INFO).map(([id, x]) => `<li class="${id === lv ? 'on' : ''}"><span class="lv-badge">${id}</span><div><b>${esc(x.movie)}</b>${id === lv ? '<small>ตอนนี้คุณอยู่ตรงนี้</small>' : ''}</div></li>`).join('')}</ol>`;

function testPage() {
  const p = S.place;
  return `
  <header class="page-h"><h1>วัดระดับภาษาอังกฤษ</h1><p>รู้ว่าควรเริ่มหน่วยไหน และห่างจากเป้าหมาย "ดูหนังรู้เรื่อง" แค่ไหน</p></header>
  <div class="card">
    <ul class="ticks">
      <li>เริ่มจากง่ายที่สุด ถ้าทำได้ดีจะยากขึ้นทีละระดับ A0 → C2</li>
      <li>ไม่ต้องเดา ไม่รู้ให้กด <b>"ไม่รู้"</b> ผลจะแม่นกว่า</li>
      <li>มีข้อฟังแล้วแปล ระดับสูงพูดเร็วแบบในหนัง เปิดเสียงด้วยนะ</li>
      <li>ใช้เวลา 3–15 นาที แล้วแต่ระดับ ทำซ้ำได้เสมอ</li>
    </ul>
    <button class="btn wide" data-act="test-go">${p ? 'ทำแบบทดสอบอีกครั้ง' : 'เริ่มวัดระดับ'} ${I.play}</button>
  </div>
  ${p ? `<h2 class="sec">ผลครั้งล่าสุด (${p.at})</h2><div class="card">${placeCard(p)}</div>` : ''}`;
}

function placeCard(p) {
  const info = LEVEL_INFO[p.level], u = UNITS[p.start - 1];
  return `<div class="place-h"><span class="lv-big">${p.level}</span><div><b>${esc(info.name)}</b><p>${esc(info.can)}</p></div></div>
    <p class="start">${p.start === BEYOND ? 'คุณผ่านทุกหน่วยในเส้นทางนี้แล้ว ต่อไปคือฝึกฟังจากหนังจริง' : `เริ่มเรียนที่ <b>${esc(unitName(p.start))}</b>`}
    ${u && !u.lessons ? '<br><small class="muted">หน่วยนี้กำลังเตรียมเนื้อหา ระหว่างนี้ฝึกคำศัพท์และทบทวนบทก่อนหน้าได้</small>' : ''}</p>
    <div class="scores">${p.score.map((s) => `<span class="${s.ok / s.n >= PASS ? 'pass' : ''}">${s.id} ${s.ok}/${s.n}</span>`).join('')}</div>
    <h3 class="sec sm">เป้าหมายดูหนังของคุณ</h3>${ladder(p.level)}`;
}

function biblePage() {
  const read = (id) => S.bible?.[id];
  const n = STORIES.filter((st) => read(st.id)).length;
  const card = (st) => `<a class="story ${read(st.id) ? 'read' : ''}" href="#/bible/${st.id}"><span class="s-emo">${st.emoji}</span>
    <div><b>${esc(st.title)}</b><small>${esc(st.th)}</small><small class="muted">${esc(st.ref)} · ${st.level}</small></div></a>`;
  return `
  <header class="page-h"><h1>อังกฤษจากพระคัมภีร์</h1><p>${STORIES.length} เรื่องจากไบเบิล เล่าด้วยอังกฤษง่าย ๆ · อ่าน ฟัง แปล พูดตาม${n ? ` · อ่านแล้ว ${n}` : ''}</p></header>
  ${[['OT', 'พันธสัญญาเดิม', 'Old Testament'], ['NT', 'พันธสัญญาใหม่', 'New Testament']].map(([p, th, en]) => {
    const list = STORIES.filter((st) => st.part === p);
    return list.length ? `<h2 class="sec">${th} <small class="muted">${en}</small></h2><div class="stories">${list.map(card).join('')}</div>` : '';
  }).join('')}
  <p class="muted small credit">ข้อพระคัมภีร์ภาษาอังกฤษจาก World English Bible (สาธารณสมบัติ) · เนื้อเรื่องและคำแปลไทยเรียบเรียงใหม่เพื่อการเรียนภาษา</p>`;
}

let hideTh = false;
function storyPage(st) {
  return `
  <a class="back" href="#/bible">‹ ทุกเรื่อง</a>
  <header class="story-h"><span class="s-emo big">${st.emoji}</span><div><h1>${esc(st.title)}</h1><p>${esc(st.th)}</p><small class="muted">${esc(st.ref)} · ระดับ ${st.level}</small></div></header>
  <div class="row-btns story-ctl">
    <button class="btn" data-act="read-all">${I.speaker} ฟังทั้งเรื่อง</button>
    <button class="btn ghost" data-act="toggle-th">${hideTh ? 'แสดงคำแปล' : 'ซ่อนคำแปล'}</button>
  </div>
  <div class="chips">${st.words.map(([en, th]) => `<button class="chip" data-act="say" data-v="${esc(en)}">${PIC[en] || ''} <b>${esc(en)}</b> ${esc(th)}</button>`).join('')}</div>
  <ol class="lines ${hideTh ? 'hide-th' : ''}">${st.lines.map(([en, th], i) => `<li data-i="${i}">${spk(en)}<div><b class="en">${esc(en)}</b><span>${esc(th)}</span></div></li>`).join('')}</ol>
  <div class="card verse"><div class="kicker">ข้อพระคัมภีร์ · ${esc(st.verse.ref)}</div>
    <div class="phrase-row">${spk(st.verse.en)}<div><b class="en">${esc(st.verse.en)}</b><span>${esc(st.verse.th)}</span></div></div></div>
  ${st.point ? `<div class="card note"><div class="tag teacher">โน้ตจากครู</div><p>${nl(st.point.th)}</p></div>` : ''}
  <button class="btn wide" data-act="story-go" data-v="${st.id}">ฝึกเรื่องนี้ ${I.play}</button>`;
}

// Read a list of lines in order, highlighting the one being spoken.
async function readAll(lines) {
  stopVoice();
  const id = readId, mark = (i) => document.querySelectorAll('.lines li').forEach((li) => li.classList.toggle('now', +li.dataset.i === i));
  for (const [i, text] of lines.entries()) {
    if (id !== readId) return;
    mark(i);
    await say(text);
  }
  if (id === readId) mark(-1);
}

function wordsPage() {
  const n = CATS.reduce((a, c) => a + c.words.length, 0);
  return `
  <header class="page-h"><h1>คำศัพท์ตามหมวด</h1><p>${CATS.length} หมวด · ${n} คำ · ของรอบตัวที่เจอทุกวัน</p></header>
  <div class="cats">${CATS.map((c) => {
    const k = c.words.filter((w) => S.srs['w:' + w[0]]).length;
    return `<a class="cat" href="#/words/${c.id}">${art(c.words[0][0])}<div><b>${esc(c.th)}</b><small>${esc(c.en)} · ${c.words.length} คำ${k ? ` · ฝึกแล้ว ${k}` : ''}</small><div class="bar"><i style="width:${Math.max(2, (100 * k) / c.words.length)}%"></i></div></div></a>`;
  }).join('')}</div>`;
}

function catPage(c) {
  const k = c.words.filter((w) => S.srs['w:' + w[0]]).length;
  return `
  <a class="back" href="#/words">‹ ทุกหมวด</a>
  <header class="page-h"><h1>${esc(c.th)}</h1><p>${esc(c.en)} · ${c.words.length} คำ · ฝึกแล้ว ${k}</p></header>
  <button class="btn wide" data-act="cat-go" data-v="${c.id}">ฝึกหมวดนี้ทีละ 8 คำ ${I.play}</button>
  <p class="hint left cat-hint">แตะการ์ดเพื่อฟังเสียง · คำที่ฝึกแล้ว (✓) จะเข้าคลังทบทวนให้อัตโนมัติ</p>
  <div class="wcards">${c.words.map(([en, th]) => `<button class="wcard ${S.srs['w:' + en] ? 'have' : ''}" data-act="say" data-v="${esc(en)}">${art(en)}<b>${esc(en)}</b><small>${esc(th)}</small></button>`).join('')}</div>`;
}

function me() {
  const keys = Object.keys(S.srs), t = today();
  const tiles = [
    [streak(S.days), 'วันติดต่อกัน'], [bestStreak(S.days), 'สตรีคสูงสุด'], [S.xp, 'XP ทั้งหมด'],
    [Object.keys(S.done).length, 'บทที่เรียนจบ'], [keys.length, 'คำ/ประโยคในคลัง'], [keys.filter((k) => S.srs[k].box >= 3).length, 'จำแม่นแล้ว'],
  ];
  const start = addDays(t, -((new Date(t + 'T12:00').getDay() + 6) % 7) - 7 * 15);
  const heat = [...Array(112)].map((_, i) => {
    const k = addDays(start, i), x = S.days[k]?.xp || 0;
    const l = k > t ? 'fut' : !x ? '' : x >= S.goal * 2 ? 'l3' : S.days[k].met ? 'l2' : 'l1';
    return `<i class="${l}" title="${k}: ${x} XP"></i>`;
  }).join('');
  const goals = [[10, 'ชิล ๆ', '~5 นาที'], [20, 'สม่ำเสมอ', '~10 นาที'], [30, 'จริงจัง', '~15 นาที'], [50, 'เต็มที่', '~25 นาที']];
  const rates = [[0.7, 'ช้า'], [0.9, 'ปกติ'], [1, 'เร็ว']];
  return `
  <header class="page-h"><h1>ความคืบหน้าของฉัน</h1><p>ทุกอย่างเก็บในเครื่องนี้เท่านั้น</p></header>
  <div class="tiles">${tiles.map(([v, l]) => `<div class="tile"><b>${v}</b><small>${l}</small></div>`).join('')}</div>
  <h2 class="sec">ระดับของฉัน</h2>
  ${S.place ? `<div class="card">${placeCard(S.place)}<a class="btn ghost wide" href="#/test">วัดระดับใหม่</a></div>`
    : '<a class="card place-bar" href="#/test"><span class="lv-badge">?</span><div><b>ยังไม่ได้วัดระดับ</b><small>3–15 นาที · แตะเพื่อเริ่ม</small></div></a>'}
  <h2 class="sec">16 สัปดาห์ล่าสุด</h2>
  <div class="card"><div class="heat">${heat}</div><div class="legend"><span>น้อย</span><i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><span>มาก</span></div></div>
  <h2 class="sec">เป้าหมายรายวัน</h2>
  <div class="seg four">${goals.map(([v, n, m]) => `<button class="${S.goal === v ? 'on' : ''}" data-act="goal" data-v="${v}"><b>${v} XP</b><span>${n}</span><small>${m}</small></button>`).join('')}</div>
  <h2 class="sec">โหมดหน้าจอ</h2>
  <div class="seg three">${[['auto', 'อัตโนมัติ', 'ตามมือถือ'], ['light', 'กลางวัน', 'พื้นสว่าง'], ['dark', 'กลางคืน', 'พื้นมืด ถนอมตา']].map(([v, n, m]) => `<button class="${S.theme === v ? 'on' : ''}" data-act="theme" data-v="${v}"><b>${n}</b><small>${m}</small></button>`).join('')}</div>
  <h2 class="sec">ความเร็วเสียงอ่าน</h2>
  <div class="seg three">${rates.map(([v, n]) => `<button class="${S.rate === v ? 'on' : ''}" data-act="rate" data-v="${v}"><b>${n}</b></button>`).join('')}</div>
  <h2 class="sec">ใช้ตอนไม่มีเน็ต</h2>
  <div class="card offline" id="offline">${offlineCard()}</div>
  ${SR ? '' : '<p class="muted small">เบราว์เซอร์นี้ไม่รองรับการตรวจเสียงพูด แนะนำ Chrome หรือ Safari (ยังฝึกพูดแบบตรวจเองได้)</p>'}
  <h2 class="sec">ส่งความเห็น</h2>
  <button class="card place-bar" data-act="fb"><span class="lv-badge">${I.flag}</span><div><b>บอกเราได้เลย</b><small>เจอเฉลยผิด เสียงแปลก ๆ หรืออยากให้มีอะไรเพิ่ม · ระหว่างเรียนกดธง ⚑ มุมขวาบนได้ด้วย</small></div></button>
  <h2 class="sec">สำรองข้อมูล</h2>
  <div class="row-btns"><button class="btn ghost" data-act="export">ส่งออกไฟล์</button><button class="btn ghost" data-act="import">นำเข้าไฟล์</button></div>
  <input type="file" id="imp" accept="application/json" hidden>
  <button class="link" data-act="reset">ล้างความคืบหน้าทั้งหมด</button>`;
}

// Step views
const opt = (s, o, i) => {
  const f = run.fb, cls = !f ? (run.chosen === o ? 'sel' : '') : o === s.opts[0] ? 'right' : run.chosen === o ? 'wrong' : '';
  return `<button class="opt ${cls}" data-act="opt" data-v="${i}" ${f ? 'disabled' : ''} ${s.word ? `aria-label="${esc(o)}"` : ''}><kbd>${i + 1}</kbd>${s.word ? art(o) : `<span>${esc(o)}</span>`}</button>`;
};
const spk = (en, cls = 'sp', rate) => `<button class="${cls}" data-act="say" data-v="${esc(en)}" ${rate ? `data-r="${rate}"` : ''} aria-label="ฟัง">${I.speaker}</button>`;
// Sentence-part colors, shared by the formula blocks and the colored examples.
const ROLE = { S: 'ประธาน', V: 'กริยา', O: 'กรรม', A: 'คุณศัพท์', N: 'คำนาม', P: 'สถานที่', T: 'เวลา', B: 'be', M: 'ของใคร', X: 'ไม่', Q: 'คำถาม' };
const TOK = { S: 'S', he: 'S', V: 'V', V1: 'V', 'V-s': 'V', O: 'O', Adjective: 'A', Adj: 'A', Noun: 'N', N: 'N', Place: 'P', Time: 'T', time: 'T', be: 'B', Be: 'B', am: 'B', my: 'M', not: 'X', 'Wh-': 'Q' };
const formula = (f) => !f.includes('+') ? `<div class="formula">${esc(f)}</div>`
  : `<div class="blocks">${f.split('+').map((p) => p.trim().replace(/^\(|\)$/g, '')).map((p) => {
    const r = TOK[p.split(' ')[0]];
    return `<span class="blk r-${r || '-'}"><b>${esc(p)}</b>${r ? `<small>${ROLE[r]}</small>` : ''}</span>`;
  }).join('<i>+</i>')}</div>`;
const colorEn = (en, roles) => en.split(' ').map((w, i) => `<span class="r-${roles.split(' ')[i]}">${esc(w)}</span>`).join(' ');
const colorTh = (chunks) => chunks.split('|').map((c) => { const i = c.lastIndexOf(':'); return `<span class="r-${c.slice(i + 1)}">${esc(c.slice(0, i))}</span>`; }).join('');
const picRow = (en) => { const p = strip(en); return p ? `<div class="strip" aria-hidden="true">${p}</div>` : ''; };
const VIEW = {
  cards: (s) => `<div class="tag teacher">คำศัพท์ใหม่</div><h2>${s.words.length} คำใหม่ในบทนี้</h2>
    <p class="hint left">ดูภาพ แตะการ์ดเพื่อฟังเสียง แล้วพูดตามออกเสียง</p>
    <div class="wcards">${s.words.map(([en, th]) => `<button class="wcard" data-act="say" data-v="${esc(en)}">${art(en)}<b>${esc(en)}</b><small>${esc(th)}</small></button>`).join('')}</div>`,
  teach: (s) => `<div class="tag teacher">โน้ตจากครู</div><h2>${esc(s.title)}</h2>
    ${s.formula ? formula(s.formula) : ''}
    <p class="th">${nl(s.th)}</p>
    ${s.ex.some((x) => x[3]) ? '<p class="hint left">สีเดียวกัน = ส่วนเดียวกันของประโยค ดูว่าภาษาไทยกับอังกฤษเรียงต่างกันตรงไหน</p>' : ''}
    <ul class="ex">${s.ex.map(([en, th, er, tr]) => `<li>${spk(en)}<div><b class="en">${er ? colorEn(en, er) : esc(en)}</b><span>${tr ? colorTh(tr) : esc(th)}</span></div></li>`).join('')}</ul>`,
  choice: (s) => `<div class="tag">${s.tag || (s.word || s.show ? 'จับคู่ภาพ' : 'เลือกคำตอบ')}</div><h2 class="q">${esc(s.q)}</h2>
    ${s.word ? `<div class="word-big">${spk(s.word)}<b>${esc(s.word)}</b></div>` : s.sayFirst ? `<div class="play ${s.tag ? '' : 'sm'}">${spk(s.say, s.tag ? 'big-sp' : 'sp', s.rate)}</div>` : ''}
    ${s.show ? `<div class="pic-big">${art(s.show)}</div>` : ''}
    <div class="opts ${s.word ? 'grid' : ''}">${s.o.map((o, i) => opt(s, o, i)).join('')}</div>`,
  listen: (s) => `<div class="tag">ฟังแล้วเลือก</div><h2>คุณได้ยินประโยคไหน?</h2>
    <div class="play">${spk(s.en, 'big-sp')}<button class="slow" data-act="slow" data-v="${esc(s.en)}">ฟังช้า ๆ</button></div>
    <div class="opts">${s.o.map((o, i) => opt(s, o, i)).join('')}</div>`,
  build: (s) => `<div class="tag">เรียงประโยค</div><h2>แปลเป็นภาษาอังกฤษ</h2>
    ${picRow(s.en)}<div class="th-prompt">${esc(s.th)}</div>
    <div class="answer">${run.pick.map((ti, i) => `<button class="chip" data-act="untok" data-v="${i}" ${run.fb ? 'disabled' : ''}>${esc(s.tokens[ti])}</button>`).join('') || '<span class="ph">แตะคำด้านล่างเพื่อเรียงประโยค</span>'}</div>
    <div class="bank">${s.tokens.map((w, i) => `<button class="chip ${run.pick.includes(i) ? 'used' : ''}" data-act="tok" data-v="${i}" ${run.pick.includes(i) || run.fb ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`,
  type: (s) => {
    const f = run.fb, h = f && !f.ok && run.typed.trim() && speechScore(s.en, run.typed);
    return `<div class="tag">${I.pen} พิมพ์เอง</div><h2>แปลเป็นภาษาอังกฤษ</h2>
    ${picRow(s.en)}<div class="th-prompt">${esc(s.th)}</div>
    <input id="typed" class="type-in" type="text" lang="en" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false"
      placeholder="พิมพ์ประโยคภาษาอังกฤษ..." value="${esc(run.typed)}" ${f ? 'disabled' : ''}>
    ${h ? `<p class="hint">คำที่ขาดหรือผิดในประโยคที่ถูก:</p><p class="heard">${h.words.map((w, i) => `<span class="${h.hits[i] ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ')}</p>` : ''}
    ${f ? '' : '<button class="link-btn" data-act="giveup">นึกไม่ออก? ดูเฉลย</button>'}`;
  },
  speak: (s) => {
    const h = run.heard, canMic = SR && !run.micError, showEn = !s.hide || run.peek || h || run.fb;
    return `<div class="tag">${I.mic} ${s.hide ? 'พูดเอง' : 'ฝึกพูด'}</div><h2>${s.hide ? 'พูดประโยคนี้เป็นภาษาอังกฤษ' : 'พูดประโยคนี้ออกเสียง'}</h2>
    ${showEn ? `<div class="say-card">${spk(s.en)}<div><b class="en">${esc(s.en)}</b><span>${esc(s.th)}</span></div></div>`
      : `${picRow(s.en)}<div class="th-prompt">${esc(s.th)}</div><button class="link-btn" data-act="peek">นึกไม่ออก? ดูเฉลย</button>`}
    ${h ? `<p class="heard">${h.words.map((w, i) => `<span class="${h.hits[i] ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ')}</p>
      <p class="hint">ได้ยินว่า "${esc(h.a)}" · ตรง ${Math.round(h.score * 100)}%</p>` : ''}
    ${canMic
      ? `<button class="mic ${run.listening ? 'on' : ''}" data-act="mic" ${run.fb || run.listening ? 'disabled' : ''} aria-label="กดแล้วพูด">${I.mic}</button>
         <p class="hint">${run.fb ? '' : run.listening ? 'กำลังฟัง... พูดได้เลย' : h ? 'เกือบแล้ว! ฟังอีกรอบแล้วลองใหม่' : s.hide && !showEn ? 'แปลในหัว แล้วแตะไมค์พูดออกมาเลย' : 'แตะไมค์แล้วพูดตาม'}</p>`
      : `<p class="hint">${run.micError ? `ใช้ไมค์ไม่ได้ (${esc(run.micError)})` : 'เบราว์เซอร์นี้ไม่รองรับการตรวจเสียงพูด'}<br>${s.hide ? 'พูดออกเสียงดัง ๆ ก่อน แล้วดูเฉลยเทียบ' : 'ฟังแล้วพูดตามออกเสียงดัง ๆ'} จากนั้นกด "พูดแล้ว"</p>
         ${run.fb ? '' : '<button class="btn ghost wide" data-act="selfok">พูดแล้ว</button>'}`}`;
  },
};

function footer(s) {
  const f = run.fb;
  if (f) return `<div class="fb"><b>${f.ok ? I.check : I.x} ${esc(f.title)}</b>
    ${!f.ok && f.answer ? `<p>คำตอบที่ถูก: <b>${esc(f.answer)}</b></p>` : ''}${f.why ? `<p class="why">${nl(f.why)}</p>` : ''}</div>
    <button class="btn" data-act="next">ต่อไป</button>`;
  if (INFO.has(s.t)) return `<button class="btn" data-act="next">${s.t === 'cards' ? 'จำแล้ว ไปต่อ' : 'เข้าใจแล้ว'}</button>`;
  if (s.t === 'speak') return '<button class="btn ghost" data-act="skip">ตอนนี้พูดไม่สะดวก ข้ามไปก่อน</button>';
  if (run.kind === 'test') return `<div class="row-btns"><button class="btn ghost" data-act="dunno">ไม่รู้</button><button class="btn" data-act="check" ${run.chosen != null ? '' : 'disabled'}>ตอบ</button></div>`;
  const ready = s.t === 'build' ? run.pick.length : s.t === 'type' ? run.typed.trim() : run.chosen != null;
  return `<button class="btn" data-act="check" ${ready ? '' : 'disabled'}>ตรวจคำตอบ</button>`;
}

function runView() {
  if (run.result?.test) {
    return `<div class="finish test-done">
      <h1>ผลวัดระดับ</h1>
      <div class="card">${placeCard(run.result.test)}</div>
      <button class="btn" data-act="home">ไปที่เส้นทาง</button>
    </div>`;
  }
  if (run.result) {
    const { xp, acc, justMet, streak: st } = run.result, left = Math.max(0, S.goal - xpToday());
    return `<div class="finish">
      <div class="sunburst">${BIG_SUN}</div>
      <h1>${{ lesson: 'จบบทเรียนแล้ว!', cat: 'ฝึกคำศัพท์เสร็จแล้ว!', bible: 'จบเรื่องนี้แล้ว!' }[run.kind] || 'ทบทวนเสร็จแล้ว!'}</h1>
      <p class="muted">${run.kind === 'lesson' ? `${esc(run.lesson.title)} · ${esc(run.lesson.th)}` : run.kind === 'cat' ? esc(run.cat.th) : run.kind === 'bible' ? `${esc(run.story.title)} · ${esc(run.story.th)}` : 'ความจำของคุณแน่นขึ้นอีกนิด'}</p>
      <div class="trio"><div><b>+${xp}</b><small>XP</small></div><div><b>${acc}%</b><small>แม่นยำ</small></div><div><b>${st}</b><small>วันติดต่อกัน</small></div></div>
      ${justMet ? `<div class="banner">${I.sun} ถึงเป้าหมายวันนี้แล้ว! สตรีค ${st} วัน</div>` : left ? `<p class="muted">อีก ${left} XP ถึงเป้าหมายวันนี้</p>` : ''}
      ${run.kind === 'lesson' ? '<p class="muted small">คำศัพท์และประโยคจากบทนี้เข้าคลังทบทวนแล้ว</p>' : run.kind === 'cat' ? `<p class="muted small">คำศัพท์ ${run.words.length} คำเข้าคลังทบทวนแล้ว</p>` : run.kind === 'bible' ? '<p class="muted small">คำศัพท์และประโยคจากเรื่องนี้เข้าคลังทบทวนแล้ว</p>' : ''}
      <button class="btn" data-act="home">ไปต่อ</button>
    </div>`;
  }
  const s = step(), pct = Math.round((100 * run.good) / run.total);
  const anim = shownStep !== s ? 'anim' : '';
  shownStep = s; // animate only when the step changes, not on every tap
  return `<div class="run">
    <div class="run-top"><button class="icon" data-act="quit" aria-label="ออก">${I.x}</button><div class="bar"><i style="width:${pct}%"></i></div><button class="icon" data-act="fb" aria-label="แจ้งปัญหาข้อนี้">${I.flag}</button></div>
    <main class="stage ${anim}">${VIEW[s.t](s)}</main>
    <footer class="foot ${run.fb ? (run.fb.ok ? 'ok' : 'bad') : ''}">${footer(s)}</footer>
  </div>`;
}

// ── Router ────────────────────────────────────────────────────────
function render() {
  const [, page = '', arg, sub] = location.hash.split('/');
  const cat = page === 'words' && CATS.find((c) => c.id === arg);
  const story = page === 'bible' && STORIES.find((st) => st.id === arg);
  const full = page === 'lesson' || (['review', 'test'].includes(page) && arg === 'go') || ((!!cat || !!story) && sub === 'go');
  document.body.classList.toggle('full', full);
  if (page === 'lesson') {
    const l = LESSONS.find((x) => x.id === arg);
    if (!l || !isOpen(l)) { toast('เรียนบทก่อนหน้าให้จบก่อนนะ'); location.replace('#/path'); return; }
    if (run?.id !== l.id) startLesson(l);
    $app.innerHTML = runView();
  } else if (page === 'test' && full) {
    if (run?.kind !== 'test') startTest();
    $app.innerHTML = runView();
  } else if (story && full) {
    if (run?.kind !== 'bible' || run.story !== story) startStory(story);
    $app.innerHTML = runView();
  } else if (cat && sub === 'go') {
    if (run?.kind !== 'cat' || run.cat !== cat) startCat(cat);
    $app.innerHTML = runView();
  } else if (full) {
    if (!Object.keys(S.srs).length) { location.replace('#/review'); return; }
    if (run?.kind !== 'review') startReview();
    $app.innerHTML = runView();
  } else {
    run = null;
    $app.innerHTML = cat ? catPage(cat) : story ? storyPage(story) : ({ path, words: wordsPage, bible: biblePage, review: reviewPage, me, test: testPage }[page] || home)();
  }
  const n = due().length;
  document.getElementById('tabs').innerHTML = [['', I.home, 'วันนี้'], ['path', I.map, 'เส้นทาง'], ['words', I.grid, 'คำศัพท์'], ['bible', I.book, 'ไบเบิล'], ['review', I.review, 'ทบทวน', n], ['me', I.user, 'ฉัน']]
    .map(([p, icon, label, b]) => `<a href="#/${p}" class="${page === p ? 'on' : ''}">${icon}<span>${label}</span>${b ? `<i>${b}</i>` : ''}</a>`).join('');
  // auto-play the sentence once on listen steps
  const s = run && !run.result && step();
  if (s && !run.fb && !run.spoken && (s.t === 'listen' || s.sayFirst)) { run.spoken = true; setTimeout(() => say(s.en || s.say, s.rate), 300); }
  if (s?.t === 'type' && !run.fb) document.getElementById('typed')?.focus();
}

window.addEventListener('hashchange', () => { stopVoice(); render(); scrollTo(0, 0); if (location.hash === '#/path') document.querySelector('.stone.current')?.scrollIntoView({ block: 'center' }); });

const ACT = {
  say: (v, el) => say(v, el.dataset.r ? +el.dataset.r : undefined),
  slow: (v) => say(v, 0.6),
  opt: (v) => { run.chosen = step().o[+v]; render(); },
  tok: (v) => { run.pick.push(+v); render(); },
  untok: (v) => { run.pick.splice(+v, 1); render(); },
  check,
  giveup: () => { run.typed = ''; check(); },
  peek: () => { run.peek = true; say(step().en); render(); },
  next,
  mic,
  selfok: () => passSpeak(),
  skip: () => { run.good++; next(); },
  quit: () => {
    if (!confirm('ออกจากบทเรียนนี้? ความคืบหน้าในบทนี้จะไม่ถูกบันทึก')) return;
    const back = { cat: `#/words/${run.cat?.id}`, review: '#/review', test: '#/test', bible: `#/bible/${run.story?.id}` }[run.kind] || '#/path';
    run = null; location.hash = back;
  },
  home: () => { const back = { cat: `#/words/${run?.cat?.id}`, test: '#/path', bible: `#/bible/${run?.story?.id}` }[run?.kind] || '#/'; run = null; location.hash = back; },
  'story-go': (v) => { stopVoice(); location.hash = `#/bible/${v}/go`; },
  'read-all': () => readAll(STORIES.find((st) => st.id === location.hash.split('/')[2]).lines.map((l) => l[0])),
  'toggle-th': () => { hideTh = !hideTh; document.querySelector('.lines')?.classList.toggle('hide-th', hideTh); document.querySelector('[data-act="toggle-th"]').textContent = hideTh ? 'แสดงคำแปล' : 'ซ่อนคำแปล'; },
  'test-go': () => { run = null; location.hash = '#/test/go'; },
  dunno: () => answerTest(false),
  'cat-go': (v) => { location.hash = `#/words/${v}/go`; },
  locked: () => toast('เรียนบทก่อนหน้าให้จบก่อนนะ'),
  'review-go': () => { location.hash = '#/review/go'; },
  goal: (v) => {
    S.goal = +v;
    const d = S.days[today()];
    if (d && d.xp >= S.goal) d.met = true;
    save(); render();
  },
  theme: (v) => { S.theme = v; save(); applyTheme(); render(); },
  rate: (v) => { S.rate = +v; save(); render(); say('This is my reading speed.'); },
  'audio-save': () => saveAudio(),
  fb: () => openFeedback(),
  'fb-close': () => document.getElementById('feedback').close(),
  'fb-send': (v, el) => sendFeedback(el),
  'audio-del': async () => {
    if (!confirm('ลบเสียงที่ดาวน์โหลดไว้? ดาวน์โหลดใหม่ได้ทุกเมื่อ')) return;
    await caches.delete(AUDIO); S.audioSaved = 0; save(); paintOffline(); toast('ลบเสียงออฟไลน์แล้ว');
  },
  export: () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
    a.download = `daily-english-backup-${today()}.json`;
    a.click();
  },
  import: () => document.getElementById('imp').click(),
  reset: () => {
    if (!confirm('ล้างความคืบหน้าทั้งหมด? สตรีค XP และคลังทบทวนจะหายไปและกู้คืนไม่ได้ (ถ้าไม่ได้ส่งออกไฟล์ไว้)')) return;
    S = { ...DEFAULTS, days: {}, done: {}, srs: {} };
    save(); applyTheme(); render(); toast('ล้างข้อมูลแล้ว');
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el && !el.disabled) ACT[el.dataset.act]?.(el.dataset.v, el);
});
document.addEventListener('input', (e) => {
  if (e.target.id !== 'typed' || !run) return;
  run.typed = e.target.value; // no re-render while typing, just toggle the check button
  const b = document.querySelector('.foot .btn');
  if (b) b.disabled = !run.typed.trim();
});
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (typeof data !== 'object' || !data.days || !data.done || !data.srs) throw new Error('bad file');
    S = { ...DEFAULTS, ...data };
    save(); applyTheme(); render(); toast('นำเข้าข้อมูลเรียบร้อย');
  } catch { toast('ไฟล์นี้ไม่ใช่ไฟล์สำรองของ Daily English'); }
});
document.addEventListener('keydown', (e) => {
  if (!run || e.metaKey || e.ctrlKey || document.getElementById('feedback').open || (e.target.tagName === 'INPUT' && e.key !== 'Enter')) return;
  if (e.key === 'Enter') document.querySelector('.foot .btn:not([disabled]):not(.ghost), .finish .btn')?.click();
  else if (/^[1-9]$/.test(e.key)) document.querySelectorAll('.opts .opt')[+e.key - 1]?.click();
});

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
