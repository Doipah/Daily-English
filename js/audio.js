import { LESSONS } from './course.js';
import { CATS } from './vocab.js';
import { STORIES } from './bible.js';
import { BANDS } from './placement.js';

// Recorded voice clips (ElevenLabs, generated once; see scripts/) are named by a hash of the
// exact text, so the app can find the clip for any sentence without a manifest.
export function clip(text) {
  let a = 0x811c9dc5, b = 0x9747b28c;
  for (const ch of text.trim()) {
    const c = ch.codePointAt(0);
    a = Math.imul(a ^ c, 16777619);
    b = Math.imul(b ^ c, 2246822519);
  }
  return `audio/${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}.mp3`;
}

// Every English text the app speaks: what scripts/voice.mjs records and what "save for offline" downloads.
export function texts() {
  const out = new Set(['This is my reading speed.']);
  const add = (s) => s && out.add(s.trim());
  for (const l of LESSONS) { l.words.forEach((w) => add(w[0])); for (const s of l.steps) { add(s.en); add(s.say); (s.ex || []).forEach((x) => add(x[0])); } }
  CATS.forEach((c) => c.words.forEach((w) => add(w[0])));
  for (const st of STORIES) { st.words.forEach((w) => add(w[0])); st.lines.forEach((l) => add(l[0])); add(st.verse.en); }
  BANDS.forEach((b) => b.qs.forEach((q) => add(q.say)));
  return out;
}
