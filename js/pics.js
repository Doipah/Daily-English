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
  // u5
  "don't": '🚫', "doesn't": '⛔', know: '🧠', understand: '💡', want: '🥺', meat: '🥩', 'spicy food': '🌶️', smoke: '🚬',
  'Yes, I do.': '🆗', "No, I don't.": '❌', cook: '🧑‍🍳', drive: '🚘', dog: '🐕', sport: '🏅', music: '🎵', kids: '👧👦',
  when: '📅', 'what time': '🕒', why: '🤷', because: '🔗', mean: '🧐', 'What do you do?': '👷', subtitles: '🎞️', dinner: '🍝',
  'free time': '🎨', 'How about you?': '↩️', 'Me too.': '👯', 'Me neither.': '🙅‍♂️🙅‍♀️', favorite: '⭐', 'action movie': '💥', 'horror movie': '👻', comedy: '😂',
  // u6
  apple: '🍎', egg: '🥚', idea: '💭', email: '📧', hour: '⌛', umbrella: '☂️', university: '🏛️', uniform: '🥋',
  door: '🚪', window: '🪟', key: '🔑', car: '🚗', bank: '🏦', station: '🚉', meeting: '📊', 'the sun': '☀️',
  bus: '🚍', country: '🌏', baby: '👶', tomato: '🍅', man: '🧔', woman: '👱‍♀️', child: '🧒', person: '🧍',
  'this one': '🫴', 'that one': '🫱', these: '👐', those: '🔭', shirt: '👕', shoes: '👞', bag: '👜', 'How much are these?': '💵',
  // u7
  wait: '⏳', call: '📞', rain: '🌧️', 'look for': '🔍', 'listen to': '🎧', wear: '🧥', talk: '👄', 'right now': '⚡',
  make: '🔨', write: '✍️', come: '🔜', dance: '💃', 'take a photo': '📸', swim: '🏊', sit: '🧘', chat: '💬',
  usually: '🔂', 'at the moment': '⏲️', 'this week': '🗓️', 'Look!': '👁️', 'Listen!': '👂', stay: '🧳', 'on holiday': '🌴', project: '🗂️',
  'What are you doing?': '👀❓', 'on my way': '🛣️', 'Hold on.': '✋', 'Sorry!': '🙇', traffic: '🚦', terrible: '😖', outside: '🌤️', leave: '💨',
  // u8
  'there is': '1️⃣', 'there are': '🔢', near: '📍', park: '🌳', hospital: '🏥', restaurant: '🍜', market: '🧺', 'shopping mall': '🏬',
  under: '⬇️', 'next to': '↔️', between: '⏸️', behind: '🔙', 'in front of': '⏩', sofa: '🛋️', lamp: '🪔', chair: '💺',
  'How many...?': '🧮', any: '❔', elevator: '🛗', 'parking lot': '🅿️', ATM: '🏧', 'Wi-Fi': '📶', floor: '🪜', pharmacy: '⚕️',
  bedroom: '🛌', kitchen: '🥘', 'living room': '🖼️', apartment: '🌇', neighborhood: '🌆', quiet: '🤫', noisy: '📢', 'bus stop': '🚏',
  // u9
  can: '🤸', "can't": '🛑', sing: '🎤', 'play the guitar': '🎸', 'ride a bike': '🚴', well: '🎯', 'a little': '🤏', Chinese: '🇨🇳',
  'Yes, I can.': '💯', "No, I can't.": '❎', hear: '🦻', see: '🧿', find: '🕵️', remember: '🎗️', believe: '🙏', anything: '🎲',
  please: '🫶', help: '🆘', 'Sure.': '🤙', 'the bill': '🧾', menu: '📋', 'try on': '👚', 'say that again': '🔄', slowly: '🐌',
  'Can I help you?': '💁', 'Here you are.': '🫳', 'For here or to go?': '🥡', 'iced coffee': '🧋', 'pay by card': '💳', cash: '💸', 'Of course.': '🤗', 'No problem.': '😎',
  // u10
  was: '⏮️', were: '⏪', yesterday: '⬅️', 'last night': '🌃', 'last week': '🔚', ago: '🦖', sick: '🤒', party: '🥳',
  "wasn't": '🙃', "weren't": '😶', 'was born': '🐣', 'Where were you?': '🧭', boring: '😐', interesting: '🤩', difficult: '🧗', easy: '🍰',
  'How was...?': '🗨️', weekend: '🏕️', 'It was great.': '🥰', 'not bad': '🙂', fun: '🎡', crowded: '🏟️', delicious: '🍱', beach: '🐚',
  trip: '🏞️', 'Really?': '😮', 'Lucky you!': '🍀', with: '👭', room: '🗝️', 'the view': '🌉', beautiful: '🌸', 'all day': '🔆',
  // u11
  visit: '💐', clean: '🧽', walk: '👣', ask: '⁉️', arrive: '🛬', move: '🏗️', stop: '⏹️', 'last month': '🌘',
  went: '🚶‍♀️', ate: '🍛', drank: '🍹', had: '🍩', 'got up': '🌞', took: '✊', made: '🧁', came: '👋',
  bought: '🛒', met: '🫂', said: '🗯️', gave: '🎁', found: '🪙', lost: '😵‍💫', paid: '💲', thought: '☁️',
  'What happened?': '😱', 'woke up': '🐓', slept: '💤', felt: '🌡️', forgot: '🤦', first: '🥇', 'after that': '2️⃣', finally: '🏆',
  // u12
  did: '🧰', "didn't": '✖️', 'on time': '🚅', miss: '🥲', answer: '☎️', message: '📩', 'sleep well': '😌', enough: '🟰',
  'Yes, I did.': '☑️', "No, I didn't.": '🙅‍♀️', enjoy: '😁', 'have fun': '🎊', 'get home': '🛖', lock: '🔐', 'turn off': '📴', pass: '🎓',
  'What did you do?': '🗒️', 'Where did you go?': '🌐', 'go out': '🕺', 'eat out': '🍣', 'go shopping': '🛍️', relax: '🧖', nothing: '🫙', concert: '🎶',
  wedding: '💒', cousin: '👬', 'That sounds fun!': '🎈', 'What about you?': '🫵❓', 'Not really.': '🤨', 'Oh no!': '😩', 'a lot': '📈', 'all weekend': '☔',
  // u13
  'be going to': '🛤️', tonight: '🌌', 'next week': '📅➡️', 'this weekend': '🎢', 'next year': '🎆', plan: '📐', 'save money': '🐷', learn: '📘',
  will: '🫡', "I'll": '🙋‍♂️', "won't": '🚷', promise: '📜', later: '🕙', carry: '🛄', "Don't worry.": '☺️', 'Be right back.': '↪️',
  'I think...': '😶‍🌫️', probably: '🔮', maybe: '🤞', win: '🎖️', soon: '🕐', 'in the future': '🚀', 'Be careful!': '⚠️', fall: '🍂',
  "Let's...": '🤜🤛', 'Sounds good.': '🆒', 'pick you up': '🚙', 'See you then.': '🙋‍♀️', 'on Saturday': '6️⃣', 'book a table': '📒', invite: '💌', birthday: '🎂',
  // u14
  than: '⚖️', tall: '🦒', short: '🌱', fast: '🐆', young: '🐥', heavy: '🪨', long: '🐍', strong: '🦾',
  'the most': '🔝', 'in the world': '🌍', popular: '📣', famous: '🤳', comfortable: '🧸', building: '🏤', mountain: '⛰️', river: '🌊',
  better: '⬆️', 'the best': '👑', worse: '📉', 'the worst': '💀', 'as ... as': '♊', 'not as ... as': '🔻', 'the same': '🎎', different: '🔀',
  'Which one...?': '👆', price: '💹', quality: '🏵️', battery: '🪫', screen: '📲', 'worth it': '🤑', 'I prefer...': '💕', 'To be honest,': '😇',
  // u15
  always: '♾️', often: '🔃', sometimes: '🌓', never: '0️⃣', rarely: '🦄', skip: '🦘', 'on weekdays': '5️⃣', 'stay up late': '🕛',
  'How often...?': '🔁❓', once: '☝️', twice: '✌️', 'three times': '3️⃣', 'a week': '7️⃣', 'a month': '🌕', exercise: '🤾', 'every other day': '⏯️',
  commute: '🚈', 'get to work': '🚩', 'check my emails': '📨', 'stand-up meeting': '🪧', 'take a break': '🫖', 'lunch break': '🍙', 'leave work': '🕕', 'work overtime': '🧟',
  'a typical day': '🌁', 'wake up': '🔔', 'early bird': '🐦', 'night owl': '🦉', 'in the evening': '🌠', 'as usual': '♻️', 'hardly ever': '🌑', 'go for a run': '🎽',
  // u16
  some: '🫘', bread: '🍞', milk: '🍼', sugar: '🍬', cheese: '🧀', money: '💴', information: 'ℹ️', advice: '🧙',
  much: '🫗', many: '🍇', 'a lot of': '🧱', 'How much...?': '🔢❓', 'too much': '🤯', 'too many': '🫨', salt: '🧂', stuff: '🗃️',
  'a few': '🍡', 'a bottle of': '🍶', 'a piece of': '🍕', 'a kilo of': '🍖', 'a bag of': '🛅', fruit: '🍉', vegetables: '🥦', 'shopping list': '📑',
  'Are you ready to order?': '🤵', "I'd like...": '🖐️', 'Anything else?': '➕', "That's all.": '🤌', 'no ice': '🚫🧊', 'not too spicy': '🫑', dessert: '🍨', 'to share': '🫕',
  // u17
  been: '🛂', seen: '🫣', eaten: '🥟', tried: '👅', Japan: '🇯🇵', snow: '🌨️', 'Have you ever...?': '🪂', "I've never...": '🈳',
  'Yes, I have.': '🟢', "No, I haven't.": '🔴', done: '⚒️', ghost: '🕯️', abroad: '🌎', 'in my life': '🧓', just: '🆕', already: '✔️',
  yet: '⏳❓', 'Not yet.': '🚧', gone: '🫥', left: '🏃‍♂️💨', sent: '📤', 'the report': '📄📊', amazing: '🎇', 'last year': '🔙📅',
  'street food': '🍢', 'for the first time': '🔰', Korea: '🇰🇷', winter: '☃️', someday: '🌈', 'Wow!': '😲',
  // u18
  should: '👍💡', "shouldn't": '👎', rest: '😮‍💨', 'see a doctor': '🧑‍⚕️', headache: '🤕', 'a cold': '🤧', early: '🌅⏰', 'have to': '❗',
  'has to': '‼️', 'need to': '🔺', 'had to': '⬅️❗', gotta: '🏃‍♂️', deadline: '💣', 'work late': '🌚', 'pick up': '🛻', must: '💪❗',
  "mustn't": '🚯', 'not allowed': '🙅‍♂️', 'No smoking': '🚭', rule: '📕', sign: '🚸', touch: '🤚', seatbelt: '🦺', 'You look tired.': '😫',
  'Are you OK?': '😟', 'by Friday': '⏳📅', alone: '🛶', "You're right.": '👏', 'I know.': '🙄', everything: '🗄️', 'talk to': '🎙️',
  // u19
  me: '🧍‍♂️', him: '👨‍🦱', us: '💑', them: '👨‍👩‍👧‍👦', tell: '💬👂', trust: '🛡️', text: '📱💬', mine: '🪪',
  yours: '🧧', hers: '💄', ours: '⛺', theirs: '🏰', their: '👥🏠', its: '🐾', seat: '🎟️', whose: '🔖',
  wallet: '👛', sunglasses: '🕶️', charger: '🔌', borrow: '🧲', brother: '👱‍♂️', sister: '👩‍🦰', wife: '👰', 'meeting room': '📽️',
  laptop: '💻', black: '⚫', too: '🙋➕', give: '💝', 'Thank you so much.': '💖', "That's mine!": '😅',
  // u20
  but: '☯️', or: '🆚', also: '📎', actually: '🤓', 'a bit': '🔹', sweet: '🍭', sour: '🍋', 'Hot or iced?': '🥵🥶',
  so: '⤵️', "That's why...": '🧩', 'because of': '⛓️', 'stuck in traffic': '🚗🚗🚗', overslept: '⏰😴', 'take a taxi': '🚖', flight: '🛩️', storm: '⛈️',
  before: '◀️', after: '⏭️🕐', if: '🌦️', 'brush my teeth': '🦷', 'get there': '🚶📍', 'call me': '📳', hurry: '🏎️', 'come back': '🪃',
  'What a day!': '😵', alarm: '🚨', 'go off': '⏰💥', ran: '🏃‍♀️', 'late for': '😰', almost: '🥈', 'next time': '👋🔜', charge: '🔌⚡',
  // u21
  "How's it going?": '👋😃', 'How have you been?': '👋🗓️', 'Pretty good.': '😊👍', "What's up?": '🆙', 'Not much.': '🤷‍♀️', 'Long time no see.': '⏳👀', "I don't think we've met.": '🤝🆕', colleague: '👩‍💼👨‍💼',
  "That's great!": '🌟👏', 'Oh, I see.': '😯💡', "That's too bad.": '😞', 'No way!': '😳', 'Good for you!': '🥂', 'How did it go?': '🏁❓', 'What was it like?': '📸❓', 'by the way': '👉💬',
  "isn't it?": '🏷️❓', "aren't you?": '🏷️🫵', "don't you?": '🏷️👉', weather: '🌥️', 'these days': '📅🔄', 'work on': '🧑‍💻', 'Any plans for the weekend?': '🏕️❓', 'in a meeting': '🗣️📊',
  "I'd better get going.": '🚶‍♂️⌚', 'It was nice talking to you.': '💬😊', 'Catch you later.': '🤙👋', anyway: '👌➡️', 'so far': '⏱️📍', 'coffee machine': '☕⚙️', grab: '🏃☕', 'Have a good one!': '🌻👋',
  // u22
  'check in': '✅🧳', 'boarding pass': '🎫✈️', gate: '🚪✈️', 'aisle seat': '💺🚶', 'window seat': '💺🪟', 'carry-on': '🎒✈️', delayed: '✈️⏳', 'Could I...?': '🙋❔',
  reservation: '🏨📝', 'front desk': '🛎️', 'check out': '🔑↩️', 'late check-out': '🔑⏰', included: '🧾✅', 'Would you mind...?': '🙏💬', 'Is it possible to...?': '✅❔', 'a table for two': '🍽️✌️',
  'How do I get to...?': '🗺️❓', 'go straight': '🚶⬆️', 'turn left': '🚗⬅️', 'turn right': '🚗➡️', 'on your right': '🏪👉', 'across from': '🏠🛣️🏠', corner: '🛣️↪️', 'traffic light': '🚥',
  'baggage claim': '🧳🔄', 'lost luggage': '🧳🔍', "There's a problem with...": '❗🛏️', "isn't working": '⚙️❌', "I'm sorry to hear that.": '😔🤲', describe: '🗣️📝', 'contact number': '📇', deliver: '🚚📦',
  // u23
  'In my opinion,': '🙋‍♂️💬', "I'm not sure, but...": '😕💭', 'I think so.': '💭👍', "I don't think so.": '💭👎', 'What do you think?': '🫵💭', 'I feel like...': '💗💭', option: '🅰️🅱️', design: '🖌️',
  'I agree.': '🙆‍♂️✅', 'agree with': '🤝✅', 'I disagree.': '👎💬', "That's a good point.": '☝️💡', 'I see what you mean.': '👀💡', 'Exactly!': '🎯💯', "I'm not sure about that.": '🤔❔', 'Fair enough.': '⚖️👌',
  'How about...?': '💡❓', "Why don't we...?": '👥💡', 'Shall we...?': '👫❓', suggest: '🗣️💡', postpone: '🗓️⏸️', launch: '📲🚀', budget: '💰📋', customer: '🧑🛒',
  'Could you repeat that?': '🔁🙏', 'What do you mean by...?': '🧐❓', 'Sorry to interrupt, but...': '✋💬', 'Go ahead.': '🟢🗣️', 'So you mean...?': '🔄💭', decide: '🗳️', manager: '👩‍💼', "Let's go with...": '👉✅',
  // u24
  while: '🔄⏱️', saw: '👁️⬅️', heard: '👂⬅️', fell: '⬇️💥', rang: '☎️🔔', dropped: '📱⬇️', broke: '📱💥', noise: '🔉',
  'used to': '🔙🔁', "didn't use to": '🔙🚫', 'Did you use to...?': '🔙❓', 'not anymore': '🙅🔁', 'when I was a kid': '🧒🔙', 'grew up': '🌱🌳', hometown: '🏘️❤️', still: '🔁✅',
  'One day,': '1️⃣📅', suddenly: '⚡😮', 'At first,': '▶️🕐', 'In the end,': '📖🔚', 'Then what happened?': '➡️❓', "You're kidding!": '😜', "That's crazy!": '🤪', 'Seriously?': '🫢',
  'Guess what?': '🤭', 'get lost': '🗺️😵', stranger: '🕴️', scared: '😨', kind: '🤲❤️', lucky: '🍀✨', 'Long story short,': '📖✂️', "I'll never forget...": '🧠💖',
  // u25
  gonna: '🛤️➡️', wanna: '🥺➡️', 'gotta go': '🏃‍♂️🚶', 'Wanna come?': '🤗❓', "It's gonna be OK.": '🫂👌', "I don't wanna...": '🙅🥺', 'You gotta...': '🫵‼️', 'Are you gonna...?': '🫵🛤️❓',
  dunno: '🤷🧠', lemme: '🙋✋', gimme: '🫴👈', kinda: '🤏〰️', sorta: '〰️🤔', 'See ya.': '👋😉', "'em": '👉👥', "'cause": '🔗💨',
  'You OK?': '🫵👌❓', 'Got it.': '👌💡', 'Want some?': '🥺🫘', 'Been there.': '🛂🔁', 'Makes sense.': '🧩👌', 'you know': '🫵🧠', 'I mean': '🙋🧐', basically: '🔑💬',
  'Whatcha doing?': '🤔🫵', 'Long day.': '🥱🌇', "I'm starving.": '🤤🍽️', 'No rush.': '🐢👌', 'Gotcha.': '🫡👌', 'Deal.': '🤝👍', 'my treat': '🍜🎁', "You're the best.": '🫵👑',
  // u26
  'figure out': '🧩💡', 'find out': '🔎❗', 'work out': '🧩✅', 'mess up': '🤦💥', 'give up': '🏳️😞', 'run out of': '⛽🚫', solution: '🔑🧩', 'the truth': '🪞',
  'calm down': '😤⬇️', 'freak out': '😱🌀', 'cheer up': '😊⬆️', 'back off': '🫸😠', 'get over': '💔🩹', 'put up with': '😑🔊', 'break up': '💑💔', upset: '😢',
  'show up': '🚪🙋', 'hang out': '👫🎳', 'come over': '🏡👋', 'make it': '👍📍', 'Come on!': '🙌🔥', 'look forward to': '🤩📅', 'call off': '📅❌', 'catch up': '☕💬',
  'turn out': '🔄😮', 'go wrong': '⚙️💥', 'shut down': '💻⚫', 'back up': '☁️💾', 'sort out': '🗂️✅', 'hurry up': '⏩🏃', 'pull it off': '🎯🏆', 'just in time': '⏰🏁',
  // u27
  'should have': '🔙😔', "shouldn't have": '🤦🔙', 'could have': '🔙🤸', regret: '😣', earlier: '⏰⏪', 'too late': '⌛🚫', 'I told you so.': '☝️😏', 'What was I thinking?': '🤦‍♀️💭',
  'must have': '🔍💯', "can't have": '🔍🚫', 'might have': '🔍🤔', 'must be': '🎯🤔', forgotten: '🧠💨', stolen: '🦹', 'fallen asleep': '😪', 'on purpose': '😈',
  'If I had known': '🌦️🔙', 'would have': '💭🔙', "wouldn't have": '💭🚫', 'I wish I had...': '🙏🔙', 'If only...': '😢💭', differently: '🎨🔄', chance: '🚪🌟', harder: '📚🔥',
  'missed the flight': '🛫😩', 'final call': '📢✈️', 'on silent': '🔕', rebook: '🔁🎫', "It's my fault.": '😓☝️', blame: '👉😠', 'at least': '🤏👍', 'It could have been worse.': '😮‍💨👌',
  // u28
  'piece of cake': '🍰👌', 'break a leg': '🦵🎭', 'under the weather': '🌧️🤒', 'cost an arm and a leg': '💪🦵💸', 'hit the road': '🛣️🚗', 'call it a day': '💼🛑', 'the last straw': '🌾😤', 'on the same page': '📄🤝',
  'my bad': '🙇😬', 'no big deal': '🤷‍♂️👌', 'For real?': '👀‼️', chill: '🧊😌', "I'm in.": '✋🙋', "I'm done.": '😮‍💨🛑', 'You got this.': '🔥💪', "What's up with...?": '🤨👉',
  'He said...': '👨💬', 'told me': '🗣️➡️🙋', 'told me to': '🗣️👉', 'told me not to': '🗣️🚫', 'asked me to': '🙏🧍', 'asked if': '❓🗣️', apparently: '👂📰', 'be like': '🎭💬',
  'nail it': '🎯🔨', 'blew it': '💥😖', 'a disaster': '🌋', awkward: '🦗😶', 'Tell me everything.': '👂📖', 'Congrats!': '🎉👏', "I can't believe it.": '🙀', 'You deserve it.': '🏆😊',
  // u29
  'I was wondering if...': '🤔🙏', 'Would it be possible to...?': '🙇❔', 'by any chance': '🎲❔', 'when you get a chance': '🕰️👌', "I'm not entirely sure...": '🫤', 'It might be worth...': '🔍💡', perhaps: '⚖️🤔', slightly: '🤏🔻',
  "I'm afraid...": '😬🙏', "I'd love to, but...": '🥰🙅', unfortunately: '🥀', 'That might be a bit difficult.': '🧗😬', 'Let me get back to you.': '📞🔙', "I'll think about it.": '🤔⏳', 'Maybe another time.': '📆🔜', "We'll see.": '🤷👀',
  'Not bad at all.': '😋👍', 'quite good': '🙂👌', 'not the best': '🥉', 'a bit of a problem': '🔥🤏', "I'm not a huge fan of...": '😒', "That's an interesting idea.": '🤨💡', 'With all due respect,': '🙇⚔️', "I hear what you're saying.": '👂🧱',
  'Can I ask you a favor?': '🥺🙏', 'look after': '👀🐈', 'a lot on my plate': '🍽️📚', tricky: '🪤', "I'll have to check.": '📋🔍', 'I wish I could, but...': '🌠🙅', "So that's a no?": '❌❓', 'take the hint': '🫢💡',
  // u30
  'What I need is...': '❗👆', 'What I mean is...': '💬🎯', 'What happened was...': '🎬⏪', 'All I want is...': '🥺☝️', 'The thing is,': '😬💬', 'The point is,': '📌☝️', 'The truth is,': '🪞💬', "That's what I'm saying!": '🙌💬',
  'It was... who...': '👉🧑', 'not me': '🙅‍♂️👈', 'the one who': '☝️🧍', "It's not that...": '🚫💭', 'I do care.': '💗❗', 'I did tell you!': '🗣️❗', 'I really do.': '💯❤️', 'Do come in.': '🚪🤗',
  'Never have I...': '🎭0️⃣', 'Not once did...': '1️⃣🚫', 'Only then did...': '💡⏪', 'Little did I know': '🙈🔮', 'Not only did...': '➕➕', 'Under no circumstances': '🛑⚠️', 'No way am I...': '🙅🔥', 'Never again.': '✋🔁',
  absolutely: '💯✅', totally: '💯🔥', literally: '🤯💬', 'way too': '⬆️⬆️', 'the whole time': '🕐🕛', 'at all': '🚫🤏', 'so much': '💞', 'I mean it.': '😤💯',
  // u31
  'Granted,': '👌🤏', 'That said,': '✅🔁', 'Having said that,': '🗣️🔁', 'Even so,': '💪➡️', 'I take your point, but...': '👂☝️', 'To be fair,': '⚖️🙂', 'on the other hand': '🫲🫱', downside: '⬇️👎',
  although: '🌧️🚶', 'even though': '💦🏁', though: '🤔↩️', despite: '⛈️🚶', 'in spite of': '⛈️🏃', whereas: '☕🆚🍵', however: '🔀💬', 'the fact that': '📰✅',
  unless: '❌🌦️', 'as long as': '👌📜', 'provided that': '📜✍️', 'only if': '☝️🌦️', 'in case': '☂️🌦️', 'just in case': '🎒🩹', otherwise: '⚠️➡️', 'even if': '🌦️💪',
  'by now': '🕰️✅', 'job offer': '💼📨', 'turn down': '✋📨', stubborn: '🐂', 'pros and cons': '➕➖', 'worth the risk': '🎲👍', convince: '🧲🧠', "You've convinced me.": '🏳️🙂',
  // u32
  "What's it about?": '🎬❓', "It's set in...": '🎬📍', 'based on a true story': '📰🎬', 'the main character': '🌟🧍', plot: '🧵', 'Spoiler alert!': '⚠️🎬', 'the twist': '🎬🔀', 'the ending': '🎬🔚',
  gripping: '😬🍿', overrated: '📈🤨', predictable: '🔮🥱', 'It grew on me.': '🌱❤️', 'a must-see': '🎬💯', 'plot hole': '🧵🕳️', 'spot on': '🎯👌', moving: '🥹',
  'It was shot in...': '🎥📍', 'directed by': '📣🎬', "It's said to be...": '👥💬', 'is believed to': '👥🙏', pun: '🔤😜', 'No pun intended.': '😇🔤', 'I see what you did there.': '😏👀', deadpan: '😑🎤',
  'blew my mind': '🧠💥', goosebumps: '😳⚡', 'worth watching': '👀👍', "I'd give it...": '🔟⭐', cliffhanger: '🧗😱', sequel: '🎬2️⃣', 'binge-watch': '📺🍿', 'after the credits': '🎞️⏭️',
  // u33
  flat: '🇬🇧🏢', lift: '🇬🇧🛗', queue: '🇬🇧🧍🧍', rubbish: '🇬🇧🗑️', trash: '🇺🇸🗑️', mobile: '🇬🇧📱', 'cell phone': '🇺🇸📱', vacation: '🇺🇸🏖️',
  trousers: '🇬🇧👖', pants: '🇺🇸👖', biscuit: '🇬🇧🍪', cookie: '🇺🇸🍪', chips: '🍟', crisps: '🇬🇧🥔', 'Have you got...?': '🇬🇧🤲❓', 'at the weekend': '🇬🇧🏕️',
  knackered: '😴🔋', gutted: '😞💔', chuffed: '🥹🎉', cheers: '🍻', mate: '🇬🇧🧑‍🤝‍🧑', sorted: '✔️😎', 'Fancy a cuppa?': '🫖☕', "I'll put the kettle on.": '🫖♨️',
  'You alright?': '🇬🇧👋', stuffed: '🍽️😵', brilliant: '🇬🇧🌟', awesome: '🇺🇸🤘', lovely: '🇬🇧🌷', 'the loo': '🇬🇧🚽', takeaway: '🇬🇧🥡', 'lost in translation': '🇬🇧❓🇺🇸',
  // u34
  banter: '🗯️😆', tease: '😝👉', 'take the mickey': '🇬🇧😜', "I'm just pulling your leg.": '🦵😜', "I'm just messing with you.": '😉🃏', "Don't take it personally.": '🙂🫶', 'No offense, but...': '😬👉', 'None taken.': '😌👍',
  "Look who's talking!": '👀🪞', 'Says you!': '👉🗯️', 'Very funny.': '😑👏', 'Takes one to know one.': '🫵🤝🫵', 'You wish!': '💭🌈', 'Speak for yourself.': '🗣️🪞', 'Nice try.': '😏🎣', 'Ouch.': '🩹😅',
  'Well, that went well.': '🔥👍', 'That could have gone better.': '📉😬', "Couldn't be better.": '😐💯', 'What could possibly go wrong?': '🙃💣', 'Just what I needed.': '🌧️🙃', 'Story of my life.': '📖🤷', 'self-deprecating': '🙋😂', 'dry humour': '🌵😐',
  'pub quiz': '🍺❓', 'sore loser': '😤🥈', 'trash talk': '🗑️🗣️', 'a low blow': '🥊⬇️', 'went too far': '🚧⚠️', "I didn't mean it like that.": '🙅💬', 'No hard feelings.': '🤝💗', "We're good.": '🤝😊',
  // u35
  'Had I known...': '⏪🧠', 'Had it not been for...': '⏪🛟', 'I would never have...': '⏪🙅', 'Were it not for...': '🛟🫵', 'Should you need anything, ...': '🛎️🙋', 'Should anything happen, ...': '⚠️📞', 'Should you change your mind, ...': '🔀💭', 'please do not hesitate to': '📩🙂',
  'It is essential that...': '🔑❗', 'It is imperative that...': '‼️📋', 'I insist that...': '☝️😤', 'I suggest that...': '🫴💡', hereby: '🖋️📜', 'on behalf of': '🎤👥', 'Ladies and gentlemen,': '👗🤵', 'It is an honor to...': '🎖️🙇',
  allegedly: '🗞️❓', reportedly: '📺🗣️', 'according to sources': '🕵️🗞️', 'a witness': '👁️🧍', 'a spokesperson said': '🎙️👔', 'has yet to comment': '🤐⏳', 'denied the claims': '🙅‍♂️📄', 'an investigation is under way': '🔎⏳',
  'the defendant': '🙍‍♂️⚖️', evidence: '🔍🧾', 'Objection!': '⚖️🙋', 'Sustained.': '⚖️✅', 'Overruled.': '⚖️❌', 'plead not guilty': '😇⚖️', 'beyond a reasonable doubt': '💯⚖️', 'I rest my case.': '💼🏁',
  // u36
  "It's the thing you use to...": '🧰❔', "It's a kind of...": '🍇🍎', "It's like a... but...": '🦓🐴', 'the opposite of': '🔥🧊', "It's a place where...": '📍🗺️', "It's someone who...": '👤❔', "What's the word for...?": '🔤❔', "It's on the tip of my tongue.": '👅💭',
  'In other words,': '🔄🗣️', 'to put it simply': '💬👌', 'Let me put it another way.': '🔀🗣️', 'Does that make sense?': '🧩❓', 'Are you with me?': '👣❓', "So what you're saying is...": '👂🔁', 'If I understand correctly,': '💡✔️', "Correct me if I'm wrong, but...": '✏️🙋',
  'the elephant in the room': '🐘🛋️', 'beat around the bush': '🌿🔄', 'the ball is in your court': '🎾👉', 'read the room': '👀👥', 'cut corners': '✂️📐', 'a blessing in disguise': '🌧️🌈', 'once in a blue moon': '🔵🌕', 'speak of the devil': '😈🚪',
  'On the surface,': '🌊👀', 'At its core,': '🫀🎬', 'The message is that...': '💌🎬', 'It made me think about...': '🎬💭', 'stuck with me': '🧠📌', relatable: '🙋🪞', bittersweet: '🍫🍋', "That's the word!": '🎯🔤',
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
  // u5–u8 sentences: irregular plurals and -ing forms (strip() only folds -s / -es / -ies back to the word)
  men: '🧔🧔', women: '👱‍♀️👱‍♀️', children: '🧒🧒', people: '🧍🧍', family: '👨‍👩‍👧', love: '😍', buy: '🛍️', hotel: '🏨', phuket: '🏝️',
  working: '💼', waiting: '⏳', raining: '🌧️', 'looking for': '🔍', 'listening to': '🎧', talking: '👄', calling: '📞', wearing: '🧥',
  writing: '✍️', 'taking a photo': '📸', swimming: '🏊', chatting: '💬', running: '🏃', sitting: '🧘', dancing: '💃', coming: '🔜',
  sleeping: '😴', staying: '🧳', going: '🚶', driving: '🚘', leaving: '💨', cooking: '🧑‍🍳', drinking: '🥤',
  // u9–u12 sentences (regular -ed forms fold back in base())
  mall: '🏬', shopping: '🛍️', born: '🐣', weather: '⛅', nice: '😀', test: '📃', 'air conditioner': '❄️',
  // u13–u20 sentences
  cheaper: '🏷️', cheapest: '🏷️', bigger: '🐘', taller: '🦒', tallest: '🦒', faster: '🐆', younger: '🐥', youngest: '🐥',
  heavier: '🪨', longer: '🐍', longest: '🐍', stronger: '🦾', shorter: '🌱', hotter: '🔥', older: '👴', oldest: '👴',
  higher: '⬆️', highest: '⛰️', lighter: '🪶', smaller: '🐜', easier: '🍰', gonna: '🛤️', 'going to': '🛤️', think: '😶‍🌫️',
  'pick me up': '🚙', marry: '💍', japanese: '🇯🇵', japan: '🇯🇵', cloud: '☁️', robot: '🤖', team: '👥', cake: '🍰',
  brother: '👦', dad: '👨', mom: '👩', box: '📦', city: '🏙️', town: '🏘️', minute: '⏱️', silver: '🥈',
  black: '⚫', curry: '🍛', pork: '🐖', 'orange juice': '🧃', 'mango sticky rice': '🥭', vegetarian: '🥗', everest: '🏔️', clouds: '☁️',
  sushi: '🍣', osaka: '🏯', korean: '🇰🇷', passport: '🪪', gift: '🎁', angry: '😠', died: '🔋❌', 'park here': '🅿️',
  joking: '😜', 'tom yum': '🍤', spicy: '🌶️', friday: '5️⃣', iced: '🧋', 'say so': '🤷‍♂️',
  // u21–u24 sentences
  suitcase: '🧳', luggage: '🧳', plane: '✈️', photo: '📸', picture: '🖼️', interview: '🎙️', presentation: '📊', promotion: '📈',
  actor: '🎭', password: '🔑', marketing: '📣', midnight: '🕛', london: '🇬🇧', 'good luck': '🍀', slow: '🐌', tag: '🏷️',
  red: '🔴', send: '📤', someone: '🧍', far: '🛣️', friendly: '😊', 'working on': '🧑‍💻', 'on your left': '👈🏪', 'reservation under': '🏨📝📛',
  problem: '❗', tokyo: '🗼', crash: '💥', walking: '👣', watching: '👀', reading: '📖', washing: '🧼', listening: '👂',
  cartoon: '📺', kid: '🧒', hair: '💇', shy: '🙈', street: '🛣️', pizza: '🍕', cinema: '🎦', thursday: '4️⃣',
  'old man': '👴', hate: '😤', traveling: '🧳', question: '❓',
  // u25–u28 sentences
  makes: '🔨', 'come on time': '🔜🚅', 'ran out of': '⛽🚫', 'found out': '🔎❗', 'gave up': '🏳️😞', 'broke up': '💑💔', 'went wrong': '⚙️💥', 'got over': '💔🩹',
  'looking forward to': '🤩📅', 'figure it out': '🧩💡', 'mess it up': '🤦💥', 'sort it out': '🗂️✅', spider: '🕷️', demo: '🖥️', client: '🧑‍💼', file: '📁',
  report: '📄', scary: '👻', game: '🕹️', perfect: '💯', complicated: '🧶', breath: '🌬️', time: '⌚', asked: '⁉️',
  missed: '🥲', taxi: '🚕', bike: '🚲', job: '💼', fault: '⚠️', safe: '🛟', wish: '🌠', exam: '📝',
  leg: '🦵', arm: '💪', stage: '🎭', news: '📰', honest: '😇', honesty: '😇', nervous: '😬', 'second interview': '🎙️2️⃣',
  prepared: '📋', ceremony: '⛪', 'he was like': '🎭💬', 'she was like': '🎭💬',
  // u29–u32 sentences
  realize: '💡', plans: '🗓️', care: '💗', favor: '🙏', proud: '🥹', son: '👦', landlord: '🏠🔑', puppy: '🐶',
  jazz: '🎷', font: '🔤', allergic: '🤧', pets: '🐾', strict: '📏', crying: '😭', canceled: '❌', camping: '🏕️',
  lie: '🤥', complain: '😤', checking: '🔍', check: '🔍', woke: '🐓', missing: '🥲', eating: '😋', told: '🗣️',
  need: '🙏', life: '🌱', change: '🔄', losing: '😵‍💫', week: '📅', huge: '🦕', risky: '⚠️', snacks: '🍪',
  chef: '👨‍🍳', thief: '🦹', letter: '✉️', father: '👨‍👧', iceland: '🇮🇸', director: '🎬', scariest: '👻', novel: '📕',
  singapore: '🇸🇬', startup: '🚀', salary: '💰', 'team lead': '🧑‍💼', apologize: '🙇', joke: '🃏', interest: '💹', season: '📺',
  episode: '📺', 'taxi driver': '🚕🧑', 'sci-fi': '👽', acting: '🎭', spoilers: '🤐', credits: '📜', mind: '🧠',
  // u33–u36 sentences
  'flat land': '🏜️', 'sorted it out': '🗂️✅', 'mobile phone': '🇬🇧📱', fish: '🐟', 'fish and chips': '🐟🍟', kettle: '🫖', underwear: '🩲', fancy: '🥺',
  'last slice': '🍕', 'pulling your leg': '🦵😜', 'messing with you': '😉🃏', 'take it personally': '🙂🫶', 'could have gone better': '📉😬', 'mean it like that': '🙅💬', 'had it not been': '⏪🛟', 'should you change your': '🔀💭',
  'should you have any': '🛎️❓', 'do not hesitate to': '📩🙂', signed: '✍️', 'it is an honor': '🎖️🙇', festival: '🎪', 'have yet to comment': '🤐⏳', 'investigation is under way': '🔎⏳', denied: '🙅‍♂️',
  alleged: '🗞️❓', cow: '🐄', contract: '📄✍️', judge: '🧑‍⚖️', 'your honor': '🧑‍⚖️', witness: '👁️🧍', prosecution: '👨‍💼⚖️', plead: '⚖️🗣️',
  'not guilty': '😇⚖️', pumpkin: '🎃', goat: '🐐', "it's like a": '🦓🐴', 'a kind of': '🍇🍎', 'thing you use to': '🧰❔', 'a place where': '📍🗺️', 'the word for': '🔤❔',
  "what's the word": '🔤❔', 'tip of my tongue': '👅💭', 'put it another way': '🔀🗣️', 'elephant in the room': '🐘🛋️', 'in your court': '🎾👉', 'in their court': '🎾👉', 'beating around the bush': '🌿🔄', 'blue moon': '🔵🌕',
  'made me think': '🎬💭', 'correct me if': '✏️🙋', sad: '😢', horse: '🐴', zebra: '🦓', pipes: '🪠', noodles: '🍜', 'noodle shop': '🍜🏪',
  'fast food': '🍔', safety: '🦺', illness: '🤒',
};

const key = (s) => words(s).join(' ');
const MAP = new Map([...Object.entries(EXTRA), ...Object.entries(PIC)].map(([k, v]) => [key(k), v]));
const KNOWN = new Set([...MAP.keys()].flatMap((k) => k.split(' ')));
// too common to picture inside a sentence; "do/does" in questions and don't is a helper, not "ทำ"
const QUIET = new Set(['in', 'on', 'at', 'do']);

// drinks → drink, goes → go, studies → study, has → have; worked → work, lived → live, studied → study, stopped → stop
const base = (w) => (w === 'has' ? 'have' : w === 'saw' ? 'see' // the past of see, not the tool
  : KNOWN.has(w) ? w // a known word stays itself: "used" (used to) must not become "us"
  : w.length > 3 && [w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''),
    w.replace(/ied$/, 'y'), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/(.)\1ed$/, '$1')].find((b) => b !== w && KNOWN.has(b))) || w;

// "just" pictures เพิ่ง (🆕) only next to a past action: "I've just eaten", "I just ate", "He's just left".
// Otherwise it means แค่ ("I'm just tired", "just call me") and gets no picture, like "only".
const PAST = new Set('ate eaten gone went left lost fell fallen done got gotten saw seen came made told said met heard found bought sent gave given took taken woke woken had been began begun brought caught won paid sold broke broken wrote written spoke spoken forgot forgotten'.split(' '));
const justRecent = (raw, i) => !(raw[i - 1] === 'have' && ['should', 'could', 'would', 'might', 'must'].includes(raw[i - 2])) // "should have just gone" = แค่
  && (['have', 'has', 'had'].includes(raw[i - 1])
    || ((PAST.has(raw[i + 1]) || /ed$/.test(raw[i + 1] || '')) && !['am', 'are', 'was', 'were', 'be'].includes(raw[i - 1])));

// "She drinks tea." → "👩 🥤 🍵" (English word order, longest phrase first)
export function strip(en) {
  const raw = words(en), w = raw.map(base), out = [];
  for (let i = 0; i < w.length;) {
    let n = Math.min(4, w.length - i);
    while (n > 1 && !MAP.has(w.slice(i, i + n).join(' '))) n--;
    const p = MAP.get(w.slice(i, i + n).join(' '));
    if (p && !(n === 1 && (QUIET.has(w[i]) || (w[i] === 'just' && !justRecent(raw, i))))) out.push(p);
    i += n;
  }
  return out.join(' ');
}
