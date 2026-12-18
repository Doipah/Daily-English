// Course content. 12-month path, CEFR-style A0 → B1, 2 units a month through 2027.
// Units without `lessons` are on the roadmap but not written yet.
//
// Step types:
//   teach  { title, formula?, th, ex: [[en, th, roles?, thChunks?]] }  teacher's explanation card
//          roles: a letter per English word; thChunks: 'ฉัน:S|ดื่ม:V|กาแฟ:O' (colors, see ROLE in app.js)
//   choice { q, opts: [correct, ...wrong], why, say? }    multiple choice (opts shuffled at runtime)
//   build  { th, en, extra: [...], why? }                 tap words to build the English sentence
//   listen { en, opts: [correct, ...wrong], why? }        hear it, pick what you heard
//   speak  { en, th, hide? }                              say it out loud; hide: English hidden, speak from the Thai
//   type   { th, en, alt?: [...], why? }                 recall: type the English from memory (no tiles)

export const TARGET = '2027-12-31';

export const LEVELS = [
  { id: 'A0', name: 'Foundation', th: 'ปูพื้นฐานโครงสร้างประโยค', months: 'ม.ค. – ก.พ. 2027' },
  { id: 'A1', name: 'Beginner', th: 'สื่อสารเรื่องใกล้ตัว', months: 'มี.ค. – มิ.ย. 2027' },
  { id: 'A2', name: 'Elementary', th: 'เล่าเรื่อง วางแผน เปรียบเทียบ', months: 'ก.ค. – ต.ค. 2027' },
  { id: 'B1', name: 'Conversation', th: 'คุยได้จริง ที่ทำงานและเดินทาง', months: 'พ.ย. – ธ.ค. 2027' },
];

export const UNITS = [
  // ───────────────────────────── A0 ─────────────────────────────
  {
    id: 'u1', level: 'A0', month: 'ม.ค. 2027',
    title: 'Sentence building blocks', th: 'โครงสร้างประโยค: ประธาน + กริยา + กรรม',
    goal: 'เรียงคำเป็นประโยคภาษาอังกฤษที่ถูกต้องได้ และรู้ว่าตรงไหนที่อังกฤษเรียงต่างจากไทย',
    lessons: [
      {
        id: 'u1-1', title: 'Subject + Verb', th: 'ประธาน + กริยา',
        words: [['I', 'ฉัน / ผม'], ['you', 'คุณ'], ['we', 'พวกเรา'], ['they', 'พวกเขา'], ['run', 'วิ่ง'], ['sleep', 'นอน'], ['eat', 'กิน'], ['work', 'ทำงาน']],
        steps: [
          {
            t: 'teach', title: 'ทุกประโยคต้องมี 2 ส่วน', formula: 'S + V',
            th: 'ประโยคภาษาอังกฤษทุกประโยคต้องมีอย่างน้อย 2 ส่วน คือ ประธาน (Subject = ใครหรืออะไร) และ กริยา (Verb = ทำอะไร)\n\nข่าวดีคือ ภาษาไทยก็เรียงแบบเดียวกัน "ฉัน + วิ่ง" ก็คือ "I + run" ประธานมาก่อน กริยาตามหลังเสมอ',
            ex: [['I run.', 'ฉันวิ่ง', 'S V', 'ฉัน:S|วิ่ง:V'], ['You sleep.', 'คุณนอน', 'S V', 'คุณ:S|นอน:V'], ['We eat.', 'พวกเรากิน', 'S V', 'พวกเรา:S|กิน:V'], ['They work.', 'พวกเขาทำงาน', 'S V', 'พวกเขา:S|ทำงาน:V']],
          },
          {
            t: 'teach', title: 'ประธาน 4 ตัวแรกของเรา',
            th: 'I = ฉัน / ผม (เขียนตัวใหญ่เสมอ แม้อยู่กลางประโยค)\nyou = คุณ\nwe = พวกเรา (รวมตัวเราด้วย)\nthey = พวกเขา (ไม่รวมตัวเรา)\n\nบทนี้ใช้ 4 คำนี้ก่อน ส่วน he / she / it มีกฎพิเศษ ครูจะสอนในหน่วยถัด ๆ ไป',
            ex: [['I work.', 'ฉันทำงาน'], ['They run.', 'พวกเขาวิ่ง']],
          },
          { t: 'choice', q: '"พวกเรา" ในภาษาอังกฤษคือคำไหน?', opts: ['we', 'they', 'you', 'I'], why: 'we = พวกเรา (รวมผู้พูดด้วย) ส่วน they = พวกเขา (คนอื่น ไม่รวมเรา)' },
          { t: 'choice', q: 'ข้อไหนเป็นประโยคที่ถูกต้อง?', opts: ['I sleep.', 'Sleep I.', 'i sleep.'], why: 'ประธาน (I) ต้องมาก่อนกริยา (sleep) และ I ต้องเขียนตัวพิมพ์ใหญ่เสมอ', say: 'I sleep.' },
          { t: 'build', th: 'พวกเขาทำงาน', en: 'They work', extra: ['We', 'sleep'] },
          { t: 'listen', en: 'We eat.', opts: ['We eat.', 'We sleep.', 'They eat.'] },
          { t: 'build', th: 'คุณวิ่ง', en: 'You run', extra: ['I', 'eat'] },
          { t: 'choice', q: '"They sleep." แปลว่าอะไร?', opts: ['พวกเขานอน', 'พวกเรานอน', 'พวกเขากิน'], why: 'They = พวกเขา, sleep = นอน', say: 'They sleep.' },
          { t: 'type', th: 'พวกเราทำงาน', en: 'We work', why: 'we (พวกเรา) + work (ทำงาน)' },
          { t: 'speak', en: 'I work.', th: 'ฉันทำงาน' },
        ],
      },
      {
        id: 'u1-2', title: 'Subject + Verb + Object', th: 'ประธาน + กริยา + กรรม',
        words: [['drink', 'ดื่ม'], ['coffee', 'กาแฟ'], ['water', 'น้ำ'], ['rice', 'ข้าว'], ['read', 'อ่าน'], ['book', 'หนังสือ'], ['speak', 'พูด'], ['English', 'ภาษาอังกฤษ'], ['watch', 'ดู'], ['movie', 'ภาพยนตร์ / หนัง']],
        steps: [
          {
            t: 'teach', title: 'เพิ่ม "กรรม" ไว้หลังกริยา', formula: 'S + V + O',
            th: 'กริยาหลายตัวต้องมี "สิ่งที่ถูกกระทำ" เราเรียกว่า กรรม (Object) และวางไว้หลังกริยาทันที\n\nเรียงเหมือนภาษาไทยเป๊ะ: ฉัน (S) + กิน (V) + ข้าว (O) = I + eat + rice',
            ex: [['I drink coffee.', 'ฉันดื่มกาแฟ', 'S V O', 'ฉัน:S|ดื่ม:V|กาแฟ:O'], ['You read books.', 'คุณอ่านหนังสือ', 'S V O', 'คุณ:S|อ่าน:V|หนังสือ:O'], ['We speak English.', 'พวกเราพูดภาษาอังกฤษ', 'S V O', 'พวกเรา:S|พูด:V|ภาษาอังกฤษ:O'], ['They watch movies.', 'พวกเขาดูหนัง', 'S V O', 'พวกเขา:S|ดู:V|หนัง:O']],
          },
          {
            t: 'teach', title: 'สองเรื่องเล็ก ๆ ที่ต่างจากไทย',
            th: '1) ชื่อภาษาและสัญชาติขึ้นต้นด้วยตัวใหญ่เสมอ: English, Thai, Japanese\n\n2) ถ้าของมีหลายชิ้น ภาษาอังกฤษเติม -s ท้ายคำนาม (book → books) ทั้งที่ภาษาไทยไม่ต้องบอก ตอนนี้ให้จำเป็นวลีไปก่อน แล้วเราจะลงลึกในหน่วยคำนาม',
            ex: [['I read books.', 'ฉันอ่านหนังสือ (หลายเล่ม)'], ['We speak Thai.', 'พวกเราพูดภาษาไทย']],
          },
          { t: 'choice', q: 'เติมคำ: I drink ___.', opts: ['water', 'sleep', 'they'], why: 'หลัง drink (ดื่ม) ต้องเป็นสิ่งที่ดื่มได้ = กรรม ส่วน sleep เป็นกริยา และ they เป็นประธาน วางตรงนี้ไม่ได้', say: 'I drink water.' },
          { t: 'build', th: 'ฉันดื่มน้ำ', en: 'I drink water', extra: ['eat', 'We'] },
          { t: 'choice', q: 'ข้อไหนเรียงถูก?', opts: ['They watch movies.', 'They movies watch.', 'Watch they movies.'], why: 'ลำดับคือ ประธาน → กริยา → กรรม: They (S) watch (V) movies (O)', say: 'They watch movies.' },
          { t: 'build', th: 'พวกเราพูดภาษาอังกฤษ', en: 'We speak English', extra: ['Thai', 'they'] },
          { t: 'listen', en: 'You read books.', opts: ['You read books.', 'You need books.', 'We read books.'] },
          { t: 'build', th: 'พวกเขากินข้าว', en: 'They eat rice', extra: ['drink', 'I'] },
          { t: 'type', th: 'ฉันอ่านหนังสือ', en: 'I read books', alt: ['I read a book', 'I read the book'], why: 'S + V + O: I + read + books' },
          { t: 'speak', en: 'I speak English.', th: 'ฉันพูดภาษาอังกฤษ' },
        ],
      },
      {
        id: 'u1-3', title: 'Adjective + Noun', th: 'คำคุณศัพท์อยู่หน้าคำนาม',
        words: [['hot', 'ร้อน'], ['cold', 'เย็น'], ['big', 'ใหญ่'], ['small', 'เล็ก'], ['new', 'ใหม่'], ['old', 'เก่า'], ['good', 'ดี'], ['food', 'อาหาร'], ['house', 'บ้าน'], ['friend', 'เพื่อน'], ['have', 'มี']],
        steps: [
          {
            t: 'teach', title: 'จุดที่อังกฤษ "กลับด้าน" กับไทย', formula: 'Adjective + Noun',
            th: 'คำคุณศัพท์ (Adjective) คือคำที่บอกลักษณะ เช่น ร้อน ใหญ่ ใหม่\n\nภาษาไทยวางไว้หลังคำนาม: บ้าน + ใหญ่\nภาษาอังกฤษวางไว้หน้าคำนาม: big + house\n\nนี่คือจุดที่คนไทยพลาดบ่อยมาก ให้นึกถึงคำว่า "hot coffee" ไว้เป็นตัวอย่างประจำใจ',
            ex: [['hot coffee', 'กาแฟร้อน', 'A N', 'กาแฟ:N|ร้อน:A'], ['a big house', 'บ้านหลังใหญ่', '- A N', 'บ้าน:N|หลัง:-|ใหญ่:A'], ['good food', 'อาหารดี ๆ', 'A N', 'อาหาร:N|ดี ๆ:A'], ['new friends', 'เพื่อนใหม่', 'A N', 'เพื่อน:N|ใหม่:A']],
          },
          {
            t: 'teach', title: 'ใส่ลงในประโยคได้ทั้งก้อน', formula: 'S + V + (Adj + N)',
            th: 'คำคุณศัพท์กับคำนามรวมกันเป็น "ก้อนกรรม" ก้อนเดียว แล้ววางหลังกริยาตามสูตรเดิม\n\nI drink + hot coffee = ฉันดื่มกาแฟร้อน\nhave = มี เป็นกริยาที่ใช้บ่อยมาก',
            ex: [['I drink hot coffee.', 'ฉันดื่มกาแฟร้อน', 'S V A N', 'ฉัน:S|ดื่ม:V|กาแฟ:N|ร้อน:A'], ['They have a big house.', 'พวกเขามีบ้านหลังใหญ่', 'S V - A N', 'พวกเขา:S|มี:V|บ้าน:N|หลัง:-|ใหญ่:A'], ['We eat good food.', 'พวกเรากินอาหารดี ๆ', 'S V A N', 'พวกเรา:S|กิน:V|อาหาร:N|ดี ๆ:A']],
          },
          { t: 'choice', q: '"กาแฟเย็น" ภาษาอังกฤษคือ?', opts: ['cold coffee', 'coffee cold', 'cold the coffee'], why: 'คุณศัพท์ (cold) มาก่อนคำนาม (coffee) เสมอ', say: 'cold coffee' },
          { t: 'build', th: 'ฉันมีเพื่อนใหม่', en: 'I have new friends', extra: ['old', 'drink'] },
          { t: 'choice', q: 'ข้อไหนถูก?', opts: ['They have a big house.', 'They have a house big.', 'They big have a house.'], why: 'big ต้องอยู่หน้า house: a big house = บ้านหลังใหญ่', say: 'They have a big house.' },
          { t: 'build', th: 'พวกเราดื่มกาแฟร้อน', en: 'We drink hot coffee', extra: ['cold', 'they'] },
          { t: 'listen', en: 'We eat good food.', opts: ['We eat good food.', 'We eat food good.', 'We need good food.'] },
          { t: 'choice', q: '"new" ตรงข้ามกับคำไหน?', opts: ['old', 'big', 'hot'], why: 'new = ใหม่ ↔ old = เก่า (big ↔ small, hot ↔ cold)' },
          { t: 'type', th: 'พวกเขามีบ้านหลังใหญ่', en: 'They have a big house', why: 'big อยู่หน้า house: a big house' },
          { t: 'speak', en: 'I drink cold water.', th: 'ฉันดื่มน้ำเย็น' },
        ],
      },
      {
        id: 'u1-4', title: 'Place + Time at the end', th: 'สถานที่และเวลาอยู่ท้ายประโยค',
        words: [['study', 'เรียน'], ['at home', 'ที่บ้าน'], ['at work', 'ที่ทำงาน'], ['every day', 'ทุกวัน'], ['in the morning', 'ตอนเช้า'], ['at night', 'ตอนกลางคืน']],
        steps: [
          {
            t: 'teach', title: '"ที่ไหน" แล้วค่อย "เมื่อไร"', formula: 'S + V + O + Place + Time',
            th: 'ภาษาอังกฤษชอบวางข้อมูลเสริมไว้ท้ายประโยค และมีลำดับที่คนเจ้าของภาษาใช้กันคือ สถานที่ ก่อน เวลา\n\nI study English (S+V+O) + at home (ที่ไหน) + every day (เมื่อไร)',
            ex: [['I work at home.', 'ฉันทำงานที่บ้าน', 'S V P P', 'ฉัน:S|ทำงาน:V|ที่บ้าน:P'], ['We eat rice every day.', 'พวกเรากินข้าวทุกวัน', 'S V O T T', 'พวกเรา:S|กิน:V|ข้าว:O|ทุกวัน:T'], ['They read books at night.', 'พวกเขาอ่านหนังสือตอนกลางคืน', 'S V O T T', 'พวกเขา:S|อ่าน:V|หนังสือ:O|ตอนกลางคืน:T'], ['I study English at home every day.', 'ฉันเรียนภาษาอังกฤษที่บ้านทุกวัน', 'S V O P P T T', 'ฉัน:S|เรียน:V|ภาษาอังกฤษ:O|ที่บ้าน:P|ทุกวัน:T']],
          },
          {
            t: 'teach', title: 'วลีบอกที่และเวลาที่ใช้บ่อย',
            th: 'ให้จำเป็นวลีทั้งก้อน เพราะคำบุพบท (at / in) มักแปลตรงตัวไม่ได้\n\nat home = ที่บ้าน\nat work = ที่ทำงาน\nevery day = ทุกวัน\nin the morning = ตอนเช้า (ใช้ in)\nat night = ตอนกลางคืน (ใช้ at)',
            ex: [['in the morning', 'ตอนเช้า'], ['at night', 'ตอนกลางคืน'], ['every day', 'ทุกวัน']],
          },
          { t: 'choice', q: 'ข้อไหนเรียงถูก?', opts: ['I study English every day.', 'I every day study English.', 'Every day English I study.'], why: 'เวลา (every day) ไว้ท้ายประโยค หลัง S+V+O เสมอ (ไว้ต้นประโยคก็ได้ แต่ต้องเป็น "Every day, I study English.")', say: 'I study English every day.' },
          { t: 'build', th: 'ฉันทำงานที่บ้าน', en: 'I work at home', extra: ['in', 'we'] },
          { t: 'choice', q: 'เติมคำ: They read books ___ night.', opts: ['at', 'in', 'on'], why: 'at night = ตอนกลางคืน เป็นวลีตายตัว (แต่ตอนเช้าใช้ in the morning)', say: 'They read books at night.' },
          { t: 'build', th: 'พวกเราเรียนภาษาอังกฤษทุกวัน', en: 'We study English every day', extra: ['night', 'they'] },
          { t: 'listen', en: 'I drink coffee in the morning.', opts: ['I drink coffee in the morning.', 'I drink coffee at night.', 'We drink coffee in the morning.'] },
          { t: 'build', th: 'ฉันดื่มกาแฟตอนเช้า', en: 'I drink coffee in the morning', extra: ['at', 'night'] },
          { t: 'type', th: 'ฉันทำงานที่บ้านทุกวัน', en: 'I work at home every day', alt: ['Every day I work at home'], why: 'สถานที่ (at home) ก่อน เวลา (every day)' },
          { t: 'speak', en: 'I study English every day.', th: 'ฉันเรียนภาษาอังกฤษทุกวัน' },
        ],
      },
    ],
  },
  {
    id: 'u2', level: 'A0', month: 'ม.ค. 2027',
    title: 'Verb to be', th: 'Verb to be: am / is / are',
    goal: 'บอกว่าตัวเองเป็นใคร รู้สึกอย่างไร อยู่ที่ไหน และแนะนำตัวสั้น ๆ ได้',
    lessons: [
      {
        id: 'u2-1', title: 'am / is / are', th: 'be เปลี่ยนรูปตามประธาน',
        words: [['he', 'เขา (ผู้ชาย)'], ['she', 'เธอ / เขา (ผู้หญิง)'], ['it', 'มัน (สิ่งของ สัตว์)'], ['teacher', 'ครู'], ['student', 'นักเรียน'], ['doctor', 'หมอ'], ['nurse', 'พยาบาล'], ['developer', 'นักพัฒนา'], ['Thai', 'คนไทย / ภาษาไทย']],
        steps: [
          {
            t: 'teach', title: 'be = เป็น / อยู่ / คือ', formula: 'S + am / is / are',
            th: 'be เป็นกริยาที่สำคัญที่สุดในภาษาอังกฤษ แปลได้ว่า เป็น / อยู่ / คือ\n\nแต่ be เปลี่ยนรูปตามประธาน:\nI → am\nyou / we / they → are\nhe / she / it → is',
            ex: [['I am a teacher.', 'ฉันเป็นครู', 'S B - N', 'ฉัน:S|เป็น:B|ครู:N'], ['You are my friend.', 'คุณเป็นเพื่อนของฉัน', 'S B M N', 'คุณ:S|เป็น:B|เพื่อน:N|ของฉัน:M'], ['We are Thai.', 'พวกเราเป็นคนไทย', 'S B A', 'พวกเรา:S|เป็น:B|คนไทย:A'], ['They are students.', 'พวกเขาเป็นนักเรียน', 'S B N', 'พวกเขา:S|เป็น:B|นักเรียน:N']],
          },
          {
            t: 'teach', title: 'he / she / it ใช้ is',
            th: 'he = เขา (ผู้ชาย)\nshe = เธอ หรือ เขา (ผู้หญิง)\nit = มัน (สิ่งของ สัตว์ หรือสถานการณ์)\n\nและบอกอาชีพของคน 1 คน ต้องมี a (หรือ an) หน้าอาชีพเสมอ: He is a doctor. ห้ามพูดว่า He is doctor.',
            ex: [['He is a doctor.', 'เขาเป็นหมอ'], ['She is a nurse.', 'เธอเป็นพยาบาล'], ['It is a cat.', 'มันเป็นแมว']],
          },
          { t: 'choice', q: 'I ___ a student.', opts: ['am', 'is', 'are'], why: 'I ใช้คู่กับ am เท่านั้น', say: 'I am a student.' },
          { t: 'choice', q: 'They ___ my friends.', opts: ['are', 'is', 'am'], why: 'they (หลายคน) ใช้ are', say: 'They are my friends.' },
          { t: 'choice', q: 'She ___ a nurse.', opts: ['is', 'are', 'am'], why: 'she / he / it ใช้ is', say: 'She is a nurse.' },
          { t: 'build', th: 'เขา (ผู้ชาย) เป็นหมอ', en: 'He is a doctor', extra: ['are', 'she'] },
          { t: 'listen', en: 'We are Thai.', opts: ['We are Thai.', 'We are tired.', 'They are Thai.'] },
          { t: 'choice', q: 'เติมคำ: He is ___ doctor.', opts: ['a', 'the', '(ไม่ต้องใส่)'], why: 'บอกอาชีพของคน 1 คน ต้องมี a เสมอ: He is a doctor.', say: 'He is a doctor.' },
          { t: 'build', th: 'พวกเขาเป็นนักเรียน', en: 'They are students', extra: ['is', 'teacher'] },
          { t: 'type', th: 'ฉันเป็นนักพัฒนา', en: 'I am a developer', why: 'I + am และอาชีพ 1 คนต้องมี a: a developer' },
          { t: 'speak', en: 'I am a developer.', th: 'ฉันเป็นนักพัฒนา' },
        ],
      },
      {
        id: 'u2-2', title: 'be + adjective', th: 'กับดัก "I hungry"',
        words: [['hungry', 'หิว'], ['tired', 'เหนื่อย'], ['happy', 'มีความสุข'], ['busy', 'ยุ่ง'], ['right', 'ถูกต้อง'], ['today', 'วันนี้']],
        steps: [
          {
            t: 'teach', title: 'ห้ามลืม be หน้าคำคุณศัพท์', formula: 'S + be + Adjective',
            th: 'ภาษาไทยพูดว่า "ฉันหิว" ได้เลย แต่ภาษาอังกฤษต้องมี be คั่นทุกครั้ง\n\n✗ I hungry.\n✓ I am hungry.\n\nนี่คือข้อผิดพลาดอันดับหนึ่งของคนไทย ครูอยากให้ท่องไว้: "ความรู้สึกและลักษณะ ต้องมี be"',
            ex: [['I am hungry.', 'ฉันหิว', 'S B A', 'ฉัน:S|หิว:A'], ['You are right.', 'คุณพูดถูก', 'S B A', 'คุณ:S|พูดถูก:A'], ['We are busy.', 'พวกเรายุ่ง', 'S B A', 'พวกเรา:S|ยุ่ง:A'], ['It is hot today.', 'วันนี้อากาศร้อน', 'S B A T', 'วันนี้:T|อากาศ:S|ร้อน:A']],
          },
          {
            t: 'teach', title: 'เวลาพูดจริง คนมักย่อ',
            th: "I am → I'm\nyou are → you're\nhe is → he's\nshe is → she's\nit is → it's\nwe are → we're\nthey are → they're\n\nฟังแล้วอาจได้ยินแค่เสียงสั้น ๆ ต่อท้าย ฝึกฟังให้ชินตั้งแต่วันนี้",
            ex: [["I'm tired.", 'ฉันเหนื่อย'], ["She's happy.", 'เธอมีความสุข'], ["We're busy today.", 'วันนี้พวกเรายุ่ง']],
          },
          { t: 'choice', q: 'ข้อไหนถูก?', opts: ['I am tired.', 'I tired.', 'I is tired.'], why: 'ต้องมี be (am) คั่นระหว่าง I กับ tired', say: 'I am tired.' },
          { t: 'choice', q: '"She\'s happy." ย่อมาจากอะไร?', opts: ['She is happy.', 'She are happy.', 'She happy.'], why: "she's = she is", say: "She's happy." },
          { t: 'build', th: 'วันนี้อากาศร้อน', en: 'It is hot today', extra: ['cold', 'are'], why: 'เรื่องอากาศใช้ It เป็นประธาน: It is hot. (ภาษาไทยไม่มีประธานตรงนี้ แต่อังกฤษต้องมี)' },
          { t: 'listen', en: "I'm hungry.", opts: ["I'm hungry.", "I'm angry.", "I'm happy."], why: 'hungry (หิว) กับ angry (โกรธ) เสียงคล้ายกันมาก ฟังเสียง h ตอนต้น' },
          { t: 'build', th: 'พวกเรายุ่ง', en: 'We are busy', extra: ['is', 'happy'] },
          { t: 'choice', q: 'เติมคำ: The coffee ___ cold.', opts: ['is', 'are', 'am'], why: 'the coffee = สิ่งเดียว แทนได้ด้วย it จึงใช้ is', say: 'The coffee is cold.' },
          { t: 'type', th: 'ฉันเหนื่อย', en: 'I am tired', why: 'ความรู้สึกต้องมี be เสมอ: I am tired (ไม่ใช่ I tired)' },
          { t: 'speak', en: "We're busy today.", th: 'วันนี้พวกเรายุ่ง' },
        ],
      },
      {
        id: 'u2-3', title: 'be + place', th: 'be แปลว่า "อยู่"',
        words: [['office', 'ออฟฟิศ'], ['table', 'โต๊ะ'], ['phone', 'โทรศัพท์'], ['airport', 'สนามบิน'], ['cat', 'แมว'], ['in', 'ใน'], ['on', 'บน'], ['at', 'ที่']],
        steps: [
          {
            t: 'teach', title: 'บอกว่าอยู่ที่ไหน', formula: 'S + be + Place',
            th: 'be ยังแปลว่า "อยู่" ได้ด้วย ใช้บอกตำแหน่ง\n\nฉัน + อยู่ + ที่บ้าน = I + am + at home\n\nสังเกตว่าภาษาอังกฤษไม่มีคำว่า "อยู่" แยกออกมา be ทำหน้าที่นั้นแทน',
            ex: [['I am at work.', 'ฉันอยู่ที่ทำงาน', 'S B P P', 'ฉัน:S|อยู่:B|ที่ทำงาน:P'], ['She is in Bangkok.', 'เธออยู่ที่กรุงเทพฯ', 'S B P P', 'เธอ:S|อยู่:B|ที่กรุงเทพฯ:P'], ['They are in the office.', 'พวกเขาอยู่ในออฟฟิศ', 'S B P P P', 'พวกเขา:S|อยู่:B|ในออฟฟิศ:P'], ['The book is on the table.', 'หนังสืออยู่บนโต๊ะ', 'S S B P P P', 'หนังสือ:S|อยู่:B|บนโต๊ะ:P']],
          },
          {
            t: 'teach', title: 'in / on / at แบบเข้าใจง่าย',
            th: 'in = อยู่ข้างใน หรือในเมือง / ประเทศ (in the box, in Bangkok)\non = อยู่บนพื้นผิว (on the table)\nat = อยู่ ณ จุดใดจุดหนึ่ง (at home, at work, at the airport)\n\nเคล็ดลับ: นึกภาพ in = กล่อง, on = โต๊ะ, at = หมุดบนแผนที่',
            ex: [['in Bangkok', 'ในกรุงเทพฯ'], ['on the table', 'บนโต๊ะ'], ['at the airport', 'ที่สนามบิน']],
          },
          { t: 'choice', q: 'The phone is ___ the table.', opts: ['on', 'in', 'at'], why: 'วางบนพื้นผิวโต๊ะ ใช้ on', say: 'The phone is on the table.' },
          { t: 'choice', q: 'We are ___ Bangkok.', opts: ['in', 'on', 'at'], why: 'เมืองและประเทศใช้ in', say: 'We are in Bangkok.' },
          { t: 'build', th: 'ฉันอยู่ที่ทำงาน', en: 'I am at work', extra: ['in', 'is'] },
          { t: 'listen', en: 'They are at the airport.', opts: ['They are at the airport.', 'They are at the office.', 'There is an airport.'] },
          { t: 'build', th: 'แมวอยู่บนโต๊ะ', en: 'The cat is on the table', extra: ['in', 'are'] },
          { t: 'choice', q: '"เธออยู่ในออฟฟิศ" คือข้อไหน?', opts: ['She is in the office.', 'She in the office.', 'She are in the office.'], why: 'ต้องมี is (be ของ she) ทำหน้าที่ "อยู่"', say: 'She is in the office.' },
          { t: 'type', th: 'ฉันอยู่ที่ทำงาน', en: 'I am at work', why: 'be แปลว่า "อยู่": I am + at work' },
          { t: 'speak', en: "I'm at home.", th: 'ฉันอยู่ที่บ้าน' },
        ],
      },
      {
        id: 'u2-4', title: 'Introduce yourself', th: 'my / your + แนะนำตัว',
        words: [['name', 'ชื่อ'], ['my', 'ของฉัน'], ['your', 'ของคุณ'], ['his', 'ของเขา (ผู้ชาย)'], ['her', 'ของเธอ'], ['our', 'ของพวกเรา'], ['from', 'มาจาก'], ['Nice to meet you.', 'ยินดีที่ได้รู้จัก']],
        steps: [
          {
            t: 'teach', title: 'คำบอกความเป็นเจ้าของ', formula: 'my / your / his / her / our / their + Noun',
            th: 'ภาษาไทยพูดว่า "ชื่อ + ของฉัน" แต่ภาษาอังกฤษกลับด้าน วางเจ้าของไว้หน้า: my + name\n\nmy = ของฉัน, your = ของคุณ, his = ของเขา (ชาย), her = ของเธอ, our = ของพวกเรา, their = ของพวกเขา',
            ex: [['My name is Nok.', 'ฉันชื่อนก', 'M N B -', 'ฉัน:M|ชื่อ:N|นก:-'], ['Your English is good.', 'ภาษาอังกฤษของคุณดี', 'M N B A', 'ภาษาอังกฤษ:N|ของคุณ:M|ดี:A'], ['His car is new.', 'รถของเขาใหม่', 'M N B A', 'รถ:N|ของเขา:M|ใหม่:A'], ['Our team is great.', 'ทีมของเราเยี่ยมมาก', 'M N B A', 'ทีม:N|ของเรา:M|เยี่ยมมาก:A']],
          },
          {
            t: 'teach', title: 'ชุดแนะนำตัว 4 ประโยค',
            th: 'ใช้แค่สิ่งที่เรียนมาทั้งหมด ก็แนะนำตัวได้แล้ว ลองกดฟังแล้วพูดตามทีละประโยค\n\nเมื่อมีคนพูดว่า "Nice to meet you." ให้ตอบว่า "Nice to meet you too."',
            ex: [["Hi, I'm Nok.", 'สวัสดี ฉันชื่อนก'], ["I'm from Thailand.", 'ฉันมาจากประเทศไทย'], ["I'm a developer.", 'ฉันเป็นนักพัฒนา'], ['Nice to meet you.', 'ยินดีที่ได้รู้จัก']],
          },
          { t: 'choice', q: '"ชื่อของเธอ" ภาษาอังกฤษคือ?', opts: ['her name', 'she name', 'name her'], why: 'her = ของเธอ และวางไว้หน้าคำนาม (she ใช้เป็นประธานเท่านั้น)', say: 'her name' },
          { t: 'build', th: 'ฉันมาจากประเทศไทย', en: 'I am from Thailand', extra: ['in', 'is'] },
          { t: 'choice', q: 'มีคนพูดว่า "Nice to meet you." ควรตอบว่าอะไร?', opts: ['Nice to meet you too.', "I'm fine.", 'Yes, I am.'], why: 'ตอบรับด้วยประโยคเดิม + too (เช่นกัน)', say: 'Nice to meet you too.' },
          { t: 'listen', en: 'My name is Ploy.', opts: ['My name is Ploy.', 'Her name is Ploy.', 'His name is Ploy.'] },
          { t: 'build', th: 'ทีมของเราเยี่ยมมาก', en: 'Our team is great', extra: ['We', 'are'] },
          { t: 'choice', q: 'His car ___ new.', opts: ['is', 'are', 'am'], why: 'his car = รถ 1 คัน (it) จึงใช้ is', say: 'His car is new.' },
          { t: 'type', th: 'ชื่อของเธอคือพลอย', en: 'Her name is Ploy', why: 'her (ของเธอ) วางหน้า name' },
          { t: 'speak', en: "Hi, I'm from Thailand. Nice to meet you.", th: 'สวัสดี ฉันมาจากประเทศไทย ยินดีที่ได้รู้จัก' },
        ],
      },
    ],
  },
  {
    id: 'u3', level: 'A0', month: 'ก.พ. 2027',
    title: 'Negatives & questions', th: 'ปฏิเสธและคำถามด้วย be',
    goal: 'ถาม-ตอบเรื่องพื้นฐาน (ชื่อ มาจากไหน ว่างไหม ราคาเท่าไร) และคุยครั้งแรกกับคนใหม่ได้',
    lessons: [
      {
        id: 'u3-1', title: 'not', th: 'ปฏิเสธ: am not / isn\'t / aren\'t',
        words: [['here', 'ที่นี่'], ['expensive', 'แพง'], ['cheap', 'ถูก (ราคา)'], ['late', 'สาย'], ['now', 'ตอนนี้']],
        steps: [
          {
            t: 'teach', title: 'เติม not หลัง be', formula: 'S + be + not',
            th: 'ทำประโยคปฏิเสธกับ be ง่ายมาก แค่เติม not ไว้หลัง am / is / are\n\nI am busy. → I am not busy. (ฉันไม่ยุ่ง)\n\nไม่ต้องเพิ่มคำอื่น ไม่ต้องสลับตำแหน่ง',
            ex: [['I am not tired.', 'ฉันไม่เหนื่อย', 'S B X A', 'ฉัน:S|ไม่:X|เหนื่อย:A'], ['He is not here.', 'เขาไม่อยู่ที่นี่', 'S B X P', 'เขา:S|ไม่:X|อยู่:B|ที่นี่:P'], ['They are not students.', 'พวกเขาไม่ได้เป็นนักเรียน', 'S B X N', 'พวกเขา:S|ไม่ได้:X|เป็น:B|นักเรียน:N'], ['It is not expensive.', 'มันไม่แพง', 'S B X A', 'มัน:S|ไม่:X|แพง:A']],
          },
          {
            t: 'teach', title: 'รูปย่อที่ได้ยินบ่อย',
            th: "is not → isn't\nare not → aren't\nI am not → I'm not (ไม่มีคำว่า amn't)\n\nในบทสนทนาจริง รูปย่อเป็นธรรมชาติกว่ามาก",
            ex: [["He isn't here.", 'เขาไม่อยู่ที่นี่'], ["We aren't late.", 'พวกเราไม่สาย'], ["I'm not busy now.", 'ตอนนี้ฉันไม่ยุ่ง']],
          },
          { t: 'choice', q: 'She ___ at home.', opts: ["isn't", "aren't", 'not'], why: "she ใช้ is → ปฏิเสธเป็น is not / isn't (จะใช้ not เฉย ๆ ไม่ได้ ต้องมี be)", say: "She isn't at home." },
          { t: 'choice', q: 'I ___ hungry.', opts: ['am not', 'not', "isn't"], why: "I ใช้ am → I am not (หรือ I'm not)", say: 'I am not hungry.' },
          { t: 'build', th: 'มันไม่แพง', en: 'It is not expensive', extra: ['cheap', 'are'] },
          { t: 'choice', q: 'ข้อไหนถูก?', opts: ["We aren't late.", 'We not late.', "We isn't late."], why: "we ใช้ are → are not / aren't", say: "We aren't late." },
          { t: 'listen', en: "He isn't here.", opts: ["He isn't here.", 'He is here.', "She isn't here."] },
          { t: 'build', th: 'พวกเขาไม่อยู่ที่ทำงาน', en: 'They are not at work', extra: ['is', 'home'] },
          { t: 'type', th: 'ฉันไม่หิว', en: 'I am not hungry', why: 'เติม not หลัง be: I am not hungry' },
          { t: 'speak', en: "I'm not busy now.", th: 'ตอนนี้ฉันไม่ยุ่ง' },
        ],
      },
      {
        id: 'u3-2', title: 'Yes / No questions', th: 'คำถาม: สลับ be ไปไว้หน้า',
        words: [['ready', 'พร้อม'], ['free', 'ว่าง'], ['tomorrow', 'พรุ่งนี้'], ['yes', 'ใช่'], ['no', 'ไม่ใช่']],
        steps: [
          {
            t: 'teach', title: 'สลับตำแหน่ง แทนการเติม "ไหม"', formula: 'Be + S + ... ?',
            th: 'ภาษาไทยเติม "ไหม" ท้ายประโยค แต่ภาษาอังกฤษ "สลับ" be ขึ้นไปไว้หน้าประธาน\n\nYou are busy. (คุณยุ่ง)\n→ Are you busy? (คุณยุ่งไหม)\n\nเวลาพูด ให้ขึ้นเสียงสูงตอนท้ายคำถาม',
            ex: [['Are you busy?', 'คุณยุ่งไหม', 'B S A', 'คุณ:S|ยุ่ง:A|ไหม:Q'], ['Is she a doctor?', 'เธอเป็นหมอไหม', 'B S - N', 'เธอ:S|เป็น:B|หมอ:N|ไหม:Q'], ['Is it expensive?', 'มันแพงไหม', 'B S A', 'มัน:S|แพง:A|ไหม:Q'], ['Are they at home?', 'พวกเขาอยู่บ้านไหม', 'B S P P', 'พวกเขา:S|อยู่:B|บ้าน:P|ไหม:Q']],
          },
          {
            t: 'teach', title: 'ตอบสั้นด้วย be ตัวเดิม',
            th: "ตอบใช่: Yes, + ประธาน + be\nตอบไม่: No, + ประธาน + be + not\n\nข้อควรระวัง: คำตอบ Yes ห้ามย่อ\n✗ Yes, I'm.\n✓ Yes, I am.",
            ex: [['Yes, I am.', 'ใช่'], ["No, I'm not.", 'ไม่ใช่'], ['Yes, she is.', 'ใช่ (เธอเป็น)'], ["No, it isn't.", 'ไม่ (มันไม่ใช่)']],
          },
          { t: 'choice', q: '___ you ready?', opts: ['Are', 'Is', 'Am'], why: 'ประธานคือ you จึงใช้ Are ขึ้นต้น', say: 'Are you ready?' },
          { t: 'build', th: 'เธอเป็นหมอไหม', en: 'Is she a doctor', extra: ['Are', 'he'] },
          { t: 'choice', q: '"Are you tired?" ตอบว่าใช่ ข้อไหนถูก?', opts: ['Yes, I am.', "Yes, I'm.", 'Yes, I is.'], why: "คำตอบ Yes ห้ามย่อ ต้องเป็น Yes, I am.", say: 'Yes, I am.' },
          { t: 'choice', q: '"Is it cold?" ตอบว่าไม่ ข้อไหนถูก?', opts: ["No, it isn't.", "No, it aren't.", 'No, it not.'], why: "it ใช้ is → No, it isn't.", say: "No, it isn't." },
          { t: 'listen', en: 'Are they at home?', opts: ['Are they at home?', 'They are at home.', 'Are you at home?'] },
          { t: 'build', th: 'คุณพร้อมไหม', en: 'Are you ready', extra: ['Is', 'free'] },
          { t: 'type', th: 'คุณว่างไหม', en: 'Are you free', why: 'คำถามสลับ be ไปไว้หน้า: Are you free?' },
          { t: 'speak', en: 'Are you free tomorrow?', th: 'พรุ่งนี้คุณว่างไหม' },
        ],
      },
      {
        id: 'u3-3', title: 'Wh- questions', th: 'คำถาม What / Where / Who / How',
        words: [['what', 'อะไร'], ['where', 'ที่ไหน'], ['who', 'ใคร'], ['how', 'อย่างไร'], ['How much is it?', 'ราคาเท่าไร'], ['bathroom', 'ห้องน้ำ'], ['fine', 'สบายดี']],
        steps: [
          {
            t: 'teach', title: 'คำถามวางไว้หน้าสุด', formula: 'Wh- + be + S ?',
            th: 'ภาษาไทยวางคำถามไว้ท้าย (คุณชื่ออะไร) แต่ภาษาอังกฤษวางไว้หน้าสุด แล้วตามด้วย be + ประธาน\n\nWhat (อะไร) + is + your name? = คุณชื่ออะไร',
            ex: [['What is your name?', 'คุณชื่ออะไร', 'Q B M N', 'คุณ:M|ชื่อ:N|อะไร:Q'], ['Where are you from?', 'คุณมาจากไหน', 'Q B S -', 'คุณ:S|มาจาก:-|ไหน:Q'], ['Who is he?', 'เขาคือใคร', 'Q B S', 'เขา:S|คือ:B|ใคร:Q'], ['How are you?', 'คุณสบายดีไหม', 'Q B S', 'คุณ:S|สบายดีไหม:Q']],
          },
          {
            t: 'teach', title: 'คำถาม 5 คำที่ใช้ทุกวัน',
            th: "what = อะไร\nwhere = ที่ไหน\nwho = ใคร\nhow = อย่างไร / เป็นอย่างไร\nhow much = เท่าไร (ราคา)\n\nเวลาพูด What is มักย่อเป็น What's",
            ex: [["What's this?", 'นี่คืออะไร'], ['How much is it?', 'ราคาเท่าไร'], ['Where is the bathroom?', 'ห้องน้ำอยู่ที่ไหน']],
          },
          { t: 'choice', q: '___ is your name?', opts: ['What', 'Where', 'Who'], why: 'ถามชื่อใช้ What (อะไร)', say: 'What is your name?' },
          { t: 'choice', q: '___ are you from?', opts: ['Where', 'What', 'How'], why: 'มาจาก "ที่ไหน" ใช้ Where', say: 'Where are you from?' },
          { t: 'build', th: 'เขาคือใคร', en: 'Who is he', extra: ['are', 'What'] },
          { t: 'choice', q: '"How are you?" ควรตอบว่า?', opts: ["I'm fine, thank you.", "I'm from Thailand.", "I'm a teacher."], why: 'How are you? ถามว่าสบายดีไหม จึงตอบเรื่องความรู้สึก', say: "I'm fine, thank you." },
          { t: 'listen', en: 'How much is it?', opts: ['How much is it?', 'How are you?', 'Who is it?'] },
          { t: 'build', th: 'ห้องน้ำอยู่ที่ไหน', en: 'Where is the bathroom', extra: ['are', 'What'] },
          { t: 'type', th: 'คุณชื่ออะไร', en: 'What is your name', why: 'Wh- + be + ประธาน: What is your name?' },
          { t: 'speak', en: 'Where are you from?', th: 'คุณมาจากไหน' },
        ],
      },
      {
        id: 'u3-4', title: 'First conversation', th: 'บทสนทนาแรก: เจอคนใหม่',
        words: [['Nice to meet you too.', 'ยินดีที่ได้รู้จักเช่นกัน'], ['Australia', 'ออสเตรเลีย'], ['the UK', 'สหราชอาณาจักร (อังกฤษ)']],
        steps: [
          {
            t: 'teach', title: 'ฟังบทสนทนานี้',
            th: 'ทุกประโยคในบทสนทนานี้ใช้แค่สิ่งที่เราเรียนมา: be, ปฏิเสธ และคำถาม\n\nแค่นี้ก็คุยกับคนแปลกหน้าได้แล้ว กดฟังทีละบรรทัด แล้วพูดตามออกเสียง',
            ex: [["Hi! I'm Ben. What's your name?", 'สวัสดี ผมเบน คุณชื่ออะไรครับ'], ["I'm Nok. Nice to meet you.", 'ฉันชื่อนก ยินดีที่ได้รู้จัก'], ['Nice to meet you too. Where are you from?', 'ยินดีที่ได้รู้จักเช่นกัน คุณมาจากไหน'], ["I'm from Thailand. Are you from the UK?", 'ฉันมาจากไทย คุณมาจากอังกฤษหรือเปล่า'], ["No, I'm not. I'm from Australia.", 'ไม่ใช่ครับ ผมมาจากออสเตรเลีย']],
          },
          { t: 'choice', q: 'Ben ถามว่า "What\'s your name?" Nok ควรตอบว่า?', opts: ["I'm Nok.", "I'm fine.", "I'm from Thailand."], why: "What's your name? ถามชื่อ จึงตอบ I'm + ชื่อ", say: "I'm Nok." },
          { t: 'choice', q: '"Are you from the UK?" ถ้าไม่ใช่ ตอบว่า?', opts: ["No, I'm not.", "No, I amn't.", 'No, I not.'], why: "ไม่มีรูปย่อ amn't ใช้ I'm not", say: "No, I'm not." },
          { t: 'build', th: 'คุณมาจากไหน', en: 'Where are you from', extra: ['is', 'What'] },
          { t: 'listen', en: 'Nice to meet you too.', opts: ['Nice to meet you too.', 'Nice to meet you.', 'Nice to see you too.'] },
          { t: 'build', th: 'ฉันไม่ได้มาจากออสเตรเลีย', en: 'I am not from Australia', extra: ['is', 'in'] },
          { t: 'type', th: 'คุณมาจากอังกฤษหรือเปล่า', en: 'Are you from the UK', why: 'คำถาม Yes/No: Are + you + from the UK?' },
          { t: 'speak', en: "Hi! I'm Nok. Nice to meet you.", th: 'สวัสดี ฉันชื่อนก ยินดีที่ได้รู้จัก' },
          { t: 'speak', hide: true, en: "I'm from Thailand. Where are you from?", th: 'ฉันมาจากไทย คุณมาจากไหน' },
        ],
      },
    ],
  },
  {
    id: 'u4', level: 'A0', month: 'ก.พ. 2027',
    title: 'Present simple', th: 'Present simple: I work / He works',
    goal: 'เล่ากิจวัตรประจำวันได้ และรู้ว่าเมื่อไรต้องเติม -s ที่กริยา (he works)',
    lessons: [
      {
        id: 'u4-1', title: 'Habits & facts', th: 'ทำเป็นประจำ: I work every day',
        words: [['get up', 'ตื่นนอน'], ['live', 'อาศัยอยู่'], ['like', 'ชอบ'], ['from home', 'จากที่บ้าน'], ['gym', 'ยิม / ฟิตเนส'], ['every morning', 'ทุกเช้า'], ['on weekends', 'ช่วงเสาร์-อาทิตย์']],
        steps: [
          {
            t: 'teach', title: 'เรื่องที่ทำเป็นประจำ ใช้ Present simple', formula: 'S + V1 (กริยารูปปกติ)',
            th: 'Present simple ใช้พูดถึง 2 อย่าง:\n1) สิ่งที่ทำเป็นประจำ (นิสัย กิจวัตร)\n2) ความจริงทั่วไป\n\nกับ I / you / we / they ใช้กริยารูปปกติ ไม่ต้องเปลี่ยนอะไรเลย ซึ่งก็คือสูตรที่เราใช้มาตั้งแต่หน่วยที่ 1\n\nภาษาไทยไม่บอกว่า "ทำประจำ" หรือ "กำลังทำ" ด้วยรูปกริยา แต่ภาษาอังกฤษบอก ถ้าเป็นกิจวัตร ใช้ present simple',
            ex: [['I work from home.', 'ฉันทำงานจากที่บ้าน', 'S V P P', 'ฉัน:S|ทำงาน:V|จากที่บ้าน:P'], ['We live in Bangkok.', 'พวกเราอาศัยอยู่ในกรุงเทพฯ', 'S V P P', 'พวกเรา:S|อาศัยอยู่:V|ในกรุงเทพฯ:P'], ['They like coffee.', 'พวกเขาชอบกาแฟ', 'S V O', 'พวกเขา:S|ชอบ:V|กาแฟ:O'], ['I get up at six.', 'ฉันตื่นนอนตอนหกโมง', 'S V V T T', 'ฉัน:S|ตื่นนอน:V|ตอนหกโมง:T']],
          },
          {
            t: 'teach', title: 'คำบอกเวลาทำให้ชัดว่า "ประจำ"',
            th: 'วางไว้ท้ายประโยคเหมือนเวลาในหน่วยที่ 1\n\nevery day = ทุกวัน\nevery morning = ทุกเช้า\non weekends = ช่วงเสาร์-อาทิตย์\nat six = ตอนหกโมง (at + เวลา)\n\nห้ามใส่ be หน้ากริยา: ✗ I am work every day. ✓ I work every day.',
            ex: [['I go to the gym on weekends.', 'ฉันไปยิมช่วงเสาร์-อาทิตย์'], ['We drink coffee every morning.', 'พวกเราดื่มกาแฟทุกเช้า']],
          },
          { t: 'choice', q: 'ประโยคไหนพูดถึง "กิจวัตร"?', opts: ['I get up at six every day.', 'I am at home now.', 'I am hungry.'], why: 'every day บอกว่าทำเป็นประจำ จึงใช้ present simple (get up) ส่วนอีกสองข้อบอกสภาพตอนนี้ จึงใช้ be', say: 'I get up at six every day.' },
          { t: 'choice', q: 'เติมคำ: They ___ coffee every morning.', opts: ['drink', 'are drink', 'drinking'], why: 'present simple กับ they ใช้กริยารูปปกติ ไม่ต้องมี be และไม่เติม -ing', say: 'They drink coffee every morning.' },
          { t: 'build', th: 'พวกเราอาศัยอยู่ในกรุงเทพฯ', en: 'We live in Bangkok', extra: ['at', 'are'] },
          { t: 'type', th: 'ฉันทำงานจากที่บ้าน', en: 'I work from home', why: 'work from home เป็นวลีที่ใช้บ่อยมากในที่ทำงาน' },
          { t: 'listen', en: 'I go to the gym on weekends.', opts: ['I go to the gym on weekends.', 'I go to the gym every day.', 'We go to the gym on weekends.'] },
          { t: 'type', th: 'พวกเขาชอบกาแฟ', en: 'They like coffee', why: 'they + like (ไม่ต้องมี be)' },
          { t: 'speak', hide: true, en: 'I get up at six every day.', th: 'ฉันตื่นนอนตอนหกโมงทุกวัน' },
        ],
      },
      {
        id: 'u4-2', title: 'He / She / It + s', th: 'เขาทำงาน = He works',
        words: [['start', 'เริ่ม'], ['finish', 'เสร็จ / เลิก'], ['open', 'เปิด'], ['close', 'ปิด'], ['tea', 'ชา'], ['my boss', 'หัวหน้าของฉัน'], ['my parents', 'พ่อแม่ของฉัน'], ['the shop', 'ร้าน']],
        steps: [
          {
            t: 'teach', title: 'กฎสำคัญที่สุดของ Present simple', formula: 'he / she / it + V-s',
            th: 'เมื่อประธานเป็น he, she, it (คนหรือสิ่งของ 1 อย่าง) ต้องเติม -s ที่กริยา\n\nI work → He works\nThey drink → She drinks\n\nคนไทยลืมเติม -s บ่อยที่สุด เพราะภาษาไทยไม่มีกฎนี้ ครูอยากให้นึกภาพตัว s เกาะติดกับ he / she / it ไว้เสมอ',
            ex: [['He works in an office.', 'เขาทำงานในออฟฟิศ', 'S V P P P', 'เขา:S|ทำงาน:V|ในออฟฟิศ:P'], ['She drinks tea.', 'เธอดื่มชา', 'S V O', 'เธอ:S|ดื่ม:V|ชา:O'], ['It opens at nine.', 'มัน (ร้าน) เปิดตอนเก้าโมง', 'S V T T', 'มัน (ร้าน) :S|เปิด:V|ตอนเก้าโมง:T'], ['My boss starts work at eight.', 'หัวหน้าของฉันเริ่มงานตอนแปดโมง', 'S S V O T T', 'หัวหน้าของฉัน:S|เริ่ม:V|งาน:O|ตอนแปดโมง:T']],
          },
          {
            t: 'teach', title: 'อะไรที่แทนด้วย he / she / it ได้ ก็ต้องเติม -s',
            th: 'ไม่ใช่แค่คำว่า he / she / it เท่านั้น\n\nmy sister (= she) → My sister works.\nthe shop (= it) → The shop closes at ten.\n\nแต่ถ้าหลายคน (= they) ไม่เติม:\nmy parents (= they) → My parents work.',
            ex: [['My sister lives in Chiang Mai.', 'พี่สาวฉันอาศัยอยู่ที่เชียงใหม่'], ['The shop closes at ten.', 'ร้านปิดตอนสี่ทุ่ม'], ['My parents live in Bangkok.', 'พ่อแม่ฉันอาศัยอยู่ในกรุงเทพฯ']],
          },
          { t: 'choice', q: 'She ___ tea every morning.', opts: ['drinks', 'drink', 'drinking'], why: 'she ต้องเติม -s: drinks', say: 'She drinks tea every morning.' },
          { t: 'choice', q: 'They ___ in Bangkok.', opts: ['live', 'lives', 'living'], why: 'they (หลายคน) ไม่เติม -s', say: 'They live in Bangkok.' },
          { t: 'build', th: 'เขา (ผู้ชาย) ทำงานในออฟฟิศ', en: 'He works in an office', extra: ['work', 'at'] },
          { t: 'choice', q: 'ข้อไหนถูก?', opts: ['My boss starts work at eight.', 'My boss start work at eight.', 'My boss is start work at eight.'], why: 'my boss = he/she จึงเติม -s และไม่ต้องมี be', say: 'My boss starts work at eight.' },
          { t: 'listen', en: 'The shop opens at nine.', opts: ['The shop opens at nine.', 'The shop closes at nine.', 'The shops open at nine.'], why: 'ฟังเสียง -s ท้าย opens กับท้าย shops ให้ดี เสียงเล็ก ๆ นี้เปลี่ยนความหมาย' },
          { t: 'type', th: 'เธอดื่มชา', en: 'She drinks tea', why: 'she → drinks (เติม -s)' },
          { t: 'type', th: 'พ่อแม่ของฉันอาศัยอยู่ในกรุงเทพฯ', en: 'My parents live in Bangkok', why: 'my parents = they จึงไม่เติม -s' },
          { t: 'speak', hide: true, en: 'My boss starts work at eight.', th: 'หัวหน้าของฉันเริ่มงานตอนแปดโมง' },
        ],
      },
      {
        id: 'u4-3', title: '-es, -ies, has', th: 'สะกดคำเติม -s ให้ถูก',
        words: [['go', 'ไป'], ['do', 'ทำ'], ['wash', 'ล้าง'], ['fix', 'ซ่อม / แก้'], ['try', 'ลอง / พยายาม'], ['play', 'เล่น'], ['homework', 'การบ้าน'], ['bug', 'บั๊ก (ข้อผิดพลาดในโปรแกรม)'], ['by train', 'โดยรถไฟ']],
        steps: [
          {
            t: 'teach', title: 'บางคำเติม -es', formula: 'go → goes · watch → watches',
            th: 'ถ้ากริยาลงท้ายด้วย -s, -sh, -ch, -x หรือ -o ให้เติม -es เพราะออกเสียงง่ายกว่า\n\ngo → goes\ndo → does\nwatch → watches\nwash → washes\nfix → fixes\n\nเวลาพูด -es ที่ตามหลัง sh / ch / x อ่านว่า "อิซ" เช่น watches = วอช-ชิซ',
            ex: [['He goes to work by train.', 'เขาไปทำงานด้วยรถไฟ'], ['She watches movies at night.', 'เธอดูหนังตอนกลางคืน'], ['He fixes bugs every day.', 'เขาแก้บั๊กทุกวัน'], ['She does her homework.', 'เธอทำการบ้านของเธอ']],
          },
          {
            t: 'teach', title: '-y → -ies และ have → has', formula: 'study → studies · have → has',
            th: 'ถ้ากริยาลงท้ายด้วย พยัญชนะ + y ให้เปลี่ยน y เป็น ies\nstudy → studies, try → tries\n\nแต่ถ้าหน้า y เป็นสระ เติม -s ปกติ\nplay → plays\n\nและคำพิเศษที่ต้องจำ: have → has (ไม่ใช่ haves)',
            ex: [['She studies English every day.', 'เธอเรียนภาษาอังกฤษทุกวัน'], ['He plays football on weekends.', 'เขาเล่นฟุตบอลช่วงเสาร์-อาทิตย์'], ['She has two cats.', 'เธอมีแมวสองตัว'], ['My team has a meeting at ten.', 'ทีมของฉันมีประชุมตอนสิบโมง']],
          },
          { t: 'choice', q: 'He ___ to work by train.', opts: ['goes', 'gos', 'go'], why: 'go ลงท้ายด้วย o จึงเติม -es: goes', say: 'He goes to work by train.' },
          { t: 'choice', q: 'She ___ English every day.', opts: ['studies', 'studys', 'study'], why: 'พยัญชนะ + y เปลี่ยนเป็น ies: studies', say: 'She studies English every day.' },
          { t: 'choice', q: 'My team ___ a meeting at ten.', opts: ['has', 'have', 'haves'], why: 'my team = it จึงใช้ has', say: 'My team has a meeting at ten.' },
          { t: 'build', th: 'เขาแก้บั๊กทุกวัน', en: 'He fixes bugs every day', extra: ['fix', 'fixs'] },
          { t: 'listen', en: 'She watches movies at night.', opts: ['She watches movies at night.', 'She watch movies at night.', 'She washes dishes at night.'], why: 'ฟังเสียง "อิซ" ท้าย watches ให้ชัด' },
          { t: 'type', th: 'เธอมีแมวสองตัว', en: 'She has two cats', why: 'she ใช้ has (ไม่ใช่ have) และแมวหลายตัวต้องเป็น cats' },
          { t: 'type', th: 'เขาเล่นฟุตบอลช่วงเสาร์-อาทิตย์', en: 'He plays football on weekends', why: 'play: หน้า y เป็นสระ (a) จึงเติม -s ปกติ: plays' },
          { t: 'speak', hide: true, en: 'She studies English every day.', th: 'เธอเรียนภาษาอังกฤษทุกวัน' },
        ],
      },
      {
        id: 'u4-4', title: 'My daily routine', th: 'เล่ากิจวัตรประจำวันของฉัน',
        words: [['take a shower', 'อาบน้ำ'], ['have breakfast', 'กินข้าวเช้า'], ['have lunch', 'กินข้าวเที่ยง'], ['go to work', 'ไปทำงาน'], ['go home', 'กลับบ้าน'], ['go to bed', 'เข้านอน'], ['then', 'จากนั้น']],
        steps: [
          {
            t: 'teach', title: 'วลีกิจวัตรที่ใช้ทุกวัน', formula: 'S + routine + at + time',
            th: 'กิจวัตรภาษาอังกฤษมักเป็น "วลี" ที่ต้องจำทั้งก้อน แปลตรงตัวไม่ได้\n\ntake a shower = อาบน้ำ\nhave breakfast / lunch / dinner = กินข้าวเช้า / เที่ยง / เย็น (ใช้ have ไม่ใช่ eat)\ngo to work = ไปทำงาน\ngo home = กลับบ้าน (ไม่มี to หน้า home!)\ngo to bed = เข้านอน',
            ex: [['I take a shower at seven.', 'ฉันอาบน้ำตอนเจ็ดโมง'], ['I have breakfast at home.', 'ฉันกินข้าวเช้าที่บ้าน'], ['I go to work at eight.', 'ฉันไปทำงานตอนแปดโมง'], ['I go home at six.', 'ฉันกลับบ้านตอนหกโมงเย็น']],
          },
          {
            t: 'teach', title: 'เล่าเป็นลำดับด้วย then',
            th: 'ใช้ then (จากนั้น) เชื่อมประโยค แล้วเรื่องเล่าจะลื่นขึ้นทันที\n\nลองฟังวันทำงานของนก แล้วสังเกตว่าทุกประโยคใช้ she + กริยาเติม -s ตามที่เรียนมา',
            ex: [['Nok gets up at six.', 'นกตื่นนอนตอนหกโมง'], ['She takes a shower, then she has breakfast.', 'เธออาบน้ำ จากนั้นกินข้าวเช้า'], ['She goes to work by train.', 'เธอไปทำงานด้วยรถไฟ'], ['She goes home at six and goes to bed at eleven.', 'เธอกลับบ้านตอนหกโมงเย็น และเข้านอนตอนห้าทุ่ม']],
          },
          { t: 'choice', q: '"กินข้าวเช้า" พูดแบบไหนเป็นธรรมชาติที่สุด?', opts: ['have breakfast', 'eat a breakfast', 'take breakfast'], why: 'มื้ออาหารใช้ have: have breakfast / have lunch / have dinner', say: 'have breakfast' },
          { t: 'choice', q: 'ข้อไหนถูก?', opts: ['I go home at six.', 'I go to home at six.', 'I go at home at six.'], why: 'go home ไม่มี to (แต่ go to work และ go to bed มี to)', say: 'I go home at six.' },
          { t: 'build', th: 'ฉันอาบน้ำตอนเจ็ดโมง', en: 'I take a shower at seven', extra: ['have', 'in'] },
          { t: 'type', th: 'ฉันไปทำงานตอนแปดโมง', en: 'I go to work at eight', why: 'go to work + at + เวลา (พิมพ์ 8 หรือ eight ก็ได้)' },
          { t: 'listen', en: 'She goes to bed at eleven.', opts: ['She goes to bed at eleven.', 'She goes to bed at seven.', 'She goes home at eleven.'] },
          { t: 'type', th: 'เธอกินข้าวเที่ยงตอนเที่ยง', en: 'She has lunch at twelve', alt: ['She has lunch at noon'], why: 'she → has (มื้ออาหารใช้ have และเติม -s เป็น has)' },
          { t: 'speak', hide: true, en: 'I get up at six, then I take a shower.', th: 'ฉันตื่นนอนตอนหกโมง จากนั้นฉันอาบน้ำ' },
          { t: 'speak', hide: true, en: 'I go home at six.', th: 'ฉันกลับบ้านตอนหกโมงเย็น' },
        ],
      },
    ],
  },

  // ───────────────────────────── A1 ─────────────────────────────
  { id: 'u5', level: 'A1', month: 'มี.ค. 2027', title: 'Do / Does questions', th: 'ปฏิเสธและคำถามด้วย do / does', goal: 'ถามเรื่องนิสัยและความชอบ: Do you like...? Does she work...?' },
  { id: 'u6', level: 'A1', month: 'มี.ค. 2027', title: 'Nouns & articles', th: 'คำนาม a / an / the และพหูพจน์', goal: 'ใช้ a, an, the และ this / that / these / those ได้ถูกต้อง' },
  { id: 'u7', level: 'A1', month: 'เม.ย. 2027', title: 'Present continuous', th: 'กำลังทำ: I am working', goal: 'บอกว่ากำลังทำอะไรอยู่ตอนนี้ และแยกจาก present simple ได้' },
  { id: 'u8', level: 'A1', month: 'เม.ย. 2027', title: 'There is / There are', th: 'มี... (there is / are) และบอกตำแหน่ง', goal: 'บรรยายห้อง ออฟฟิศ หรือย่านที่อยู่ได้' },
  { id: 'u9', level: 'A1', month: 'พ.ค. 2027', title: 'Can / Can\'t', th: 'ความสามารถและการขอร้อง', goal: 'บอกสิ่งที่ทำได้/ไม่ได้ และขออย่างสุภาพ: Can I...? Can you...?' },
  { id: 'u10', level: 'A1', month: 'พ.ค. 2027', title: 'Was / Were', th: 'อดีตของ be', goal: 'เล่าว่าเมื่อวาน/สุดสัปดาห์เป็นอย่างไร: It was great.' },
  { id: 'u11', level: 'A1', month: 'มิ.ย. 2027', title: 'Past simple', th: 'อดีต: -ed และกริยาผิดกฎ', goal: 'เล่าเรื่องที่เกิดขึ้นแล้วด้วยกริยาที่ใช้บ่อย 40 คำ' },
  { id: 'u12', level: 'A1', month: 'มิ.ย. 2027', title: 'Did / Didn\'t', th: 'คำถามและปฏิเสธในอดีต', goal: 'ถาม-ตอบเรื่องที่ผ่านมา: Did you...? What did you do?' },

  // ───────────────────────────── A2 ─────────────────────────────
  { id: 'u13', level: 'A2', month: 'ก.ค. 2027', title: 'Future plans', th: 'อนาคต: will / be going to', goal: 'พูดถึงแผนและการตัดสินใจ: I\'m going to... / I\'ll...' },
  { id: 'u14', level: 'A2', month: 'ก.ค. 2027', title: 'Comparing', th: 'เปรียบเทียบ: bigger / the best', goal: 'เปรียบเทียบสินค้า ที่เที่ยว และตัวเลือกต่าง ๆ ได้' },
  { id: 'u15', level: 'A2', month: 'ส.ค. 2027', title: 'Daily routine', th: 'always / usually / never และกิจวัตร', goal: 'เล่าวันทำงานของตัวเองได้อย่างเป็นธรรมชาติ' },
  { id: 'u16', level: 'A2', month: 'ส.ค. 2027', title: 'Some / any / much / many', th: 'นับได้ นับไม่ได้', goal: 'สั่งอาหาร ซื้อของ และถามปริมาณได้' },
  { id: 'u17', level: 'A2', month: 'ก.ย. 2027', title: 'Present perfect', th: 'เคย / เพิ่ง: Have you ever...?', goal: 'เล่าประสบการณ์: I have been to Japan.' },
  { id: 'u18', level: 'A2', month: 'ก.ย. 2027', title: 'Should / have to / must', th: 'คำแนะนำและความจำเป็น', goal: 'ให้คำแนะนำและพูดถึงกฎ/หน้าที่ได้' },
  { id: 'u19', level: 'A2', month: 'ต.ค. 2027', title: 'Pronouns & possessives', th: 'me / him / mine / yours', goal: 'ใช้สรรพนามครบทุกตำแหน่ง ไม่สับสน' },
  { id: 'u20', level: 'A2', month: 'ต.ค. 2027', title: 'Linking ideas', th: 'and / but / because / so / when', goal: 'ต่อประโยคยาวขึ้นและให้เหตุผลได้' },

  // ───────────────────────────── B1 ─────────────────────────────
  { id: 'u21', level: 'B1', month: 'พ.ย. 2027', title: 'Small talk at work', th: 'คุยเล่นและแนะนำตัวในที่ทำงาน', goal: 'เปิดบทสนทนา คุยต่อ และปิดบทสนทนาอย่างเป็นธรรมชาติ' },
  { id: 'u22', level: 'B1', month: 'พ.ย. 2027', title: 'Travel English', th: 'สนามบิน โรงแรม ร้านอาหาร ถามทาง', goal: 'เอาตัวรอดได้ทุกสถานการณ์ตอนเดินทางต่างประเทศ' },
  { id: 'u23', level: 'B1', month: 'ธ.ค. 2027', title: 'Meetings & opinions', th: 'ประชุม แสดงความเห็น เห็นด้วย/ไม่เห็นด้วย', goal: 'แสดงความเห็นในที่ประชุมได้อย่างสุภาพ: I think... / Could you...?' },
  { id: 'u24', level: 'B1', month: 'ธ.ค. 2027', title: 'Telling stories', th: 'เล่าเรื่องและประสบการณ์', goal: 'เล่าเรื่องยาว 1-2 นาทีได้ — เป้าหมาย "พูดได้" ของเรา' },
];

export const LESSONS = UNITS.flatMap((u) => (u.lessons || []).map((l) => ({ ...l, unit: u })));
