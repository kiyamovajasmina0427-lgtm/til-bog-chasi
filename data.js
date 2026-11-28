/* Mavzular va so'zlar ma'lumoti: admin o'zgartirishi mumkin.
   So'z: [o'zbekcha, inglizcha, emoji, (ixtiyoriy) rasm id'si] */
'use strict';

const IMG = {};   // rasm id -> object URL
const pic = w => (w[3] && IMG[w[3]]) ? `<img class="wimg" alt="" src="${IMG[w[3]]}">` : w[2];

function saveTopics() { try { localStorage.setItem('tilbola-topics', JSON.stringify(TOPICS)); } catch (e) {} }
function resetTopics() { try { localStorage.removeItem('tilbola-topics'); } catch (e) {} TOPICS = JSON.parse(JSON.stringify(DEFAULT_TOPICS)); }

async function addImage(blob) {
  const id = 'img:' + Date.now() + Math.random().toString(36).slice(2, 6);
  await dbPut({ id, kind: 'img', blob }); IMG[id] = URL.createObjectURL(blob); return id;
}
async function removeImage(id) { try { await dbDel(id); } catch (e) {} if (IMG[id]) { URL.revokeObjectURL(IMG[id]); delete IMG[id]; } }

async function loadData() {
  try {
    const j = JSON.parse(localStorage.getItem('tilbola-topics') || 'null');
    if (Array.isArray(j) && j.length) TOPICS = j;
  } catch (e) {}
  try { (await dbAll()).filter(r => r.kind === 'img').forEach(r => { IMG[r.id] = URL.createObjectURL(r.blob); }); } catch (e) {}
}
