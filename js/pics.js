// A picture (emoji) for every course word: free, offline, looks native on every phone.
import { words } from './core.js';
import { CATS } from './vocab.js';

export const PIC = {
  // u1
  I: '🙋', you: '🫵', we: '👫', they: '👥', run: '🏃', sleep: '😴', eat: '😋', work: '💼',
  drink: '🥤', coffee: '☕', water: '💧', rice: '🍚', read: '📖', book: '📚', speak: '🗣️', English: '🔤', watch: '👀', movie: '🎬',
  hot: '🔥', cold: '🧊', big: '🐘', small: '🐜', new: '✨', old: '🏚️', good: '👍', food: '🍲', house: '🏠', friend: '🧑‍🤝‍🧑', have: '🤲',
  study: '📝', 'at home': '🏡', 'at work': '🧑‍💼', 'every day': '🔁', 'in the morning': '🌅', 'at night': '🌙',
  // u2
  he: '👨', she: '👩', it: '📦', teacher: '👩‍🏫', student: '🧑‍🎓', doctor: '🩺', nurse: '💉', developer: '👨‍💻', Thai: '🇹🇭',
  hungry: '🤤', tired: '🥱', happy: '😄', busy: '🐝', right: '✅', today: '📆',
  office: '🏢', table: '🪑', phone: '📱', airport: '✈️', cat: '🐈', in: '📥', on: '🔛', at: '📌',
  name: '📛', my: '👈', your: '👉', his: '👦', her: '👧', our: '👪', from: '🛫', 'Nice to meet you.': '🤝',
  // u3
  here: '👇', expensive: '💎', cheap: '🏷️', late: '🐢', now: '⏱️',
  ready: '🙌', free: '🏖️', tomorrow: '⏭️', yes: '🙆', no: '🙅',
  what: '❓', where: '🗺️', who: '👤', how: '🤔', 'How much is it?': '💰', bathroom: '🚻', fine: '👌',
  'Nice to meet you too.': '😊', Australia: '🇦🇺', 'the UK': '🇬🇧',
  // u4
  'get up': '⏰', live: '🏘️', like: '❤️', 'from home': '🛋️💻', gym: '🏋️', 'every morning': '🌄', 'on weekends': '🎉',
  start: '▶️', finish: '🏁', open: '🔓', close: '🔒', tea: '🍵', 'my boss': '👔', 'my parents': '👴👵', 'the shop': '🏪',
  go: '🚶', do: '🛠️', wash: '🧼', fix: '🔧', try: '💪', play: '🎮', homework: '📓', bug: '🐛', 'by train': '🚆',
  'take a shower': '🚿', 'have breakfast': '🍳', 'have lunch': '🥪', 'go to work': '🚌', 'go home': '🚶🏠', 'go to bed': '🛏️', then: '➡️',
};

// Words with a real photo in img/w/ (Pixabay, free to use, see docs/photo-credits.md).
// Abstract words (I, my, what, then...) keep their emoji: a photo can't show them clearly.
const PHOTOS = new Set([...CATS.flatMap((c) => c.words.map((w) => w[0])), "run", "sleep", "eat", "work", "drink", "coffee", "water", "rice", "read", "book", "speak", "watch", "movie", "hot", "cold", "big", "small", "old", "good", "food", "house", "friend", "study", "at home", "at work", "in the morning", "at night", "he", "she", "teacher", "student", "doctor", "nurse", "developer", "tired", "happy", "busy", "office", "table", "phone", "airport", "cat", "Nice to meet you.", "expensive", "cheap", "late", "free", "bathroom", "Australia", "the UK", "get up", "live", "from home", "gym", "every morning", "on weekends", "start", "finish", "open", "close", "tea", "my boss", "my parents", "the shop", "go", "wash", "fix", "play", "homework", "bug", "by train", "take a shower", "have breakfast", "have lunch", "go to work", "go home", "go to bed"]);
export const slug = (w) => w.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const photo = (en) => (PHOTOS.has(en) ? `img/w/${slug(en)}.jpg` : null);

// category words: emoji fallback (lesson words keep their own)
for (const c of CATS) for (const [en, , e] of c.words) if (e) PIC[en] ??= e;

// Extra words that show up in sentences (picture row only, not vocabulary).
const EXTRA = {
  thailand: '🇹🇭', bangkok: '🏙️', 'chiang mai': '🏔️', car: '🚗', football: '⚽', dinner: '🍝', breakfast: '🍳', lunch: '🥪',
  train: '🚆', bed: '🛏️', shower: '🚿', home: '🏡', shop: '🏪', boss: '👔', parents: '👴👵', sister: '👧', dishes: '🍽️',
  morning: '🌅', night: '🌙', great: '🌟', cats: '🐈',
};

const key = (s) => words(s).join(' ');
const MAP = new Map([...Object.entries(EXTRA), ...Object.entries(PIC)].map(([k, v]) => [key(k), v]));
const KNOWN = new Set([...MAP.keys()].flatMap((k) => k.split(' ')));
const QUIET = new Set(['in', 'on', 'at']); // too common to picture inside a sentence

// drinks → drink, goes → go, studies → study, has → have
const base = (w) => (w === 'has' ? 'have'
  : w.length > 3 && [w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, '')].find((b) => b !== w && KNOWN.has(b))) || w;

// "She drinks tea." → "👩 🥤 🍵" (English word order, longest phrase first)
export function strip(en) {
  const w = words(en).map(base), out = [];
  for (let i = 0; i < w.length;) {
    let n = 4;
    while (n > 1 && !MAP.has(w.slice(i, i + n).join(' '))) n--;
    const p = MAP.get(w.slice(i, i + n).join(' '));
    if (p && !(n === 1 && QUIET.has(w[i]))) out.push(p);
    i += n;
  }
  return out.join(' ');
}
