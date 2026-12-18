// Placement test: one band per level, easiest first. Pass a band (75%+) to move up;
// the first band you don't pass is your level, and its first missed unit is where you start.
// Each question is a normal `choice` step (opts[0] is correct) tagged with the unit it checks (u).
// Listening items: `say` is played (at `rate`), the English is never shown, answers are Thai.
// u: 37 = beyond this course (past C2).

const L = (u, say, rate, opts) => ({ u, t: 'choice', tag: 'ฟังแล้วแปล', q: 'ฟังแล้วเลือกความหมาย', say, sayFirst: true, rate, opts });
const C = (u, q, opts) => ({ u, t: 'choice', q, opts });

export const PASS = 0.75;
export const BEYOND = 37;

export const BANDS = [
  {
    id: 'A0', qs: [
      C(1, 'เลือกประโยคที่เรียงถูก: "ฉันดื่มกาแฟร้อน"', ['I drink hot coffee.', 'I coffee hot drink.', 'I drink coffee hot.', 'Drink I hot coffee.']),
      C(2, 'She ___ a teacher.', ['is', 'am', 'are', 'be']),
      C(2, 'เลือกประโยคที่ถูก: "ฉันหิว"', ['I am hungry.', 'I hungry.', 'I is hungry.', 'I have hungry.']),
      C(3, '___ you busy now?', ['Are', 'Do', 'Is', 'Am']),
      C(4, 'He ___ in a bank.', ['works', 'work', 'is work', 'working']),
      L(3, 'Where are you from?', 0.85, ['คุณมาจากไหน', 'คุณอยู่ที่ไหน', 'คุณชื่ออะไร', 'คุณจะไปไหน']),
    ],
  },
  {
    id: 'A1', qs: [
      C(5, '___ she like spicy food?', ['Does', 'Do', 'Is', 'Are']),
      C(6, 'This is ___ old house.', ['an', 'a', 'many', 'these']),
      C(7, 'Look! It ___ now.', ['is raining', 'rains', 'rain', 'raining']),
      C(8, '___ two banks near my house.', ['There are', 'There is', 'It has', 'They are']),
      L(9, 'Can you help me, please?', 0.9, ['ช่วยฉันหน่อยได้ไหม', 'ให้ฉันช่วยคุณไหม', 'คุณช่วยตัวเองได้ไหม', 'คุณต้องการความช่วยเหลือไหม']),
      C(10, 'It ___ very hot yesterday.', ['was', 'is', 'were', 'has']),
      C(11, 'Last night I ___ a movie.', ['watched', 'watch', 'watching', 'am watch']),
      C(12, '___ you go to work yesterday?', ['Did', 'Do', 'Were', 'Was']),
    ],
  },
  {
    id: 'A2', qs: [
      C(13, 'Look at those dark clouds. It ___ rain.', ['is going to', 'will to', 'goes to', 'is go to']),
      C(14, 'Bangkok is ___ than Chiang Mai.', ['bigger', 'more big', 'biggest', 'big']),
      C(15, '"ฉันแทบไม่เคยไปทำงานสาย" ตรงกับข้อไหน', ['I am rarely late for work.', 'I rarely am late for work.', 'I am always late for work.', 'I late rarely for work.']),
      C(16, 'How ___ money do you have?', ['much', 'many', 'lot', 'any']),
      C(17, '___ you ever ___ to Japan?', ['Have / been', 'Did / go', 'Are / gone', 'Have / go']),
      C(18, 'You look tired. You ___ go to bed early.', ['should', 'must to', 'have', 'should to']),
      C(19, '"Is this your phone?" "No, it\'s not ___."', ['mine', 'my', 'me', 'I']),
      L(20, 'I stayed home because I was sick.', 0.95, ['ฉันอยู่บ้านเพราะไม่สบาย', 'ฉันไม่สบายเพราะอยู่บ้าน', 'ถ้าไม่สบายฉันจะอยู่บ้าน', 'ฉันไม่สบายแต่ก็ออกไปข้างนอก']),
    ],
  },
  {
    id: 'B1', qs: [
      L(21, 'So, how long have you been working here?', 1, ['คุณทำงานที่นี่มานานแค่ไหนแล้ว', 'คุณจะทำงานที่นี่อีกนานไหม', 'คุณเริ่มงานที่นี่วันไหน', 'คุณชอบทำงานที่นี่ไหม']),
      C(22, 'ที่โรงแรม ตอนจะออก: "I\'d like to ___ out, please."', ['check', 'go', 'get', 'sign']),
      L(22, 'Excuse me, could you tell me how to get to the station?', 1, ['ขอโทษครับ ช่วยบอกทางไปสถานีหน่อยได้ไหม', 'ขอโทษครับ สถานีเปิดกี่โมง', 'ขอโทษครับ คุณไปสถานีด้วยอะไร', 'ขอโทษครับ สถานีอยู่ไกลไหม']),
      C(23, 'ในที่ประชุม วิธีไม่เห็นด้วยที่สุภาพที่สุดคือ', ['I see your point, but I think...', 'No, you are wrong.', 'That is a bad idea.', 'I don\'t agree with you at all.']),
      C(23, '___ you send me the report by Friday?', ['Could', 'Should', 'Must', 'Are']),
      C(24, 'When I got home, my wife ___ dinner.', ['was cooking', 'cooking', 'cooks', 'was cook']),
    ],
  },
  {
    id: 'B2', qs: [
      L(25, "I'm gonna grab a coffee. You want anything?", 1.1, ['ฉันจะไปซื้อกาแฟ เอาอะไรไหม', 'ฉันอยากได้กาแฟ คุณมีไหม', 'ฉันดื่มกาแฟไปแล้ว คุณล่ะ', 'คุณอยากไปกินกาแฟด้วยกันไหม']),
      C(28, 'ในหนัง ตัวละครพูดว่า "I\'m so done with this job." หมายถึง', ['ฉันเบื่องานนี้เต็มทีแล้ว', 'ฉันทำงานนี้เสร็จแล้ว', 'ฉันชอบงานนี้มาก', 'ฉันเพิ่งได้งานนี้']),
      L(27, "I would've called you if I'd known you were in town.", 1.05, ['ถ้ารู้ว่าคุณอยู่ในเมือง ฉันคงโทรหาไปแล้ว', 'ฉันโทรหาคุณแล้วแต่คุณไม่อยู่', 'ฉันจะโทรหาถ้าคุณมาที่เมือง', 'คุณควรโทรบอกฉันว่ามาที่เมือง']),
      C(26, 'We ran ___ milk, so I went to the store.', ['out of', 'away from', 'into', 'over']),
      C(28, '"Break a leg!" (พูดก่อนเพื่อนขึ้นแสดง) หมายถึง', ['ขอให้โชคดีนะ', 'ระวังขาหักนะ', 'รีบไปเร็ว ๆ', 'หยุดเดี๋ยวนี้']),
      L(28, "Don't worry about it. It's not a big deal.", 1.1, ['ไม่ต้องห่วง ไม่ใช่เรื่องใหญ่', 'อย่ากังวล มันใหญ่มาก', 'ไม่ต้องห่วง เดี๋ยวฉันจัดการให้', 'อย่าคิดมาก มันยากนะ']),
    ],
  },
  {
    id: 'C1', qs: [
      L(29, 'I was wondering if you could take a look at this.', 1.1, ['ช่วยดูอันนี้ให้หน่อยได้ไหม', 'ฉันสงสัยว่าคุณดูอันนี้แล้วหรือยัง', 'ฉันอยากรู้ว่าคุณคิดอะไรอยู่', 'คุณเคยเห็นอันนี้มาก่อนไหม']),
      C(29, 'เพื่อนชวนไปงาน แล้วคุณตอบว่า "I\'d love to, but I\'ve got a lot on this week." หมายถึง', ['ไปไม่ได้ (ปฏิเสธอย่างสุภาพ)', 'ไปแน่นอน', 'ยังไม่แน่ใจ ขอดูก่อน', 'อยากไปแต่ไม่มีใครไปด้วย']),
      C(30, '___ did I expect to see him there.', ['Never', 'Ever', 'Not', 'No']),
      C(30, 'เลือกประโยคที่เน้นว่า "สิ่งที่ฉันต้องการคือเวลา"', ['What I need is time.', 'What I need it is time.', 'What do I need is time.', 'That I need is time.']),
      C(31, '___ it was raining, we went out.', ['Even though', 'Despite', 'Unless', 'Whereas']),
      L(31, "If I'd taken that job, I'd be living in London now.", 1.1, ['ถ้าตอนนั้นรับงานนั้น ป่านนี้คงอยู่ลอนดอนแล้ว', 'ฉันรับงานนั้นแล้ว ตอนนี้เลยอยู่ลอนดอน', 'ถ้าได้งานนั้น ฉันจะย้ายไปลอนดอน', 'ฉันเคยอยู่ลอนดอนตอนทำงานนั้น']),
      L(32, "It's based on a true story, but the ending's totally made up.", 1.1, ['สร้างจากเรื่องจริง แต่ตอนจบแต่งขึ้นเองทั้งหมด', 'เป็นเรื่องแต่ง แต่ตอนจบเกิดขึ้นจริง', 'สร้างจากเรื่องจริงทั้งเรื่อง รวมถึงตอนจบด้วย', 'เรื่องจริงจบไม่สวย เลยตัดตอนจบออก']),
    ],
  },
  {
    id: 'C2', qs: [
      L(33, "I'm absolutely knackered. Fancy a cuppa?", 1.1, ['เหนื่อยสุด ๆ เลย ดื่มชาสักถ้วยไหม', 'หิวมากเลย ไปกินข้าวกันไหม', 'เบื่อมากเลย ออกไปเที่ยวกันไหม', 'ง่วงมาก ขอกาแฟสักแก้วได้ไหม']),
      C(33, 'ในหนังอังกฤษ ตัวละครพูดว่า "I\'ll put the kettle on." หมายถึง', ['เดี๋ยวต้มน้ำชงชาให้นะ', 'เดี๋ยวใส่หมวกก่อนนะ', 'เดี๋ยวเปิดทีวีให้นะ', 'เดี๋ยวเก็บกาน้ำเข้าตู้นะ']),
      C(34, 'เพื่อนทำเค้กไหม้ทั้งถาด แล้วพูดหน้าตายว่า "Well, that went well." หมายถึง', ['ประชดว่าพังไม่เป็นท่า', 'ดีใจที่ทำสำเร็จ', 'ชมว่าเค้กอร่อยมาก', 'บอกว่าพรุ่งนี้จะทำใหม่']),
      L(34, "Relax, I'm just pulling your leg.", 1.1, ['ใจเย็น ๆ ฉันแค่แกล้งแซวเล่นน่ะ', 'ใจเย็น ๆ เดี๋ยวฉันช่วยนวดขาให้', 'พักก่อน ขาฉันเจ็บ', 'ไม่ต้องห่วง ฉันแค่ยืดเส้นอยู่']),
      C(35, '___ I known, I would have told you.', ['Had', 'Have', 'If', 'Did']),
      L(35, 'Should you need anything, just let me know.', 1.1, ['ถ้าต้องการอะไร บอกได้เลยนะ', 'คุณควรบอกฉันว่าต้องการอะไร', 'คุณต้องการอะไรอีกไหม', 'ฉันควรรู้ว่าคุณต้องการอะไร']),
      C(36, 'ทุกคนในห้องรู้ว่ามีปัญหาใหญ่ แต่ไม่มีใครกล้าพูดถึง สำนวนนี้คือ', ['the elephant in the room', 'a piece of cake', 'a blessing in disguise', 'the last straw']),
      L(36, "It's the thing you use to open a bottle.", 1.1, ['มันคือของที่เอาไว้เปิดขวด', 'มันคือขวดที่เปิดไม่ออก', 'ฉันใช้อันนี้ปิดขวด', 'มันคือขวดที่ใช้แล้ว']),
    ],
  },
];

// What each level means, with the movie goal as the yardstick.
export const LEVEL_INFO = {
  A0: { name: 'Foundation', can: 'เริ่มจากโครงสร้างประโยค จะเห็นว่าอังกฤษเรียงคำต่างจากไทยตรงไหน', movie: 'ดูหนังซับไทย แล้วจับคำง่าย ๆ ได้ เช่น Hello, Thank you, Let\'s go' },
  A1: { name: 'Beginner', can: 'คุยเรื่องใกล้ตัวได้ ถาม-ตอบสั้น ๆ เล่าเรื่องเมื่อวานได้', movie: 'ฟังประโยคสั้น ๆ ที่พูดช้าในหนังออก' },
  A2: { name: 'Elementary', can: 'เล่าเรื่อง วางแผน เปรียบเทียบ และให้เหตุผลได้', movie: 'ดูการ์ตูนหรือซีรีส์ง่าย ๆ ด้วยซับอังกฤษ' },
  B1: { name: 'Conversation', can: 'คุยงานและเดินทางได้จริง แสดงความเห็นได้', movie: 'ดูหนังซับอังกฤษแล้วตามเรื่องได้' },
  B2: { name: 'Fluent-ish', can: 'ฟังพูดเร็ว ภาษาพูด สำนวน และประโยคซับซ้อนได้', movie: 'ดูหนังไม่มีซับ เข้าใจเกือบทั้งหมด' },
  C1: { name: 'Advanced', can: 'เข้าใจความหมายแฝง น้ำเสียง การเน้น และโต้แย้งเรื่องซับซ้อนได้', movie: 'ดูหนังไม่มีซับ จับมุก ประชด และความหมายแฝงได้' },
  C2: { name: 'Mastery', can: 'เข้าใจอังกฤษแบบอังกฤษและอเมริกัน มุกแซว ภาษาทางการ และอธิบายได้แม้นึกคำไม่ออก', movie: 'ดูหนังอังกฤษ หนังศาล หรือซีรีส์ตลกไม่มีซับ แล้วตามมุกทัน' },
};

// answers: [{ band, u, ok }] in the order taken. Returns the level to study and the unit to start at.
export function place(answers) {
  const last = Math.max(0, ...answers.map((a) => a.band));
  const score = BANDS.map((b, i) => {
    const mine = answers.filter((a) => a.band === i);
    return { id: b.id, ok: mine.filter((a) => a.ok).length, n: mine.length };
  }).filter((s) => s.n);
  const s = score[score.length - 1];
  if (s.ok / s.n >= PASS) return { level: BANDS[last].id, start: BEYOND, score };
  const missed = answers.filter((a) => a.band === last && !a.ok).map((a) => a.u);
  return { level: BANDS[last].id, start: Math.min(...missed), score };
}
