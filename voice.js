/* Inson ovozi + fayllar ombori (IndexedDB).
   Ovoz tartibi: 1) o'qituvchi yozgan ovoz  2) kompyuter ovozi (brauzerning o'qishi). */
'use strict';

let _db;
function openDB() {
  return _db || (_db = new Promise((res, rej) => {
    const r = indexedDB.open('tilbola-files', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files', { keyPath: 'id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
}
async function dbTx(mode, fn) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction('files', mode);
    const rq = fn(tx.objectStore('files'));
    tx.oncomplete = () => res(rq && rq.result);
    tx.onerror = () => rej(tx.error);
  });
}
const dbPut = async rec => { const out = await dbTx('readwrite', s => s.put(rec)); if (rec.id.startsWith('voice:')) recordings.set(rec.id, rec); return out; };
const dbGet = id => dbTx('readonly', s => s.get(id));
const dbDel = async id => { const out = await dbTx('readwrite', s => s.delete(id)); recordings.delete(id); return out; };
const dbAll = () => dbTx('readonly', s => s.getAll());

const wordSlug = w => w.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const recordings = new Map();
dbAll().then(rows => rows.forEach(r => { if (r.id.startsWith('voice:') && !recordings.has(r.id)) recordings.set(r.id,r); })).catch(() => {});
let finishCurrent = null, activeUtterance = null, enVoice = null;
function stopSpeech() {
  if (finishCurrent) finishCurrent();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  enVoice = vs.find(v => /^en-US/i.test(v.lang) && v.localService) || vs.find(v => /^en-US/i.test(v.lang)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.addEventListener('voiceschanged',pickVoice); }
function voiceError(message) {
  let el = document.getElementById('voice-notice');
  if (!el) { el = document.createElement('div'); el.id = 'voice-notice'; el.setAttribute('role','status');
    Object.assign(el.style,{position:'fixed',bottom:'16px',left:'12px',right:'12px',zIndex:'9999',padding:'12px',background:'#fff3cd',color:'#594300',borderRadius:'12px',textAlign:'center'});
    document.body.appendChild(el); }
  el.textContent = message; clearTimeout(voiceError.timer);
  voiceError.timer = setTimeout(() => el.remove(),5500);
}
function speak(en, rate = .8) {
  stopSpeech(); const text = String(en || '').trim();
  return new Promise(resolve => {
    let finished = false, audio = null, url = null, timer;
    const done = () => {
      if (finished) return; finished = true; clearTimeout(timer);
      if (audio) { audio.onended = audio.onerror = null; audio.pause(); }
      if (url) URL.revokeObjectURL(url);
      if (finishCurrent === done) { finishCurrent = null; activeUtterance = null; }
      resolve();
    };
    finishCurrent = done;
    timer = setTimeout(() => { done(); if ('speechSynthesis' in window) speechSynthesis.cancel(); },15000);
    const tts = () => {
      if (finished) return;
      if (typeof S !== 'undefined' && S.tts === false) { voiceError("Kompyuter ovozi o‘chirilgan. Admin sozlamasidan yoqing."); return done(); }
      if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) { voiceError("Chrome yoki Edge brauzerida sinang."); return done(); }
      try {
        pickVoice(); const u = new SpeechSynthesisUtterance(text); activeUtterance = u;
        u.lang = enVoice ? enVoice.lang : 'en-US'; if (enVoice) u.voice = enVoice;
        u.rate = Math.max(.5,Math.min(1.2,Number(rate)||.8)); u.pitch = 1; u.volume = 1;
        u.onend = done; u.onerror = e => { if (!finished && !['canceled','interrupted'].includes(e.error)) voiceError("Ovoz chiqmadi. 🔊 tugmasini qayta bosing yoki inglizcha tizim ovozini tekshiring."); done(); };
        speechSynthesis.resume(); speechSynthesis.speak(u);
      } catch(e) { voiceError("Ovoz chiqarishda xatolik."); done(); }
    };
    if (!text) return done();
    const rec = recordings.get('voice:' + text.toLowerCase());
    const stored = window.TIL_AUDIO && window.TIL_AUDIO[text.toLowerCase()];
    if ((!rec || !rec.blob) && !stored) return tts();
    if ((!rec || !rec.blob) && typeof S !== 'undefined' && S.tts === false) return done();
    let fallbackStarted = false;
    const fallback = () => {
      if (finished || fallbackStarted) return; fallbackStarted = true;
      if (audio) { audio.onended = audio.onerror = null; audio.pause(); }
      if (url) { URL.revokeObjectURL(url); url = null; }
      tts();
    };
    try { if (rec && rec.blob) url = URL.createObjectURL(rec.blob); audio = new Audio(url || stored); audio.playbackRate = Math.max(.65,Math.min(1.3,Number(rate)/.8 || 1)); audio.onended = done; audio.onerror = fallback; audio.play().catch(fallback); }
    catch(e) { fallback(); }
  });
}
const say = t => speak(t);
async function voiceStatus(en) {
  try { const rec = await dbGet('voice:' + en.toLowerCase()); if (rec && rec.blob) { recordings.set(rec.id,rec); return 'custom'; } } catch(e) {}
  if (window.TIL_AUDIO && window.TIL_AUDIO[en.trim().toLowerCase()] && !(typeof S !== 'undefined' && S.tts === false)) return 'tts';
  return ('speechSynthesis' in window && !(typeof S !== 'undefined' && S.tts === false)) ? 'tts' : 'none';
}
