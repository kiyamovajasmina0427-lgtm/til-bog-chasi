/* Til Bog'chasi — bog'cha yoshidagi bolalar uchun ingliz tili platformasi */
'use strict';

/* ================= LUG'AT: [o'zbekcha, inglizcha, rasm] ================= */
const DEFAULT_TOPICS = [
  { id:'animals', uz:"Hayvonlar", en:'Animals', icon:'🐶', color:'#ff9f43', words:[
    ['mushuk','cat','🐱'],['it','dog','🐶'],['sigir','cow','🐮'],['ot','horse','🐴'],
    ["qo'y",'sheep','🐑'],['tovuq','chicken','🐔'],['baliq','fish','🐟'],['quyon','rabbit','🐰']]},
  { id:'fruits', uz:"Mevalar", en:'Fruits', icon:'🍎', color:'#ff6b6b', words:[
    ['olma','apple','🍎'],['banan','banana','🍌'],['uzum','grapes','🍇'],['tarvuz','watermelon','🍉'],
    ['nok','pear','🍐'],['limon','lemon','🍋'],['qulupnay','strawberry','🍓'],['shaftoli','peach','🍑']]},
  { id:'veggies', uz:"Sabzavotlar", en:'Vegetables', icon:'🥕', color:'#38c172', words:[
    ['sabzi','carrot','🥕'],['pomidor','tomato','🍅'],['kartoshka','potato','🥔'],['bodring','cucumber','🥒'],
    ["makkajo'xori",'corn','🌽'],['piyoz','onion','🧅'],['baqlajon','eggplant','🍆'],['qalampir','pepper','🌶️']]},
  { id:'colors', uz:"Ranglar", en:'Colors', icon:'🎨', color:'#9b6dff', words:[
    ['qizil','red','🔴'],['sariq','yellow','🟡'],["ko'k",'blue','🔵'],['yashil','green','🟢'],
    ["to'q sariq",'orange','🟠'],['binafsha','purple','🟣'],['jigarrang','brown','🟤'],['oq','white','⚪']]},
  { id:'numbers', uz:"Sonlar", en:'Numbers', icon:'🔢', color:'#4dabf7', words:[
    ['bir','one','1️⃣'],['ikki','two','2️⃣'],['uch','three','3️⃣'],["to'rt",'four','4️⃣'],
    ['besh','five','5️⃣'],['olti','six','6️⃣'],['yetti','seven','7️⃣'],['sakkiz','eight','8️⃣']]},
  { id:'family', uz:"Oila", en:'Family', icon:'👨‍👩‍👧', color:'#ff6fa5', words:[
    ['ona','mother','👩'],['ota','father','👨'],['buvi','grandmother','👵'],['bobo','grandfather','👴'],
    ["o'g'il bola",'boy','👦'],['qiz bola','girl','👧'],['chaqaloq','baby','👶'],['oila','family','👨‍👩‍👧']]},
  { id:'transport', uz:"Transport", en:'Transport', icon:'🚗', color:'#20c4cb', words:[
    ['mashina','car','🚗'],['avtobus','bus','🚌'],['samolyot','plane','✈️'],['poyezd','train','🚆'],
    ['velosiped','bicycle','🚲'],['kema','ship','🚢'],['vertolyot','helicopter','🚁'],['raketa','rocket','🚀']]},
  { id:'body', uz:"Tana a'zolari", en:'Body', icon:'🖐️', color:'#f59f00', words:[
    ["ko'z",'eye','👁️'],['quloq','ear','👂'],['burun','nose','👃'],["og'iz",'mouth','👄'],
    ["qo'l",'hand','✋'],['oyoq','foot','🦶'],['tish','tooth','🦷'],['til','tongue','👅']]},
  { id:'clothes', uz:"Kiyimlar", en:'Clothes', icon:'👕', color:'#e64980', words:[
    ["ko'ylak",'dress','👗'],['shim','pants','👖'],['futbolka','t-shirt','👕'],['poyabzal','shoes','👟'],
    ['kepka','cap','🧢'],['paypoq','socks','🧦'],["ko'zoynak",'glasses','👓'],['palto','coat','🧥']]},
  { id:'food', uz:"Ovqatlar", en:'Food', icon:'🍞', color:'#d9822b', words:[
    ['non','bread','🍞'],['sut','milk','🥛'],['pishloq','cheese','🧀'],['tuxum','egg','🥚'],
    ['guruch','rice','🍚'],["go'sht",'meat','🥩'],['tort','cake','🍰'],['muzqaymoq','ice cream','🍦']]},
  { id:'weather', uz:"Ob-havo", en:'Weather', icon:'🌦️', color:'#3b9ae1', words:[
    ['quyosh','sun','☀️'],["yomg'ir",'rain','🌧️'],['qor','snow','❄️'],['bulut','cloud','☁️'],
    ['shamol','wind','💨'],['kamalak','rainbow','🌈'],['chaqmoq','lightning','⚡'],['oy','moon','🌙']]},
  { id:'school', uz:"Maktab", en:'School', icon:'🎒', color:'#7950f2', words:[
    ['kitob','book','📚'],['qalam','pencil','✏️'],['qaychi','scissors','✂️'],['sumka','bag','🎒'],
    ['soat','clock','⏰'],['maktab','school','🏫'],['chizg\'ich','ruler','📏'],['globus','globe','🌍']]},
  { id:'toys', uz:"O'yinchoqlar", en:'Toys', icon:'🧸', color:'#f06595', words:[
    ["to'p",'ball','⚽'],['ayiqcha','teddy bear','🧸'],['robot','robot','🤖'],['masxaraboz','clown','🤡'],
    ['baraban','drum','🥁'],['gitara','guitar','🎸'],['pazl','puzzle','🧩'],['shar','balloon','🎈']]},
  { id:'home', uz:"Uy", en:'Home', icon:'🏠', color:'#2f9e8f', words:[
    ['uy','house','🏠'],['eshik','door','🚪'],['vanna','bath','🛁'],['karavot','bed','🛏️'],
    ['stul','chair','🪑'],['televizor','TV','📺'],['kalit','key','🔑'],['chiroq','lamp','💡']]},
  { id:'jobs', uz:"Kasblar", en:'Jobs', icon:'👩‍⚕️', color:'#e8590c', words:[
    ['shifokor','doctor','🧑‍⚕️'],["o'qituvchi",'teacher','🧑‍🏫'],['oshpaz','cook','🧑‍🍳'],['uchuvchi','pilot','🧑‍✈️'],
    ["o't o'chiruvchi",'firefighter','🧑‍🚒'],['politsiyachi','police','👮'],['dehqon','farmer','🧑‍🌾'],['rassom','artist','🧑‍🎨']]},
  { id:'nature', uz:"Tabiat", en:'Nature', icon:'🌳', color:'#37b24d', words:[
    ['daraxt','tree','🌳'],['gul','flower','🌸'],["tog'",'mountain','⛰️'],['dengiz','sea','🌊'],
    ['yulduz','star','⭐'],['olov','fire','🔥'],['barg','leaf','🍃'],['qum','sand','🏖️']]},
];
let TOPICS = JSON.parse(JSON.stringify(DEFAULT_TOPICS));
const COLORS = ['#ff6fa5','#ff9f43','#4dabf7','#9b6dff','#38c172','#f59f00'];

/* ================= HOLAT (brauzerda saqlanadi) ================= */
const $ = s => document.querySelector(s);
const app = $('#app');
let S = {};
try { S = JSON.parse(localStorage.getItem('tilbola') || '{}'); } catch (e) { S = {}; }
S.learned = S.learned || {}; S.stars = S.stars || 0;
if (/[?&]demo/.test(location.search)) { TOPICS.slice(0,5).forEach(t => S.learned[t.id] = true); S.stars = Math.max(S.stars, 27); }
function save() { try { localStorage.setItem('tilbola', JSON.stringify(S)); } catch (e) {} showStars(); }
function showStars(pop) { const el = $('#stars'); el.textContent = S.stars; if (pop) { const b = el.parentElement; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
function addStars(n) { S.stars += n; save(); showStars(true); }
const topic = id => TOPICS.find(t => t.id === id);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Ovoz: voice.js ichida (kompyuter ovozi) */

/* ================= KONFETTI ================= */
function confetti(n = 30) {
  const box = $('#confetti'); const em = ['⭐','🎉','🎈','✨','💖','🌟','🍭'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = em[Math.random() * em.length | 0];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
    s.style.fontSize = 22 + Math.random() * 26 + 'px';
    box.appendChild(s); setTimeout(() => s.remove(), 4000);
  }
}

/* ================= MARSHRUT ================= */
let cleanup = () => {}; let routeId = 0;
const later = (fn, ms) => { const r = routeId; setTimeout(() => { if (r === routeId) fn(); }, ms); };
window.addEventListener('hashchange', route);
function go(h) { location.hash = h; }
function route() {
  routeId++; cleanup(); cleanup = () => {};
  stopSpeech();
  const [, view, id, id2] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0);
  const t = id && topic(id);
  switch (view) {
    case 'learn':  return t ? learnView(t) : topicList('learn');
    case 'song':   return t ? songView(t) : go('#/');
    case 'write':  return t ? writeView(t) : topicList('write');
    case 'game':   return !id ? gameHub() : !id2 ? gameTopics(id) : runGame(id, id2);
    case 'lessons': return lessonsView();
    case 'books':   return booksView();
    case 'teacher': return teacherView();
    default:       return homeView();
  }
}

/* ================= BOSH SAHIFA ================= */
const MENU = [
  { id:'learn',   n:1, href:'#/learn',   bg:'bg1', ic:'📚', t:'Yodlaymiz',    s:'Rasm ko\x27r, so\x27zni eshit<br>va qo\x27shiq ayt' },
  { id:'write',   n:2, href:'#/write',   bg:'bg2', ic:'✏️', t:'Yozamiz',      s:'Inglizcha so\x27zning<br>o\x27zbekchasini yoz' },
  { id:'game',    n:3, href:'#/game',    bg:'bg3', ic:'🎮', t:'O\x27ynaymiz',   s:'5 xil qiziqarli o\x27yin' },
  { id:'lessons', n:4, href:'#/lessons', bg:'bg4', ic:'🎬', t:'Video darslar', s:'Qiziqarli videolarni<br>tomosha qil' },
  { id:'books',   n:5, href:'#/books',   bg:'bg5', ic:'📖', t:'Darsliklar',   s:'Kitob va mashqlarni<br>och' },
];
function homeView() {
  app.innerHTML = `
  <section class="hero">
    <div class="mascot-row">
      <div class="mascot" id="mascot" title="Bos meni!">🦉</div>
      <div class="speech" id="speech">Salom, do'stim! 👋</div>
    </div>
    <h1 class="title"><span>Ingliz</span> <span>tilini</span> <span>o'ynab</span> <span>o'rganamiz!</span></h1>
    <p class="sub">Rasmlarni ko'r, so'zlarni eshit, qo'shiq ayt va o'yna! 🎶</p>
    <div class="menu">${MENU.filter(m => !(S.hidden||{})[m.id]).map(m => `<a class="big-btn ${m.bg}" href="${m.href}"><span class="num">${m.n}</span><span class="ic">${m.ic}</span><b>${m.t}</b><small>${m.s}</small></a>`).join('')}
    </div>
    <a class="teacher-link" href="#/teacher">👩‍🏫 O'qituvchi / ota-ona</a>
  </section>`;
  const phrases = ['Salom, do\'stim! 👋', 'Hello! 👋', 'Keling, o\'ynaymiz! 🎈', "Let's learn! ⭐", 'Barakalla! 🌟'];
  let i = 0; const sp = $('#speech');
  const tm = setInterval(() => { i = (i + 1) % phrases.length; sp.textContent = phrases[i]; }, 3000);
  cleanup = () => clearInterval(tm);
  $('#mascot').onclick = () => { say('Hello! Let us learn English!'); confetti(14); };
}

/* ================= MAVZULAR RO'YXATI ================= */
function topicList(mode) {
  const meta = {
    learn: { h: "📚 Yodlaymiz", s: "Mavzuni tanla va yangi so'zlarni o'rgan" },
    write: { h: "✏️ Yozamiz", s: "Mavzuni tanla va tarjimasini yoz" },
    game:  { h: "🎮 O'ynaymiz", s: "Mavzuni tanla va o'yna" },
  }[mode];
  const learnedCount = TOPICS.filter(t => S.learned[t.id]).length;
  let html = `<a class="back" href="#/">⬅ Bosh sahifa</a><h2>${meta.h}</h2><p class="sub">${meta.s}</p>`;
  if (mode !== 'learn' && !learnedCount)
    html += `<div class="notice">Avval <a href="#/learn">“Yodlaymiz”</a> bo'limida so'zlarni o'rgansang, o'yin osonroq bo'ladi 😊</div>`;
  html += '<div class="topics">' + TOPICS.filter(t => t.words.length).map((t, i) => {
    const ok = !!S.learned[t.id];
    const locked = false;
    const href = locked ? '#/learn/' + t.id : `#/${mode}/${t.id}`;
    return `<a class="topic ${locked ? 'locked' : ''}" style="--c:${t.color};--i:${i}" href="${href}">
      <span class="badge">${locked ? '🔒' : ok ? '✅' : ''}</span>
      <span class="ic">${t.icon}</span><b>${t.uz}</b><small>${t.en} · ${t.words.length} ta so'z</small></a>`;
  }).join('') + '</div>';
  app.innerHTML = html;
}

/* ================= 1) YODLASH ================= */
function learnView(t) {
  let i = 0; const seen = new Set();
  const draw = () => {
    const w = t.words[i]; seen.add(i);
    app.innerHTML = `
    <a class="back" href="#/learn">⬅ Mavzular</a>
    <h2>${t.icon} ${t.uz}</h2>
    <div class="dots">${t.words.map((_, k) => `<i class="${k === i ? 'cur' : seen.has(k) ? 'on' : ''}"></i>`).join('')}</div>
    <div class="card">
      <div class="pic" id="pic">${pic(w)}</div>
      <div class="en">${w[1]}</div>
      <div class="uz">${w[0]}</div>
      <div class="row">
        <button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''}>⬅</button>
        <button class="btn speaker" id="spk" title="Eshitish">🔊</button>
        <button class="btn" id="next">${i === t.words.length - 1 ? 'Tayyor! 🎉' : 'Keyingi ➡'}</button>
      </div>
    </div>`;
    const talk = () => say(w[1]);
    $('#spk').onclick = talk; $('#pic').onclick = talk;
    $('#prev').onclick = () => { i--; draw(); };
    $('#next').onclick = () => {
      if (i < t.words.length - 1) { i++; draw(); }
      else { const first = !S.learned[t.id]; S.learned[t.id] = true; if (first) S.stars += 5; save(); showStars(true); confetti(40); go('#/song/' + t.id); }
    };
    setTimeout(talk, 250);
  };
  draw();
}

/* ================= QO'SHIQ-VIDEO ================= */
function songView(t) {
  app.innerHTML = `
  <a class="back" href="#/learn">⬅ Mavzular</a>
  <h2>🎶 ${t.uz} qo'shig'i</h2>
  <p class="sub">Barcha so'zlarni birga takrorlaymiz!</p>
  <div class="stage" id="stage"><div class="rays"></div>
    <div class="stage-in" id="stage-in"><div class="pic">🎤</div><div class="lyric">Tayyormisan?</div><div class="lyric-uz">▶ tugmasini bos</div></div>
  </div>
  <div class="progress"><i id="bar"></i></div>
  <div class="chips">${t.words.map((w, k) => `<span class="chip" id="chip${k}">${pic(w)} ${w[1]}</span>`).join('')}</div>
  <div class="row"><button class="btn" id="play">▶ Boshlash</button><a class="btn blue" href="#/write/${t.id}">✏️ Yozamiz</a><a class="btn pink" href="#/game">🎮 O'ynaymiz</a></div>`;

  const stage = $('#stage'), inner = $('#stage-in'), bar = $('#bar');
  let token = 0, ac = null, melody = null;
  const notes = [262, 330, 392, 330, 440, 392, 330, 294];
  const startMusic = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); let n = 0;
      melody = setInterval(() => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'triangle'; o.frequency.value = notes[n++ % notes.length];
        g.gain.setValueAtTime(.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .35);
        o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .4);
      }, 420);
    } catch (e) {}
  };
  const stopMusic = () => { clearInterval(melody); };
  const notesFx = setInterval(() => {
    const n = document.createElement('div'); n.className = 'note'; n.textContent = ['🎵', '🎶', '⭐'][Math.random() * 3 | 0];
    n.style.left = Math.random() * 90 + '%'; n.style.bottom = '0'; stage.appendChild(n); setTimeout(() => n.remove(), 4000);
  }, 500);
  cleanup = () => { token++; stopMusic(); clearInterval(notesFx); if (ac) { try { ac.close(); } catch (e) {} } };

  $('#play').onclick = async () => {
    const my = ++token; const btn = $('#play'); btn.disabled = true; btn.textContent = '🎵 Qo\'shiq aytilmoqda…';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
    stopMusic(); startMusic();
    const total = t.words.length + 1;
    for (let k = 0; k < t.words.length; k++) {
      if (my !== token) return;
      const w = t.words[k];
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); $('#chip' + k).classList.add('on');
      inner.innerHTML = `<div class="pic">${pic(w)}</div><div class="lyric">${w[1]}, ${w[1]}, ${w[1]}!</div><div class="lyric-uz">${w[0]}</div>`;
      bar.style.width = (k / total * 100) + '%';
      await speak(w[1], .75); if (my !== token) return; await sleep(150);
      await speak(w[1], .75); if (my !== token) return; await sleep(150);
      await speak(w[1], .75); if (my !== token) return; await sleep(250);
    }
    // yakuniy xor: hamma so'zlar birga
    inner.innerHTML = `<div class="lyric">Hammasini birga! 🎉</div><div class="pic" style="font-size:min(10vw,60px);animation:none">${t.words.map(w => pic(w)).join(' ')}</div>`;
    for (let k = 0; k < t.words.length; k++) {
      if (my !== token) return;
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); $('#chip' + k).classList.add('on');
      await speak(t.words[k][1], .9);
    }
    if (my !== token) return;
    stopMusic(); bar.style.width = '100%';
    inner.innerHTML = `<div class="pic">🏆</div><div class="lyric">Barakalla!</div><div class="lyric-uz">Qo'shiq tugadi · +3 ⭐</div>`;
    addStars(3); confetti(50);
    btn.disabled = false; btn.textContent = '🔁 Yana bir marta';
  };
}

/* ================= 2) YOZAMIZ: inglizcha -> o'zbekcha ================= */
const norm = s => s.toLowerCase().replace(/[ʻʼ’‘`´']/g, "'").replace(/\s+/g, ' ').trim();
function writeView(t) {
  const words = shuffle(t.words); let i = 0, tries = 0, score = 0;
  const draw = () => {
    if (i >= words.length) return finish();
    const w = words[i]; tries = 0;
    app.innerHTML = `
    <a class="back" href="#/write">⬅ Mavzular</a>
    <h2>${t.icon} ${t.uz}</h2>
    <p class="sub">Savol ${i + 1} / ${words.length}</p>
    <div class="card">
      <div class="q-en">${w[1]} <button class="btn speaker" id="spk" style="width:54px;height:54px;font-size:26px;vertical-align:middle">🔊</button></div>
      <div class="slots" id="slots">${[...w[0]].map(ch => ch === ' ' ? '<span class="gap"></span>' : ch === "'" ? '<span style="width:14px;border-color:transparent">\'</span>' : '<span></span>').join('')}</div>
      <input class="answer" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="O'zbekchasini yoz…">
      <div class="feedback" id="fb"></div>
      <div class="row"><button class="btn" id="chk">Tekshir ✔</button></div>
    </div>`;
    const inp = $('#ans'), fb = $('#fb'); inp.focus();
    $('#spk').onclick = () => say(w[1]); setTimeout(() => say(w[1]), 200);
    const check = () => {
      const v = norm(inp.value); if (!v) return;
      if (v === norm(w[0])) {
        inp.classList.add('right'); fb.className = 'feedback ok'; fb.textContent = 'Barakalla! 🌟';
        if (tries === 0) { score++; addStars(1); } confetti(18); say(w[1]);
        $('#chk').disabled = true; inp.disabled = true; later(() => { i++; draw(); }, 1400);
      } else {
        tries++; inp.classList.remove('wrong'); void inp.offsetWidth; inp.classList.add('wrong');
        fb.className = 'feedback no';
        if (tries >= 3) { fb.textContent = `To'g'ri javob: ${w[0]}`; inp.value = ''; $('#chk').disabled = true; inp.disabled = true; later(() => { i++; draw(); }, 2200); }
        else fb.textContent = tries === 1 ? 'Yana urinib ko\'r! 💪' : `Maslahat: “${w[0][0]}” harfidan boshlanadi 😉`;
      }
    };
    $('#chk').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  };
  const finish = () => {
    confetti(60);
    app.innerHTML = `<div class="card finish"><div class="big">🏆</div><h2>Zo'r! ${score} / ${words.length}</h2><p class="sub">Birinchi urinishda to'g'ri yozganing uchun ⭐ oldin!</p>
      <div class="row"><button class="btn" id="again">🔁 Yana</button><a class="btn blue" href="#/write">Mavzular</a><a class="btn pink" href="#/game">🎮 O'ynaymiz</a></div></div>`;
    $('#again').onclick = () => writeView(t);
  };
  draw();
}

/* ================= BOSHLASH ================= */
loadData().then(() => { showStars(); route(); });
