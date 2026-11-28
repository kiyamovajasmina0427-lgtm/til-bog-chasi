/* Video darslar, darsliklar va ADMIN paneli (hamma narsani boshqarish) */
'use strict';

const ytId = u => { const m = String(u).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || String(u).match(/^([\w-]{11})$/); return m && m[1]; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---- umumiy: fayllar ro'yxati (video yoki kitob) ---- */
async function collectFiles(kind) {
  const out = [];
  const man = kind === 'video' ? window.LESSONS : window.BOOKS;
  (man || []).forEach((l, i) => out.push({ id: 'f' + i, title: l.title, topic: l.topic, src: l.file, yt: l.youtube }));
  if (kind === 'video') (S.links || []).forEach(l => out.push({ id: l.id, title: l.title, topic: l.topic, yt: l.yt, link: true }));
  try { (await dbAll()).filter(r => r.kind === kind).forEach(r => out.push({ id: r.id, title: r.title, topic: r.topic, blob: r.blob, mine: true })); } catch (e) {}
  return out;
}
const isPdf = (l) => /pdf/i.test((l.blob && l.blob.type) || '') || /\.pdf($|\?)/i.test(l.src || '');
const isImg = (l) => /^image\//.test((l.blob && l.blob.type) || '') || /\.(png|jpe?g|gif|webp|svg)($|\?)/i.test(l.src || '');

async function filesView(kind) {
  const isV = kind === 'video';
  app.innerHTML = `<a class="back" href="#/">⬅ Bosh sahifa</a><h2>${isV ? '🎬 Video darslar' : '📖 Darsliklar'}</h2><p class="sub">${isV ? 'Videoni tanla va tomosha qil!' : 'Kitobni tanla va och!'}</p><div id="player"></div><div class="topics" id="lgrid"></div>`;
  const items = await collectFiles(kind); const urls = [];
  if (!items.length) {
    $('#lgrid').outerHTML = `<div class="notice">Hali ${isV ? 'video dars' : 'darslik'} qo'shilmagan ${isV ? '🎬' : '📖'}<br>Ota-ona yoki o'qituvchi <a href="#/teacher">O'qituvchi bo'limidan</a> qo'shishi mumkin.</div>`;
    return;
  }
  $('#lgrid').innerHTML = items.map((l, i) => {
    const t = l.topic && topic(l.topic);
    return `<button class="topic" data-i="${i}" style="--c:${t ? t.color : (isV ? '#7b5cff' : '#f08c00')};--i:${i};font:inherit">
      <span class="ic">${t ? t.icon : (isV ? '🎬' : '📖')}</span><b>${esc(l.title)}</b><small>${isV ? '▶ Ko\'rish' : '📖 Ochish'}${t ? ' · ' + esc(t.uz) : ''}</small></button>`;
  }).join('');
  cleanup = () => urls.forEach(u => URL.revokeObjectURL(u));
  document.querySelectorAll('#lgrid .topic').forEach(b => b.onclick = () => {
    const l = items[b.dataset.i]; let src = l.src;
    if (l.blob) { src = URL.createObjectURL(l.blob); urls.push(src); }
    let inner;
    if (!src) inner = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(ytId(l.yt) || '')}?rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    else if (isV) inner = `<video controls autoplay playsinline src="${esc(src)}"></video>`;
    else if (isImg(l)) inner = `<img class="bookimg" src="${esc(src)}" alt="">`;
    else if (isPdf(l)) inner = `<iframe class="pdf" src="${esc(src)}"></iframe>`;
    else inner = `<p class="sub"><a class="btn blue" href="${esc(src)}" download="${esc(l.title)}" target="_blank">⬇ Faylni ochish</a></p>`;
    $('#player').innerHTML = `<div class="vplayer"><h3>${esc(l.title)}</h3>${inner}</div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
const lessonsView = () => filesView('video');
const booksView = () => filesView('book');

/* ============ ADMIN PANELI ============ */
let teacherOK = false, adminTab = 'topics', adminTopic = null;
const TABS = [['topics', "🗂 Mavzular va so'zlar"], ['video', '🎬 Video darslar'], ['book', '📖 Darsliklar'], ['voice', "🎙 So'zlar ovozi"], ['control', '⚙️ Nazorat']];

function confirmBtn(btn, label, action) {
  const orig = btn.textContent; let armed = false, t;
  btn.onclick = () => {
    if (!armed) { armed = true; btn.textContent = 'Aniqmi? Yana bosing'; btn.classList.add('danger'); t = setTimeout(() => { armed = false; btn.textContent = orig; btn.classList.remove('danger'); }, 3000); }
    else { clearTimeout(t); action(); }
  };
}

function teacherView() {
  if (!teacherOK) {
    app.innerHTML = `<a class="back" href="#/">⬅ Bosh sahifa</a><h2>👩‍🏫 Admin bo'limi</h2>
      <div class="card"><p class="sub">Bu bo'lim kattalar uchun. Parolni kiriting:</p>
      <input class="answer" id="pin" type="password" inputmode="numeric" placeholder="Parol"><div class="feedback" id="pfb"></div>
      <div class="row"><button class="btn blue" id="pgo">Kirish</button></div>
      <p class="sub" style="font-size:16px">Boshlang'ich parol: 1234 (keyin o'zgartiring)</p></div>`;
    const tryPin = () => { if ($('#pin').value === (S.pin || '1234')) { teacherOK = true; teacherView(); } else { $('#pfb').className = 'feedback no'; $('#pfb').textContent = "Parol noto'g'ri"; } };
    $('#pgo').onclick = tryPin; $('#pin').onkeydown = e => { if (e.key === 'Enter') tryPin(); };
    return;
  }
  cleanup();
  app.innerHTML = `<a class="back" href="#/">⬅ Bosh sahifa</a> <button class="back" id="lock" style="border:0;cursor:pointer;font:inherit">🔒 Chiqish</button><h2>👩‍🏫 Admin bo'limi</h2>
    <div class="tabs">${TABS.map(([id, n]) => `<button class="tab ${id === adminTab ? 'on' : ''}" data-t="${id}">${n}</button>`).join('')}</div><div id="tabbody"></div>`;
  $('#lock').onclick = () => { teacherOK = false; go('#/'); };
  document.querySelectorAll('.tab').forEach(b => b.onclick = () => { adminTab = b.dataset.t; teacherView(); });
  ({ topics: tabTopics, video: () => tabFiles('video'), book: () => tabFiles('book'), voice: tabVoice, control: tabControl })[adminTab]();
}

/* ---------- Mavzular va so'zlar ---------- */
function tabTopics() {
  const body = $('#tabbody');
  if (!TOPICS.find(t => t.id === adminTopic)) adminTopic = TOPICS[0] && TOPICS[0].id;
  const t = TOPICS.find(x => x.id === adminTopic);
  body.innerHTML = `<div class="panel">
    <div class="fields"><select id="tsel" class="inp">${TOPICS.map(x => `<option value="${x.id}" ${x.id === adminTopic ? 'selected' : ''}>${esc(x.icon)} ${esc(x.uz)} (${x.words.length})</option>`).join('')}</select>
      <button class="btn sm" id="tnew">➕ Yangi mavzu</button></div>
    ${t ? `
    <div class="fields">
      <input class="inp" id="t-icon" value="${esc(t.icon)}" style="flex:0 0 80px;text-align:center;font-size:26px" title="Emoji">
      <input class="inp" id="t-uz" value="${esc(t.uz)}" placeholder="Nomi (o'zbekcha)">
      <input class="inp" id="t-en" value="${esc(t.en)}" placeholder="Nomi (inglizcha)">
      <input type="color" id="t-color" value="${/^#[0-9a-f]{6}$/i.test(t.color) ? t.color : '#7b5cff'}" class="inp" style="flex:0 0 64px;padding:2px">
    </div>
    <div class="fields"><button class="mini" id="t-up">⬆ Yuqoriga</button><button class="mini" id="t-down">⬇ Pastga</button><button class="mini" id="t-del">🗑 Mavzuni o'chirish</button></div>
    <h3 style="margin-top:16px">So'zlar (${t.words.length} ta)</h3>
    <div id="wrows">${t.words.map((w, i) => `<div class="wrow" data-i="${i}">
      <span class="wpic" data-act="img" title="Rasm yuklash">${pic(w)}</span>
      <input class="inp e" value="${esc(w[2])}" data-f="2" style="flex:0 0 70px;text-align:center;font-size:22px" title="Emoji">
      <input class="inp" value="${esc(w[1])}" data-f="1" placeholder="English">
      <input class="inp" value="${esc(w[0])}" data-f="0" placeholder="O'zbekcha">
      <span class="wbtn"><button class="mini" data-act="img">🖼 Rasm</button>${w[3] ? '<button class="mini" data-act="noimg">✖ rasm</button>' : ''}<button class="mini" data-act="del">🗑</button></span></div>`).join('')}</div>
    <div class="fields"><button class="btn sm" id="wadd">➕ So'z qo'shish</button></div>
    <input type="file" id="imgfile" accept="image/*" hidden>
    <p class="sub" style="text-align:left;font-size:16px">Rasm uchun emoji yozing yoki 🖼 tugmasi bilan o'zingizning rasmingizni yuklang. O'zgarishlar o'zi saqlanadi.</p>` : '<p class="sub">Mavzu yo\'q. Yangisini qo\'shing.</p>'}
  </div>
  <div class="panel"><h3>💾 Zaxira va tiklash</h3>
    <div class="fields"><button class="btn sm blue" id="exp">Mavzularni matnga chiqarish</button><button class="btn sm" id="imp">Matndan yuklash</button><button class="mini" id="rst">↩ Boshlang'ich mavzularga qaytarish</button></div>
    <textarea id="bk" class="inp" rows="4" style="width:100%" placeholder="Zaxira matni shu yerda chiqadi. Yuklash uchun shu yerga joylab, «Matndan yuklash»ni bosing."></textarea><div id="bmsg" class="feedback"></div>
    <p class="sub" style="text-align:left;font-size:16px">Diqqat: zaxira faqat so'zlar matnini saqlaydi, yuklangan rasm va videolarni emas.</p></div>`;

  $('#tsel').onchange = e => { adminTopic = e.target.value; tabTopics(); };
  $('#tnew').onclick = () => { const n = { id: 't' + Date.now(), uz: 'Yangi mavzu', en: 'New topic', icon: '⭐', color: '#7b5cff', words: [['', '', '❓']] }; TOPICS.push(n); adminTopic = n.id; saveTopics(); tabTopics(); };
  if (t) {
    const upd = () => { t.icon = $('#t-icon').value || '⭐'; t.uz = $('#t-uz').value; t.en = $('#t-en').value; t.color = $('#t-color').value; saveTopics(); };
    ['#t-icon', '#t-uz', '#t-en', '#t-color'].forEach(s => $(s).onchange = () => { upd(); const o = $('#tsel').selectedOptions[0]; o.textContent = `${t.icon} ${t.uz} (${t.words.length})`; });
    const move = d => { const i = TOPICS.indexOf(t), j = i + d; if (j < 0 || j >= TOPICS.length) return; [TOPICS[i], TOPICS[j]] = [TOPICS[j], TOPICS[i]]; saveTopics(); tabTopics(); };
    $('#t-up').onclick = () => move(-1); $('#t-down').onclick = () => move(1);
    confirmBtn($('#t-del'), '', () => { TOPICS.splice(TOPICS.indexOf(t), 1); if (!TOPICS.length) TOPICS.push({ id: 't' + Date.now(), uz: 'Yangi mavzu', en: 'New topic', icon: '⭐', color: '#7b5cff', words: [] }); saveTopics(); adminTopic = null; tabTopics(); });
    let imgTarget = null;
    document.querySelectorAll('#wrows .wrow').forEach(row => {
      const i = +row.dataset.i, w = t.words[i];
      row.querySelectorAll('input[data-f]').forEach(inp => inp.onchange = () => { w[+inp.dataset.f] = inp.value.trim(); saveTopics(); if (inp.dataset.f === '2') { row.querySelector('.wpic').innerHTML = pic(w); } });
      row.querySelectorAll('[data-act]').forEach(b => b.onclick = async () => {
        const a = b.dataset.act;
        if (a === 'img') { imgTarget = w; $('#imgfile').click(); }
        if (a === 'noimg') { await removeImage(w[3]); w.length = 3; saveTopics(); tabTopics(); }
        if (a === 'del') { t.words.splice(i, 1); saveTopics(); tabTopics(); }
      });
    });
    $('#imgfile').onchange = async e => { const f = e.target.files[0]; if (f && imgTarget) { if (imgTarget[3]) await removeImage(imgTarget[3]); imgTarget[3] = await addImage(f); saveTopics(); tabTopics(); } };
    $('#wadd').onclick = () => { t.words.push(['', '', '❓']); saveTopics(); tabTopics(); setTimeout(() => { const r = document.querySelectorAll('#wrows .wrow'); const last = r[r.length - 1]; if (last) last.querySelector('input[data-f="1"]').focus(); }, 30); };
  }
  $('#exp').onclick = () => { $('#bk').value = JSON.stringify(TOPICS); $('#bk').select(); $('#bmsg').className = 'feedback ok'; $('#bmsg').textContent = 'Matnni nusxalab saqlab qo\'ying'; };
  $('#imp').onclick = () => {
    try { const j = JSON.parse($('#bk').value); if (!Array.isArray(j) || !j.every(x => x && x.id && Array.isArray(x.words))) throw 0; TOPICS = j; saveTopics(); tabTopics(); }
    catch (e) { $('#bmsg').className = 'feedback no'; $('#bmsg').textContent = "Matn noto'g'ri"; }
  };
  confirmBtn($('#rst'), '', () => { resetTopics(); adminTopic = null; tabTopics(); });
}

/* ---------- Video darslar / Darsliklar ---------- */
function tabFiles(kind) {
  const isV = kind === 'video', body = $('#tabbody');
  body.innerHTML = `<div class="panel"><h3>${isV ? '🎬 Video dars qo\'shish' : '📖 Darslik qo\'shish'}</h3>
    <div class="fields">
      <input id="vt" class="inp" placeholder="Nomi">
      <select id="vtopic" class="inp"><option value="">Umumiy (mavzusiz)</option>${TOPICS.map(t => `<option value="${t.id}">${esc(t.icon)} ${esc(t.uz)}</option>`).join('')}</select>
      <input id="vfile" class="inp" type="file" accept="${isV ? 'video/*' : '.pdf,image/*,.doc,.docx,.ppt,.pptx'}">
      <button class="btn blue sm" id="vadd">Qo'shish</button>
    </div>
    ${isV ? `<div class="fields"><input id="yu" class="inp" placeholder="yoki YouTube havolasi"><button class="btn sm" id="yadd">Havolani qo'shish</button></div>` : ''}
    <div id="vmsg" class="feedback"></div><div id="vlist"></div>
    <p class="sub" style="text-align:left;font-size:16px">Bu yerda qo'shilganlar shu qurilmaning brauzerida saqlanadi. Hamma qurilmada ko'rinishi uchun faylni <b>${isV ? 'videolar' : 'darsliklar'}</b> papkasiga tashlab, <b>lessons.js</b> ga ${isV ? 'LESSONS' : 'BOOKS'} ro'yxatiga qo'shing. PDF va rasm to'g'ridan-to'g'ri ochiladi.</p></div>`;
  const msg = (t, ok = true) => { const m = $('#vmsg'); m.className = 'feedback ' + (ok ? 'ok' : 'no'); m.textContent = t; };
  async function refresh() {
    const mine = []; try { (await dbAll()).filter(r => r.kind === kind).forEach(r => mine.push({ id: r.id, title: r.title, ic: isV ? '🎞️' : '📄' })); } catch (e) {}
    if (isV) (S.links || []).forEach(l => mine.push({ id: l.id, title: l.title, ic: '▶️' }));
    $('#vlist').innerHTML = mine.length ? mine.map(v => `<div class="rowitem"><span>${v.ic} ${esc(v.title)}</span><button class="mini" data-del="${esc(v.id)}">🗑 O'chirish</button></div>`).join('') : '<p class="sub" style="text-align:left">Hali qo\'shilmagan.</p>';
    document.querySelectorAll('[data-del]').forEach(b => confirmBtn(b, '', async () => {
      const id = b.dataset.del;
      if (id.startsWith('link:')) { S.links = (S.links || []).filter(l => l.id !== id); save(); } else await dbDel(id);
      refresh();
    }));
  }
  $('#vadd').onclick = async () => {
    const f = $('#vfile').files[0], title = $('#vt').value.trim() || (f && f.name.replace(/\.[^.]+$/, ''));
    if (!f) return msg('Avval faylni tanlang', false);
    try { await dbPut({ id: kind + ':' + Date.now(), kind, title, topic: $('#vtopic').value, blob: f }); msg("Qo'shildi ✔"); $('#vfile').value = ''; $('#vt').value = ''; refresh(); }
    catch (e) { msg("Saqlab bo'lmadi: " + (e.message || e), false); }
  };
  if (isV) $('#yadd').onclick = () => {
    const id = ytId($('#yu').value); if (!id) return msg("YouTube havolasi noto'g'ri", false);
    (S.links = S.links || []).push({ id: 'link:' + Date.now(), title: $('#vt').value.trim() || 'YouTube dars', topic: $('#vtopic').value, yt: id });
    save(); $('#yu').value = ''; $('#vt').value = ''; msg("Qo'shildi ✔"); refresh();
  };
  refresh();
}

/* ---------- So'zlar ovozi ---------- */
function tabVoice() {
  const body = $('#tabbody');
  body.innerHTML = `<div class="panel"><h3>🎙 So'zlar ovozi (inson ovozi)</h3>
    <p class="sub" style="text-align:left;font-size:16px">Har bir so'zni o'zingiz yozib qo'yishingiz mumkin. Yozilgan ovoz kompyuter ovozidan ustun turadi.</p>
    <select id="vw-topic" class="inp">${TOPICS.filter(t => t.words.length).map(t => `<option value="${t.id}">${esc(t.icon)} ${esc(t.uz)}</option>`).join('')}</select>
    <div id="wlist"></div><input type="file" id="afile" accept="audio/*" hidden></div>`;
  let rec = null, recWord = null, target = null;
  async function drawWords() {
    const t = topic($('#vw-topic').value); if (!t) return;
    const ws = t.words.filter(w => w[1]);
    $('#wlist').innerHTML = ws.map((w, i) => `<div class="rowitem" data-w="${esc(w[1])}">
      <span>${pic(w)} <b>${esc(w[1])}</b> <small>${esc(w[0])}</small></span><span class="wst" id="st${i}">…</span>
      <span class="wbtn"><button class="mini" data-act="play">▶</button><button class="mini" data-act="rec">🎙 Yozish</button><button class="mini" data-act="up">⬆</button><button class="mini" data-act="del">🗑</button></span></div>`).join('');
    ws.forEach(async (w, i) => {
      const s = await voiceStatus(w[1]); const el = $('#st' + i); if (!el) return;
      el.textContent = s === 'custom' ? '🎙 sizning ovozingiz' : '🤖 kompyuter ovozi'; el.className = 'wst ' + s;
    });
    document.querySelectorAll('#wlist .mini').forEach(b => b.onclick = () => wordAction(b, b.closest('.rowitem').dataset.w));
  }
  async function wordAction(btn, en) {
    const act = btn.dataset.act;
    if (act === 'play') return speak(en);
    if (act === 'del') { await dbDel('voice:' + en.toLowerCase()); return drawWords(); }
    if (act === 'up') { target = en; $('#afile').click(); return; }
    if (rec) { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = []; rec = new MediaRecorder(stream); recWord = en;
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach(x => x.stop());
        await dbPut({ id: 'voice:' + recWord.toLowerCase(), kind: 'voice', blob: new Blob(chunks, { type: rec.mimeType || 'audio/webm' }) });
        rec = null; drawWords(); speak(recWord);
      };
      rec.start(); btn.textContent = "⏹ To'xtatish"; btn.classList.add('recording');
      setTimeout(() => { if (rec && rec.state === 'recording') rec.stop(); }, 6000);
    } catch (e) { alert('Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan ruxsat bering.'); rec = null; }
  }
  $('#afile').onchange = async e => { const f = e.target.files[0]; if (f && target) { await dbPut({ id: 'voice:' + target.toLowerCase(), kind: 'voice', blob: f }); drawWords(); } e.target.value = ''; };
  $('#vw-topic').onchange = drawWords; drawWords();
  cleanup = () => { if (rec && rec.state === 'recording') rec.stop(); };
}

/* ---------- Nazorat ---------- */
function tabControl() {
  const learned = TOPICS.filter(t => S.learned[t.id]);
  $('#tabbody').innerHTML = `
  <div class="panel"><h3>👀 Bola natijalari</h3>
    <p>⭐ Yulduzlar: <b>${S.stars}</b></p>
    <p>✅ Yodlangan mavzular: <b>${learned.length}</b> / ${TOPICS.length}${learned.length ? ' — ' + learned.map(t => esc(t.icon + ' ' + t.uz)).join(', ') : ''}</p>
    <div class="fields"><button class="mini" id="rs">↩ Yulduzlarni 0 ga tushirish</button><button class="mini" id="rl">↩ Yodlangan mavzularni tozalash</button></div></div>
  <div class="panel"><h3>🧩 Bo'limlarni yoqish / o'chirish</h3>
    <p class="sub" style="text-align:left;font-size:16px">O'chirilgan bo'lim bosh sahifada bolaga ko'rinmaydi.</p>
    ${MENU.map(m => `<label class="chk"><input type="checkbox" data-sec="${m.id}" ${(S.hidden || {})[m.id] ? '' : 'checked'}> ${m.ic} ${m.t}</label>`).join('')}</div>
  <div class="panel"><h3>⚙️ Sozlamalar</h3>
    <label class="chk"><input type="checkbox" id="tts" ${S.tts === false ? '' : 'checked'}> Yozilgan ovozi yo'q so'zlarni kompyuter ovozi bilan aytish</label>
    <div class="fields"><input id="npin" class="inp" placeholder="Yangi parol"><button class="btn sm" id="spin">Parolni saqlash</button></div><div id="smsg" class="feedback"></div></div>`;
  confirmBtn($('#rs'), '', () => { S.stars = 0; save(); tabControl(); });
  confirmBtn($('#rl'), '', () => { S.learned = {}; save(); tabControl(); });
  document.querySelectorAll('[data-sec]').forEach(c => c.onchange = () => { S.hidden = S.hidden || {}; S.hidden[c.dataset.sec] = !c.checked; save(); });
  $('#tts').onchange = e => { S.tts = e.target.checked; save(); };
  $('#spin').onclick = () => { const v = $('#npin').value.trim(); const m = $('#smsg'); if (v.length < 3) { m.className = 'feedback no'; m.textContent = 'Parol kamida 3 ta belgi'; return; } S.pin = v; save(); m.className = 'feedback ok'; m.textContent = 'Parol saqlandi ✔'; };
}
