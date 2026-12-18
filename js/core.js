// Pure logic (no DOM) so `npm test` can check it in Node.

// Local calendar day as 'YYYY-MM-DD'.
export function dayKey(d = new Date()) {
  const z = new Date(d);
  z.setMinutes(z.getMinutes() - z.getTimezoneOffset());
  return z.toISOString().slice(0, 10);
}

export function addDays(key, n) {
  const d = new Date(key + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

export const daysBetween = (a, b) =>
  Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);

// days: { 'YYYY-MM-DD': { xp, met } }. A streak day = daily goal met that day.
// Today not met yet keeps yesterday's streak alive.
export function streak(days, today = dayKey()) {
  let d = days[today]?.met ? today : addDays(today, -1);
  let n = 0;
  while (days[d]?.met) { n++; d = addDays(d, -1); }
  return n;
}

export function bestStreak(days) {
  let best = 0;
  for (const k of Object.keys(days)) {
    if (!days[k].met || days[addDays(k, -1)]?.met) continue; // only start counting at a run's first day
    let n = 0, d = k;
    while (days[d]?.met) { n++; d = addDays(d, 1); }
    best = Math.max(best, n);
  }
  return best;
}

export function addXp(days, xp, goal, today = dayKey()) {
  const day = days[today] || { xp: 0, met: false };
  day.xp += xp;
  const justMet = !day.met && day.xp >= goal;
  if (day.xp >= goal) day.met = true;
  days[today] = day;
  return justMet;
}

// ponytail: Leitner boxes, not SM-2. Upgrade to per-card ease if reviews feel too easy/hard.
export const INTERVALS = [1, 2, 4, 7, 14, 30, 60, 120]; // days until next review, by box

export function grade(card, correct, today = dayKey()) {
  const box = correct ? Math.min((card?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { box, due: addDays(today, INTERVALS[box]) };
}

export const newCard = (today = dayKey()) => ({ box: 0, due: addDays(today, 1) });

export const dueKeys = (srs, today = dayKey()) =>
  Object.keys(srs)
    .filter((k) => srs[k].due <= today)
    .sort((a, b) => srs[a].due.localeCompare(srs[b].due) || srs[a].box - srs[b].box);

// Words for comparing answers and speech: lowercase, no punctuation, contractions expanded.
export function words(s) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[a-z]+/g, (w) => BARE[w] || SPOKEN[w] || w) // phone keyboards often drop the apostrophe
    .replace(/\bcan't\b|\bcannot\b/g, 'can not')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will') // no apostrophe-less form: ill / well / shell are real words
    .replace(/'s\b/g, ' is') // ponytail: treats possessive 's as "is"; fine for our sentences
    .replace(/[^a-z0-9' ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => NUMS[w] || w);
}
// Movie speech: "gonna" typed or heard counts the same as "going to".
const SPOKEN = { gonna: 'going to', wanna: 'want to', gotta: 'got to', dunno: "don't know", lemme: 'let me', gimme: 'give me', kinda: 'kind of', sorta: 'sort of' };
const BARE = Object.fromEntries("don't doesn't didn't isn't aren't wasn't weren't can't won't couldn't shouldn't wouldn't haven't hasn't i'm that's what's i've you've we've they've".split(' ').map((w) => [w.replace("'", ''), w]));
const NUMS = Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve'.split(' ').map((w, i) => [String(i), w]));

export const sameSentence = (a, b) => words(a).join(' ') === words(b).join(' ');

// ponytail: greedy in-order match, close enough to LCS for short sentences.
export function speechScore(target, heard) {
  const t = words(target), h = words(heard);
  let j = 0;
  const hits = t.map((w) => {
    const k = h.indexOf(w, j);
    if (k === -1) return false;
    j = k + 1;
    return true;
  });
  return { score: t.length ? hits.filter(Boolean).length / t.length : 0, hits, words: t };
}

export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
