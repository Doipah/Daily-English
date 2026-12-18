// Record the male voice for every English text the app speaks (ElevenLabs), skipping clips that exist.
// Run from the repo root: ELEVENLABS_API_KEY=... npm run voice   (add --dry to only count)
// Clips land in audio/, named by clip() in js/audio.js. Anything without a clip uses the browser voice.
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { LESSONS } from '../js/course.js';
import { CATS } from '../js/vocab.js';
import { STORIES } from '../js/bible.js';
import { BANDS } from '../js/placement.js';
import { clip } from '../js/audio.js';

const VOICE = 'nPczCjzI2devNBz1zQrb'; // "Brian": American male, clear narration
export const texts = new Set(['This is my reading speed.']);
const add = (s) => s && texts.add(s.trim());
for (const l of LESSONS) { l.words.forEach((w) => add(w[0])); for (const s of l.steps) { add(s.en); add(s.say); (s.ex || []).forEach((x) => add(x[0])); } }
CATS.forEach((c) => c.words.forEach((w) => add(w[0])));
for (const st of STORIES) { st.words.forEach((w) => add(w[0])); st.lines.forEach((l) => add(l[0])); add(st.verse.en); }
BANDS.forEach((b) => b.qs.forEach((q) => add(q.say)));

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();

async function main() {
const todo = [...texts].filter((t) => !existsSync(clip(t)));
console.log(`${texts.size} texts, ${todo.length} without a clip (${todo.reduce((a, t) => a + t.length, 0)} characters)`);
if (process.argv.includes('--dry') || !todo.length) return;
const key = process.env.ELEVENLABS_API_KEY;
if (!key) { console.log('Set ELEVENLABS_API_KEY'); process.exit(1); }
mkdirSync('audio', { recursive: true });

let ok = 0, fail = 0;
async function one(text) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_64`, {
      method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.55, similarity_boost: 0.75, speed: 0.9 } }),
    });
    if (r.ok) { writeFileSync(clip(text), Buffer.from(await r.arrayBuffer())); ok++; return; }
    if (r.status === 429 || r.status >= 500) { await new Promise((s) => setTimeout(s, 2000 * (i + 1))); continue; }
    console.log(`FAIL ${r.status} "${text.slice(0, 40)}": ${(await r.text()).slice(0, 200)}`); fail++; return;
  }
  console.log(`GAVE UP "${text.slice(0, 40)}"`); fail++;
}
const q = [...todo];
await Promise.all([1, 2, 3].map(async () => { while (q.length) await one(q.shift()); })); // ponytail: 3 at a time fits the plan's concurrency limit
console.log(`done: ${ok} recorded, ${fail} failed`);
}
