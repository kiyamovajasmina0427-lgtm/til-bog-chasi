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
const dbPut = rec => dbTx('readwrite', s => s.put(rec));
const dbGet = id => dbTx('readonly', s => s.get(id));
const dbDel = id => dbTx('readwrite', s => s.delete(id));
const dbAll = () => dbTx('readonly', s => s.getAll());

const wordSlug = w => w.toLowerCase().replace(/[^a-z0-9]+/g, '-');
let curAudio = null, speakId = 0;

function stopSpeech() {
  speakId++;
  if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

let enVoice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang));
  enVoice = vs.find(x => /en-US/i.test(x.lang) && /(female|zira|aria|jenny|samantha|google us)/i.test(x.name)) || vs.find(x => /en-US/i.test(x.lang)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

function ttsSpeak(text) {   // kompyuter (AI) ovozi
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return setTimeout(res, 900);
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.8; u.pitch = 1.25; if (enVoice) u.voice = enVoice;
    const t = setTimeout(done, 3500); function done() { clearTimeout(t); res(); }
    u.onend = u.onerror = done; speechSynthesis.speak(u);
  });
}

/* Avval o'qituvchi yozgan ovoz, bo'lmasa kompyuter ovozi */
function speak(en) {
  stopSpeech(); const my = speakId;
  return new Promise(async res => {
    let fin = false; const t = setTimeout(() => done(), 6000);
    const done = () => { if (!fin) { fin = true; clearTimeout(t); res(); } };
    const useTts = () => { if (typeof S !== 'undefined' && S.tts === false) setTimeout(done, 700); else ttsSpeak(en).then(done); };
    let rec = null; try { rec = await dbGet('voice:' + en.toLowerCase()); } catch (e) {}
    if (my !== speakId) return done();
    if (!rec || !rec.blob) return useTts();
    const a = new Audio(URL.createObjectURL(rec.blob)); curAudio = a;
    a.onended = done; a.onerror = useTts; a.play().catch(useTts);
  });
}
const say = t => { speak(t); };

/** 'custom' | 'tts' */
async function voiceStatus(en) {
  try { if (await dbGet('voice:' + en.toLowerCase())) return 'custom'; } catch (e) {}
  return 'tts';
}
