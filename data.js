/* Mavzular va so'zlar ma'lumoti: admin o'zgartirishi mumkin.
   So'z: [o'zbekcha, inglizcha, emoji, (ixtiyoriy) rasm id'si] */
'use strict';

const IMG = {};   // rasm id -> object URL
const escapePic = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pic = w => {
  if (w[3] && IMG[w[3]]) return '<img class="wimg" alt="" src="' + escapePic(IMG[w[3]]) + '">';
  const fallback = escapePic(w[2]);
  const label = escapePic(w[1]);
  const code = Array.from(String(w[2] || '')).map(c=>c.codePointAt(0).toString(16)).join('-');
  if (!code || /^[0-9]+$/.test(String(w[2]))) return fallback;
  const src = 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/' + code.replace(/-fe0f/g, code.includes('-200d-') ? '-fe0f' : '') + '.svg';
  return '<span style="display:inline-grid;place-items:center;width:1em;height:1em;vertical-align:middle"><img class="wimg" style="width:100%;height:100%;object-fit:contain" loading="lazy" referrerpolicy="no-referrer" alt="' + label + '" src="' + src + '" onerror="this.setAttribute(&quot;style&quot;,&quot;display:none&quot;);this.nextElementSibling.hidden=false"><span hidden>' + fallback + '</span></span>';
};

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
    if (Array.isArray(j) && j.length) {
      TOPICS = j;
      // One-time migration: preserve existing edits and add the expanded catalogue.
      if (localStorage.getItem('tilbola-catalogue-version') !== '3') {
        for (const base of DEFAULT_TOPICS) {
          const existing = TOPICS.find(t => t.id === base.id);
          if (!existing) TOPICS.push(JSON.parse(JSON.stringify(base)));
          else {
            const keys = new Set(existing.words.map(w => String(w[1]).toLowerCase()));
            for (const word of base.words) if (!keys.has(word[1].toLowerCase())) existing.words.push(word.slice());
          }
        }
        const ai = TOPICS.findIndex(t => t.id === 'alphabet');
        if (ai > 0) TOPICS.unshift(TOPICS.splice(ai,1)[0]);
        saveTopics();
        localStorage.setItem('tilbola-catalogue-version','3');
      }
    } else localStorage.setItem('tilbola-catalogue-version','3');
  } catch (e) {}
  try { (await dbAll()).filter(r => r.kind === 'img').forEach(r => { IMG[r.id] = URL.createObjectURL(r.blob); }); } catch (e) {}
}
