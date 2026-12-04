/* O'yinlar: 10 xil o'yin */
'use strict';

const GAMES = [
  { id: 'orbit',   icon: '🪐', name: "Aylanma so'zlar", desc: "So'zlar aylanib turadi, to'g'risini bos", bg: 'bg1' },
  { id: 'listen',  icon: '👂', name: "Eshit va top",    desc: "So'zni eshit, to'g'ri rasmni top",       bg: 'bg2' },
  { id: 'memory',  icon: '🧠', name: "Xotira",          desc: "Rasm va so'z juftini top",              bg: 'bg3' },
  { id: 'balloon', icon: '🎈', name: "Sharlarni yor",   desc: "To'g'ri so'zli sharni yor",             bg: 'bg4' },
  { id: 'spell',   icon: '🔤', name: "Harflarni ter",   desc: "Harflardan inglizcha so'z yasa",        bg: 'bg5' },
  { id:'treasure', icon:'💎', name:"Xazina izlash", desc:"Tarjimani top va sandiqni och!", bg:'bg1' },
  { id:'train', icon:'🚂', name:"So‘zlar poyezdi", desc:"Juftlarni vagonlarga joyla", bg:'bg2' },
  { id:'rocket', icon:'🚀', name:"Kosmik sayohat", desc:"To‘g‘ri javob bilan sayyoraga yetib bor", bg:'bg3' },
  { id:'detective', icon:'🔎', name:"Yo‘qolgan harf", desc:"So‘z ichidagi yashirin harfni top", bg:'bg4' },
  { id:'garden', icon:'🌻', name:"Sehrli bog‘", desc:"Rasm va so‘zlarni topib gul o‘stir", bg:'bg5' },
];
const gameById = id => GAMES.find(g => g.id === id);
const allWords = () => TOPICS.flatMap(t => t.words);
const gameTopic = id => id === 'mix'
  ? { id: 'mix', uz: 'Aralash', en: 'Mix', icon: '🎲', color: '#7b5cff', words: shuffle(allWords()).slice(0, 8) }
  : topic(id);
const distract = (t, w, n) => {
  const pool = t.words.length > n ? t.words : allWords();
  return shuffle(pool.filter(x => x[1] !== w[1])).slice(0, n);
};

function gameHub() {
  app.innerHTML = `<a class="back" href="#/">⬅ Bosh sahifa</a><h2>🎮 O'ynaymiz</h2><p class="sub">O'yinni tanla!</p>
  <div class="menu">${GAMES.map((g, i) => `<a class="big-btn ${g.bg}" href="#/game/${g.id}" style="animation-delay:${-i * .7}s"><span class="ic">${g.icon}</span><b>${g.name}</b><small>${g.desc}</small></a>`).join('')}</div>`;
}

function gameTopics(gid) {
  const g = gameById(gid); if (!g) return go('#/game');
  const list = [{ id: 'mix', uz: 'Aralash', en: 'Hamma mavzudan', icon: '🎲', color: '#7b5cff' }, ...TOPICS.filter(t => t.words.length)];
  app.innerHTML = `<a class="back" href="#/game">⬅ O'yinlar</a><h2>${g.icon} ${g.name}</h2><p class="sub">Mavzuni tanla</p>
  <div class="topics">${list.map((t, i) => `<a class="topic" style="--c:${t.color};--i:${i}" href="#/game/${gid}/${t.id}">
    <span class="badge">${S.learned[t.id] ? '✅' : ''}</span><span class="ic">${t.icon}</span><b>${t.uz}</b><small>${t.en}</small></a>`).join('')}</div>`;
}

function runGame(gid, tid) {
  const t = gameTopic(tid); const g = gameById(gid);
  if (!t || !g) return go('#/game');
  ({ orbit: orbitGame, listen: listenGame, memory: memoryGame, balloon: balloonGame, spell: spellGame, treasure: adventureGame, train: trainGame, rocket: adventureGame, detective: detectiveGame, garden: adventureGame }[gid])(t, g);
}

function head(g, t, extra = '') {
  return `<a class="back" href="#/game/${g.id}">⬅ Mavzular</a><h2>${g.icon} ${t.icon} ${t.uz}</h2>${extra}`;
}
function finishScreen(g, t, score, total, bonus, again) {
  confetti(70); const full = score >= total; if (full && bonus) addStars(bonus);
  app.innerHTML = `<div class="card finish"><div class="big">${full ? '🏆' : '🌟'}</div><h2>${score} / ${total}</h2>
    <p class="sub">${full ? `Ajoyib! Hammasi to'g'ri!${bonus ? ` +${bonus} ⭐` : ''}` : "Barakalla! Yana o'ynab ko'ramizmi?"}</p>
    <div class="row"><button class="btn" id="again">🔁 Yana</button><a class="btn blue" href="#/game/${g.id}">Mavzular</a><a class="btn pink" href="#/game">Boshqa o'yin</a></div></div>`;
  $('#again').onclick = again;
}
function scoreLine(score, i, n) { return `<div class="score-line">⭐ ${score} &nbsp;·&nbsp; ${i + 1} / ${n}</div>`; }

/* ---------- 1) Aylanma so'zlar: so'zlar o'rtadagi so'z atrofida aylanadi ---------- */
function orbitGame(t, g) {
  const words = shuffle(t.words).slice(0, 8); let i = 0, score = 0, raf = 0;
  const draw = () => {
    cancelAnimationFrame(raf);
    if (i >= words.length) return finishScreen(g, t, score, words.length, 3, () => orbitGame(gameTopic(t.id), g));
    const w = words[i]; let mistakes = 0;
    const opts = shuffle([w, ...distract(t, w, 3)]);
    app.innerHTML = `${head(g, t, scoreLine(score, i, words.length))}<p class="sub">Bu so'z inglizcha qanday yoziladi? 🤔</p>
    <div class="arena" id="arena"><div class="ring"></div>
      <div class="center"><div class="pic">${pic(w)}</div><div class="uz">${w[0]}</div></div>
      ${opts.map((o, k) => `<button class="bubble ob" data-en="${o[1]}" style="--c:${COLORS[(k + i) % COLORS.length]}">${o[1]}</button>`).join('')}
    </div>`;
    const arena = $('#arena'), bs = [...document.querySelectorAll('.ob')];
    let ang = Math.random() * 6.28, last = performance.now(), paused = false;
    arena.onpointerenter = () => paused = true; arena.onpointerleave = () => paused = false;
    const step = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; if (!paused) ang += dt * .5;
      const R = arena.clientWidth * .36;
      bs.forEach((b, k) => { const a = ang + k * Math.PI / 2; b.style.transform = `translate(calc(-50% + ${Math.cos(a) * R}px), calc(-50% + ${Math.sin(a) * R}px))`; });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step); cleanup = () => cancelAnimationFrame(raf);
    bs.forEach(b => b.onclick = () => {
      if (b.dataset.en === w[1]) {
        b.classList.add('good'); bs.forEach(x => x.style.pointerEvents = 'none'); paused = true;
        if (!mistakes) { score++; addStars(1); } confetti(22); speak(w[1]);
        later(() => { i++; draw(); }, 1500);
      } else { mistakes++; b.classList.add('bad'); }
    });
  };
  draw();
}

/* ---------- 2) Eshit va top ---------- */
function listenGame(t, g) {
  const words = shuffle(t.words).slice(0, 8); let i = 0, score = 0;
  const draw = () => {
    if (i >= words.length) return finishScreen(g, t, score, words.length, 3, () => listenGame(gameTopic(t.id), g));
    const w = words[i]; let mistakes = 0;
    const opts = shuffle([w, ...distract(t, w, 3)]);
    app.innerHTML = `${head(g, t, scoreLine(score, i, words.length))}<p class="sub">So'zni eshit va rasmni top 👂</p>
    <div class="row" style="margin:0 0 14px;flex-direction:column"><button class="btn speaker" id="spk" style="width:110px;height:110px;font-size:56px">🔊</button><div class="feedback" id="cap" style="min-height:34px"></div></div>
    <div class="pgrid">${opts.map(o => `<button class="pcard" data-en="${o[1]}">${pic(o)}</button>`).join('')}</div>`;
    $('#spk').onclick = () => speak(w[1]);
    setTimeout(() => speak(w[1]), 300);
    voiceStatus(w[1]).then(s => { if (s === 'none' && $('#cap')) $('#cap').textContent = w[1]; });
    document.querySelectorAll('.pcard').forEach(b => b.onclick = () => {
      if (b.dataset.en === w[1]) {
        b.classList.add('good'); document.querySelectorAll('.pcard').forEach(x => x.style.pointerEvents = 'none');
        if (!mistakes) { score++; addStars(1); } confetti(22); $('#cap').textContent = `${w[1]} — ${w[0]}`; speak(w[1]);
        later(() => { i++; draw(); }, 1700);
      } else { mistakes++; b.classList.add('bad'); }
    });
  };
  draw();
}

/* ---------- 3) Xotira ---------- */
function memoryGame(t, g) {
  const pairs = shuffle(t.words).slice(0, 6);
  const cards = shuffle(pairs.flatMap((w, k) => [{ k, w, face: `<span class="mp">${pic(w)}</span>` }, { k, w, face: `<span class="mw">${w[1]}</span>` }]));
  let open = [], moves = 0, found = 0, lock = false;
  app.innerHTML = `${head(g, t, '<div class="score-line" id="mv">Yurishlar: 0</div>')}<p class="sub">Rasm va uning inglizcha so'zini top 🧠</p>
  <div class="mgrid">${cards.map((c, i) => `<button class="mcard" data-i="${i}"><span class="front">❓</span><span class="back">${c.face}</span></button>`).join('')}</div>`;
  document.querySelectorAll('.mcard').forEach(el => el.onclick = () => {
    const i = +el.dataset.i; if (lock || el.classList.contains('up') || el.classList.contains('done')) return;
    el.classList.add('up'); speak(cards[i].w[1]); open.push(i);
    if (open.length === 2) {
      moves++; $('#mv').textContent = 'Yurishlar: ' + moves; const [a, b] = open; open = [];
      const ea = document.querySelector(`.mcard[data-i="${a}"]`), eb = document.querySelector(`.mcard[data-i="${b}"]`);
      if (cards[a].k === cards[b].k) {
        ea.classList.add('done'); eb.classList.add('done'); found++; confetti(14);
        if (found === pairs.length) later(() => {
          const stars = moves <= pairs.length + 3 ? 3 : moves <= pairs.length * 2 ? 2 : 1; addStars(stars);
          confetti(70);
          app.innerHTML = `<div class="card finish"><div class="big">🏆</div><h2>${moves} ta yurishda topding!</h2><p class="sub">+${stars} ⭐</p>
            <div class="row"><button class="btn" id="again">🔁 Yana</button><a class="btn blue" href="#/game/${g.id}">Mavzular</a><a class="btn pink" href="#/game">Boshqa o'yin</a></div></div>`;
          $('#again').onclick = () => memoryGame(gameTopic(t.id), g);
        }, 900);
      } else { lock = true; setTimeout(() => { ea.classList.remove('up'); eb.classList.remove('up'); lock = false; }, 1100); }
    }
  });
}

/* ---------- 4) Sharlarni yor ---------- */
function balloonGame(t, g) {
  const words = shuffle(t.words).slice(0, 8); let i = 0, score = 0, raf = 0;
  const draw = () => {
    cancelAnimationFrame(raf);
    if (i >= words.length) return finishScreen(g, t, score, words.length, 3, () => balloonGame(gameTopic(t.id), g));
    const w = words[i]; let mistakes = 0;
    const opts = shuffle([w, ...distract(t, w, 3)]);
    app.innerHTML = `${head(g, t, scoreLine(score, i, words.length))}
    <div class="ask"><span class="pic">${pic(w)}</span><b>${w[0]}</b></div><p class="sub">To'g'ri so'zli sharni yor! 🎈</p>
    <div class="field" id="field">${opts.map((o, k) => `<button class="balloon-b" data-en="${o[1]}" style="--c:${COLORS[(k + i) % COLORS.length]}"><span>${o[1]}</span></button>`).join('')}</div>`;
    const field = $('#field'), bs = [...document.querySelectorAll('.balloon-b')];
    const st = bs.map((b, k) => ({ b, y: 80 + k * 110, sp: 38 + Math.random() * 22, dx: Math.random() * 20 - 10 }));
    let last = performance.now();
    const step = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; const H = field.clientHeight, W = field.clientWidth, lane = W / 4;
      st.forEach((s, k) => {
        s.y -= s.sp * dt; if (s.y < -110) { s.y = H + 20; s.sp = 38 + Math.random() * 22; }
        const x = lane * k + lane / 2 + Math.sin(now / 900 + k) * 14 + s.dx;
        s.b.style.transform = `translate(${x - s.b.offsetWidth / 2}px, ${s.y}px)`;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step); cleanup = () => cancelAnimationFrame(raf);
    bs.forEach(b => b.onclick = () => {
      if (b.dataset.en === w[1]) {
        b.classList.add('pop'); bs.forEach(x => x.style.pointerEvents = 'none');
        if (!mistakes) { score++; addStars(1); } confetti(22); speak(w[1]);
        later(() => { i++; draw(); }, 1400);
      } else { mistakes++; b.classList.add('bad'); }
    });
  };
  draw();
}

/* ---------- 5) Harflarni ter ---------- */
function spellGame(t, g) {
  const ok = w => /^[a-z]{2,9}$/i.test(w[1]);
  let pool = t.words.filter(ok); if (pool.length < 4) pool = allWords().filter(ok);
  const words = shuffle(pool).slice(0, 6); let i = 0, score = 0;
  const draw = () => {
    if (i >= words.length) return finishScreen(g, t, score, words.length, 3, () => spellGame(gameTopic(t.id), g));
    const w = words[i], en = w[1].toLowerCase(); let pos = 0, mistakes = 0;
    let letters = shuffle([...en]); if (letters.join('') === en && en.length > 1) letters = letters.reverse();
    app.innerHTML = `${head(g, t, scoreLine(score, i, words.length))}<p class="sub">Harflarni bosib so'z yasa ✍️</p>
    <div class="card"><div class="pic" style="font-size:min(30vw,130px);line-height:1.1">${pic(w)}</div><div class="uz" style="font-size:30px;font-weight:700;color:var(--pink)">${w[0]}</div>
      <div class="slots big" id="sl">${[...en].map(() => '<span></span>').join('')}</div>
      <div class="tiles" id="tl">${letters.map((c, k) => `<button class="tile" data-k="${k}" data-c="${c}">${c}</button>`).join('')}</div></div>`;
    const slots = [...document.querySelectorAll('#sl span')];
    document.querySelectorAll('.tile').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (b.dataset.c === en[pos]) {
        slots[pos].textContent = b.dataset.c; slots[pos].classList.add('in'); b.disabled = true; b.classList.add('used'); pos++;
        if (pos === en.length) {
          if (!mistakes) { score++; addStars(1); } confetti(26); speak(w[1]);
          later(() => { i++; draw(); }, 1700);
        }
      } else { mistakes++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
    });
  };
  draw();
}

/* Reinforcement adventures: all selected topic words remain in the question pool. */
function adventureGame(t,g) {
  const words=shuffle(t.words.filter(w=>w[0]&&w[1])).slice(0,10);
  let i=0,score=0;
  const draw=()=>{
    if(i>=words.length) return finishScreen(g,t,score,words.length,3,()=>adventureGame(gameTopic(t.id),g));
    const w=words[i], garden=g.id==='garden', rocket=g.id==='rocket';
    const opts=shuffle([w,...distract(t,w,3)]), target=opts.indexOf(w);
    let missed=false, locked=false;
    const progress=Array.from({length:words.length},(_,k)=> k<i ? (garden?'🌻':rocket?'⭐':'💎') : (garden?'🌱':rocket?'⚪':'🔒')).join(' ');
    app.innerHTML=head(g,t,scoreLine(score,i,words.length))+
      '<div class="card"><div class="sub">'+progress+'</div><div class="pic">'+(garden?pic(w):g.icon)+'</div><div class="en">'+escapePic(garden?w[0]:w[1])+'</div><p class="sub">'+(garden?'Inglizchasini tanla!':'O‘zbekchasini top!')+'</p><button class="btn speaker" id="ad-speak">🔊</button><div class="tiles" style="margin:18px 0">'+opts.map((o,k)=>'<button class="btn ghost" data-ad="'+k+'" style="min-height:56px;white-space:normal">'+escapePic(garden?o[1]:o[0])+'</button>').join('')+'</div><p class="feedback" id="ad-feedback" aria-live="polite"></p></div>';
    $('#ad-speak').onclick=()=>speak(w[1]);
    const buttons=[...document.querySelectorAll('[data-ad]')];
    buttons.forEach(b=>b.onclick=()=>{
      if(locked)return;
      if(+b.dataset.ad!==target){missed=true;b.disabled=true;$('#ad-feedback').textContent='Yana urinib ko‘r! 💪';return;}
      locked=true;buttons.forEach(x=>x.disabled=true);b.style.background='#b2f2bb';
      if(!missed){score++;addStars(1);}
      $('#ad-feedback').textContent=garden?'🌻 Gul ochildi!':rocket?'🚀 Oldinga!':'💎 Xazina topildi!';
      speak(w[1]);confetti(20);later(()=>{i++;draw();},1300);
    });
  };draw();
}
function trainGame(t,g){
  const pool=shuffle(t.words.filter(w=>w[0]&&w[1]));
  let round=0,score=0;const total=Math.min(12,pool.length);
  const draw=()=>{
    if(round>=total)return finishScreen(g,t,score,total,3,()=>trainGame(gameTopic(t.id),g));
    const batch=pool.slice(round,Math.min(total,round+4)), order=shuffle(batch.slice());
    let selected=null, errors=new Set(), matched=new Set(), busy=false;
    app.innerHTML=head(g,t,scoreLine(score,round,total))+'<div class="card"><div class="pic">🚂</div><p class="sub">Avval inglizcha vagonni, keyin uning tarjimasini bos.</p><div class="tiles">'+batch.map((w,k)=>'<button class="btn blue" data-wagon="'+k+'">'+escapePic(w[1])+'</button>').join('')+'</div><div class="tiles">'+order.map((w,k)=>'<button class="btn ghost" data-station="'+k+'">'+escapePic(w[0])+'</button>').join('')+'</div><p class="feedback" id="train-feedback" aria-live="polite">Vagonni tanla!</p></div>';
    const wagons=[...document.querySelectorAll('[data-wagon]')], stations=[...document.querySelectorAll('[data-station]')];
    wagons.forEach((b,k)=>b.onclick=()=>{if(busy||matched.has(k))return;selected=k;wagons.forEach(x=>x.style.outline='');b.style.outline='4px solid #f59f00';speak(batch[k][1]);$('#train-feedback').textContent='Tarjimasini tanla!';});
    stations.forEach((b,k)=>b.onclick=()=>{
      if(busy||selected===null||b.disabled)return;
      if(order[k][0]!==batch[selected][0]){errors.add(selected);$('#train-feedback').textContent='Boshqa tarjimani sinab ko‘r!';return;}
      if(!errors.has(selected)){score++;addStars(1);}
      matched.add(selected);wagons[selected].disabled=true;wagons[selected].style.outline='';b.disabled=true;b.style.background='#b2f2bb';selected=null;$('#train-feedback').textContent='🚃 Vagon ulandi!';confetti(12);
      if(matched.size===batch.length){busy=true;later(()=>{round+=batch.length;draw();},900);}
    });
  };draw();
}
function detectiveGame(t,g){
  const words=shuffle(t.words.filter(w=>/[a-z]/i.test(w[1]))).slice(0,10);
  let i=0,score=0;
  const draw=()=>{
    if(i>=words.length)return finishScreen(g,t,score,words.length,3,()=>detectiveGame(gameTopic(t.id),g));
    const w=words[i], chars=Array.from(w[1]), positions=chars.map((v,k)=>/[a-z]/i.test(v)?k:-1).filter(k=>k>=0);
    const p=positions[Math.floor(Math.random()*positions.length)], correct=chars[p].toUpperCase();
    const opts=shuffle([correct,...shuffle(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').filter(x=>x!==correct)).slice(0,3)]);
    let missed=false,locked=false;
    app.innerHTML=head(g,t,scoreLine(score,i,words.length))+'<div class="card"><div class="pic">'+pic(w)+'</div><div class="uz">'+escapePic(w[0])+'</div><div class="en" id="missing-word">'+escapePic(chars.map((v,k)=>k===p?'_':v).join(''))+'</div><p class="sub">Yo‘qolgan harfni top!</p><button class="btn speaker" id="detect-speak">🔊</button><div class="tiles">'+opts.map((v,k)=>'<button class="tile" data-letter="'+k+'">'+v+'</button>').join('')+'</div><p class="feedback" id="detect-feedback" aria-live="polite"></p></div>';
    $('#detect-speak').onclick=()=>speak(w[1]);
    const bs=[...document.querySelectorAll('[data-letter]')];bs.forEach(b=>b.onclick=()=>{
      if(locked)return;
      if(opts[+b.dataset.letter]!==correct){missed=true;b.disabled=true;$('#detect-feedback').textContent='Yana urinib ko‘r!';return;}
      locked=true;bs.forEach(x=>x.disabled=true);$('#missing-word').textContent=w[1];$('#detect-feedback').textContent='🔎 Harf topildi!';
      if(!missed){score++;addStars(1);}speak(w[1]);confetti(20);later(()=>{i++;draw();},1300);
    });
  };draw();
}
