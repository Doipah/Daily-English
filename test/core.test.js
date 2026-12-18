import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, streak, bestStreak, addXp, grade, newCard, dueKeys, sameSentence, speechScore } from '../js/core.js';
import { UNITS, LESSONS } from '../js/course.js';
import { PIC, strip, photo } from '../js/pics.js';
import { existsSync } from 'node:fs';

test('streak counts goal-met days; an unfinished today keeps yesterday alive', () => {
  const days = { '2027-01-01': { xp: 20, met: true }, '2027-01-02': { xp: 25, met: true }, '2027-01-03': { xp: 5, met: false } };
  assert.equal(streak(days, '2027-01-03'), 2);
  assert.equal(streak(days, '2027-01-04'), 0); // missed the 3rd
  assert.equal(bestStreak({ ...days, '2027-01-10': { xp: 20, met: true } }), 2);
});

test('addXp flags the moment the daily goal is reached', () => {
  const days = {};
  assert.equal(addXp(days, 15, 20, '2027-01-05'), false);
  assert.equal(addXp(days, 10, 20, '2027-01-05'), true);
  assert.equal(addXp(days, 10, 20, '2027-01-05'), false);
  assert.deepEqual(days['2027-01-05'], { xp: 35, met: true });
});

test('Leitner review: right moves up a box, wrong resets, due order', () => {
  const t = '2027-02-01';
  assert.deepEqual(newCard(t), { box: 0, due: '2027-02-02' });
  assert.deepEqual(grade({ box: 0 }, true, t), { box: 1, due: '2027-02-03' });
  assert.deepEqual(grade({ box: 3 }, true, t), { box: 4, due: '2027-02-15' });
  assert.deepEqual(grade({ box: 5 }, false, t), { box: 0, due: '2027-02-02' });
  const srs = { a: { box: 2, due: '2027-02-01' }, b: { box: 0, due: '2027-01-30' }, c: { box: 0, due: '2027-02-05' } };
  assert.deepEqual(dueKeys(srs, t), ['b', 'a']);
  assert.equal(addDays('2027-12-31', 1), '2028-01-01');
});

test('answers and speech compare by words, contractions expanded', () => {
  assert.ok(sameSentence("I'm hungry.", 'i am hungry'));
  assert.ok(!sameSentence('They have a house big', 'They have a big house'));
  assert.ok(sameSentence('I go to work at 8', 'I go to work at eight.'));
  assert.ok(sameSentence('i’m not hungry', 'I am not hungry'));
  assert.ok(!sameSentence('She drink tea', 'She drinks tea'));
  assert.equal(speechScore("He isn't here.", 'he is not here').score, 1);
  const s = speechScore('I study English every day.', 'I study English today');
  assert.deepEqual(s.hits, [true, true, true, false, false]);
});

test('course content is well-formed', () => {
  assert.equal(UNITS.length, 36);
  const ids = new Set();
  for (const l of LESSONS) {
    assert.ok(!ids.has(l.id), `duplicate ${l.id}`); ids.add(l.id);
    assert.ok(l.words.length, `${l.id} has no words`);
    for (const s of l.steps) {
      if (s.opts) assert.equal(new Set(s.opts).size, s.opts.length, `${l.id}: duplicate options`);
      if (s.t === 'teach') assert.ok(s.th && s.ex.length, `${l.id}: teach needs Thai + examples`);
      if (s.t === 'build') assert.ok(s.th && !/[.?!]$/.test(s.en), `${l.id}: build "${s.en}"`);
      if (s.t === 'type' || s.t === 'speak') assert.ok(s.th && s.en, `${l.id}: ${s.t} needs th + en`);
    }
  }
});

test('every word has its own picture; sentences become picture rows', () => {
  const ws = [...new Set(LESSONS.flatMap((l) => l.words.map((w) => w[0])))];
  for (const w of ws) assert.ok(PIC[w], `no picture for "${w}"`);
  assert.equal(new Set(ws.map((w) => PIC[w])).size, ws.length, 'two words share a picture');
  assert.equal(strip('She drinks tea.'), '👩 🥤 🍵');
  assert.equal(strip('I go home at six.'), '🙋 🚶🏠');
  assert.equal(strip('is this'), ''); // "is" must not turn into "I"
  assert.ok(strip('I used to live in Bangkok.').includes(PIC['used to']), '"used" must not become "us"');
  // just = เพิ่ง gets 🆕; just = แค่ gets no picture
  for (const s of ["I've just eaten.", 'I just ate.', "He's just left.", 'She had just finished.']) assert.ok(strip(s).includes(PIC.just), s);
  for (const s of ["I'm just tired.", "Relax, I'm just pulling your leg.", 'If you need anything, just call me.', "It's just a game.", 'We should have just gone to the gate.']) assert.ok(!strip(s).includes(PIC.just), s);
  const photos = ws.map(photo).filter(Boolean);
  assert.ok(photos.length > 70, 'most words have a real photo');
  for (const f of photos) assert.ok(existsSync(new URL('../' + f, import.meta.url)), `missing ${f}`);
});

test('colored examples line up with their sentences', () => {
  for (const l of LESSONS) for (const s of l.steps) if (s.t === 'teach') for (const [en, th, er, tr] of s.ex) {
    if (er) {
      const r = er.split(' ');
      assert.equal(r.length, en.split(' ').length, `${l.id} "${en}": one role per word`);
      assert.ok(r.every((x) => /^[SVOANPTBMXQ-]$/.test(x)), `${l.id} "${en}": bad role`);
    }
    if (tr) assert.equal(tr.split('|').map((c) => c.slice(0, c.lastIndexOf(':'))).join(''), th, `${l.id} "${th}": chunks must spell the Thai`);
  }
});

test('vocabulary categories: unique words, Thai meaning, a photo for each', async () => {
  const { CATS } = await import('../js/vocab.js');
  const all = CATS.flatMap((c) => c.words.map((w) => w[0]));
  assert.equal(new Set(all).size, all.length, 'a word is in two categories');
  assert.equal(new Set(CATS.map((c) => c.id)).size, CATS.length);
  for (const c of CATS) {
    assert.ok(c.words.length >= 8, `${c.id}: practice needs 8 words`);
    for (const [en, th] of c.words) {
      assert.ok(th, `${en}: no Thai`);
      assert.ok(photo(en) && existsSync(new URL('../' + photo(en), import.meta.url)), `${en}: no photo`);
    }
  }
});

test('placement test: questions are well-formed and point at real units', async () => {
  const { BANDS, BEYOND } = await import('../js/placement.js');
  const { UNITS } = await import('../js/course.js');
  const levels = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  assert.deepEqual(BANDS.map((b) => b.id), levels);
  for (const b of BANDS) for (const q of b.qs) {
    assert.equal(q.opts.length, 4, q.q);
    assert.equal(new Set(q.opts).size, 4, `duplicate option: ${q.q}`);
    if (q.u === BEYOND) assert.equal(b.id, 'C2');
    else assert.equal(UNITS[q.u - 1].level, b.id, `${q.q}: unit ${q.u} is not ${b.id}`);
  }
});

test('placement: first band not passed sets the level, its first miss sets the start', async () => {
  const { place, BEYOND } = await import('../js/placement.js');
  const ok = (band, us) => us.map((u) => ({ band, u, ok: true }));
  const no = (band, us) => us.map((u) => ({ band, u, ok: false }));
  // total beginner: misses unit 2 and 4 in A0
  assert.deepEqual(place([...ok(0, [1, 3, 3]), ...no(0, [4, 2, 2])]).start, 2);
  // passes A0 (one slip is fine), fails A1 (5/8) at units 7, 9 and 11
  const r = place([...ok(0, [1, 2, 2, 3, 3]), ...no(0, [4]), ...ok(1, [5, 6, 8, 10, 12]), ...no(1, [11, 7, 9])]);
  assert.equal(r.level, 'A1'); assert.equal(r.start, 7);
  assert.deepEqual(r.score.map((s) => s.id), ['A0', 'A1']);
  // passes everything
  const all = place([0, 1, 2, 3, 4, 5, 6].flatMap((b) => ok(b, [1, 2, 3, 4])));
  assert.equal(all.level, 'C2'); assert.equal(all.start, BEYOND);
});

test('bible stories: complete enough to read and to practice', async () => {
  const { STORIES } = await import('../js/bible.js');
  assert.equal(new Set(STORIES.map((s) => s.id)).size, STORIES.length, 'duplicate story id');
  for (const s of STORIES) {
    assert.ok(['OT', 'NT'].includes(s.part) && s.title && s.th && s.ref && s.emoji, s.id);
    assert.ok(s.lines.length >= 8 && s.lines.every(([en, th]) => en && th), `${s.id}: lines`);
    const text = s.lines.map((l) => l[0].toLowerCase()).join(' ');
    for (const [en] of s.words) assert.ok(text.includes(en.toLowerCase().split(' ')[0].slice(0, 4)), `${s.id}: "${en}" not in the story`);
    const buildable = s.lines.filter(([en]) => en.split(' ').length <= 8 && !/["“‘]/.test(en));
    assert.ok(buildable.length >= 2, `${s.id}: needs 2 short lines without quotes for the build exercises`);
    assert.ok(s.verse.en && s.verse.ref && s.verse.th, `${s.id}: verse`);
    for (const q of s.qs) assert.equal(new Set(q.opts).size, 4, `${s.id}: ${q.q}`);
  }
});

test('answers match with or without the apostrophe; can\'t = cannot, won\'t = will not', () => {
  assert.ok(sameSentence('I dont like it', "I don't like it."));
  assert.ok(sameSentence('she doesnt work', "She doesn't work."));
  assert.ok(sameSentence('I cannot swim', "I can't swim."));
  assert.ok(sameSentence('I cant swim', "I can't swim."));
  assert.ok(sameSentence('I will not go', "I won't go."));
  assert.ok(sameSentence('im tired', "I'm tired."));
  assert.ok(sameSentence("I'm going to call him", "I'm gonna call him."));
  assert.ok(sameSentence('I dunno', "I don't know."));
  assert.ok(!sameSentence('I want go', 'I wanna go'));
  assert.ok(sameSentence('I have been to Japan', "I've been to Japan."));
  assert.ok(sameSentence('ive been to Japan', "I've been to Japan."));
  assert.ok(sameSentence('I will call you', "I'll call you."));
  assert.ok(!sameSentence('I well call you', "I'll call you."));
  assert.ok(!sameSentence('I like it', "I don't like it."));
});

test('every English text the app speaks has a recorded clip (else: npm run voice)', async () => {
  const { texts } = await import('../scripts/voice.mjs');
  const { clip } = await import('../js/audio.js');
  const missing = [...texts].filter((t) => !existsSync(new URL('../' + clip(t), import.meta.url)));
  assert.deepEqual(missing.slice(0, 5), [], `${missing.length} texts have no clip`);
});
