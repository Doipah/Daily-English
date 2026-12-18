# Daily English

**A little English, every day · ภาษาอังกฤษวันละนิด ทุกวัน**

EN: Daily English helps you build real-world English skills in just a few minutes a day. Short lessons on vocabulary, listening and speaking keep you learning consistently.
TH: Daily English ช่วยฝึกภาษาอังกฤษที่ใช้ได้จริงในชีวิตประจำวัน แค่วันละไม่กี่นาที ด้วยบทเรียนสั้น ๆ ทั้งคำศัพท์ การฟัง และการพูด ช่วยให้เรียนได้ต่อเนื่องทุกวัน

![screens](docs/screenshots/overview.png)

## Run

```bash
npm start        # http://localhost:5173
npm test         # logic + content checks (Node 20+)
```

No build step and no dependencies. Plain HTML/CSS/JS modules, served by any static server (`npm start` uses `python3 -m http.server`).

## What's inside

- **Daily goal + streak.** Pick 10/20/30/50 XP a day. The streak counts days you hit the goal.
- **Short lessons.** A teacher's note in Thai, then exercises: multiple choice, build the sentence, listen and pick, speak. Wrong answers come back at the end of the lesson.
- **Recall, not just recognition.** *Type it yourself* (Thai → type the English, no word tiles) and *speak from Thai* (English hidden until you answer). In review, sentences you know well are typed from memory instead of built from tiles.
- **See it, don't just read it.** 77 words have a real photo (`img/w/`, from Pixabay, see [photo credits](docs/photo-credits.md)); abstract words like *I, my, what* keep an emoji. Each lesson opens with picture word cards, then *tap the picture* / *name the picture* quizzes. Sentence prompts show a picture row in English word order. The teacher's examples are color-coded by sentence part (subject, verb, object…), English and Thai side by side, so word-order differences jump out.
- **Spaced repetition review.** Words and sentences from finished lessons go into a review deck (Leitner boxes: 1 → 2 → 4 → 7 → 14 → 30 → 60 → 120 days).
- **Speaking & listening.** Browser-native only: `speechSynthesis` reads the English aloud, `SpeechRecognition` checks your speaking (Chrome / Safari). No paid services.
- **A real male voice.** Every word and sentence in the app is pre-recorded with an ElevenLabs voice ("Brian", American English) into `audio/`, named by a hash of the text (`js/audio.js`). The speed setting and "listen slowly" change the playback rate. Anything without a clip, or offline before a clip was ever played, falls back to the browser's voice. The API key is only used at build time, never shipped: after adding content, run `ELEVENLABS_API_KEY=... npm run voice` (it records only missing clips; `--dry` to count characters first).
- **Placement test (วัดระดับ).** Adaptive, A0 → C2: one set of questions per level, easiest first; pass a set (75%+) to go up, stop at the first one you don't. Includes listen-and-translate items, with movie-speed speech from B2 up, and an "I don't know" button so nobody has to guess. The result gives your level, the unit to start at (earlier units are marked as passed but stay open), and where you stand on a "watch movies in English" ladder.
- **Day / night mode.** Follows the phone by default; switch on the Me page. Night mode is deep navy with off-white text (no pure black/white) and slightly dimmed photos.
- **Vocabulary by category (คำศัพท์ tab).** 139 everyday things in 9 groups: around the house, kitchen, personal care, clothes, shoes & accessories, vehicles, devices, tools, office. Each word has a photo and Thai meaning; tap to hear it. *Practice this group* runs 8 words (least-known first) and adds them to the review deck.
- **English from the Bible (ไบเบิล tab).** 40 well-known stories (20 Old Testament, 20 New Testament) retold as graded readers (A0–A2). Each story has 8–12 short lines with Thai under each one, *play the whole story* with the current line highlighted, a hide-Thai switch for self-testing, key words, one key verse quoted exactly from the World English Bible (public domain), and a teacher's tip. *Practice this story* builds exercises from the story itself: word cards, build a sentence, listen and pick, listen and translate, 3 comprehension questions, then say a line. English retellings and all Thai text are original.
- **18-month path (A0 → C2, Jan 2027 – Jun 2028).** 36 units, 2 a month, 144 lessons. B1 ends with telling your own short story; B2 is movie English (fast speech like gonna / dunno, phrasal verbs, should have / would have, idioms and slang); C1 is nuance (what people really mean, emphasis, arguing and persuading) and ends with describing a film you love; C2 is mastery (British vs American English, banter and dry humour, formal and courtroom language, explaining a word you can't remember) and ends with summing up what a film is really about.
- **Feedback.** The ⚑ flag in every lesson and a button on the ฉัน page send a short note, with the lesson and step it came from, to Firestore. `firestore.rules` lets anyone add a note and nobody read, change or delete one through the API; read them in the Firebase console (Firestore → feedback).
- **Local only.** Progress lives in `localStorage` on this device; nothing leaves it except feedback you choose to send. Use *ฉัน → ส่งออกไฟล์* to back up.
- **PWA.** Installable, works offline after the first visit.

## Use it on your phone

Live: **https://daily-english-th.web.app** (Firebase Hosting). Open it on the phone and choose *Add to Home Screen*.

```bash
npm run deploy   # firebase deploy --only hosting (project: daily-english-th)
```

Microphone checks and "Add to Home Screen" need HTTPS (or `localhost`), which Firebase Hosting provides.

## Add lessons

All content is in [`js/course.js`](js/course.js). Give a unit a `lessons` array, using the step types listed at the top of the file. `npm test` checks the shape.

```
index.html, css/app.css      UI shell + styles
js/app.js                    screens, lesson/review runner, speech
js/core.js                   pure logic: streak, XP, spaced repetition, answer matching
js/course.js                 curriculum + lesson content
sw.js, manifest.webmanifest  PWA
```
