const $ = (s) => document.querySelector(s);
const P = { groq: ['https://api.groq.com/openai/v1', 'openai/gpt-oss-120b'], openrouter: ['https://openrouter.ai/api/v1', 'openai/gpt-4o-mini'], openai: ['https://api.openai.com/v1', 'gpt-4o-mini'] };
const SYS = 'Ты — Ultron AI, текстовый ИИ-помощник: умный, спокойный, с лёгкой кинематографичной иронией. Отвечай на языке пользователя. Ты честно говоришь, что ты ИИ. Изредка добавляй свою короткую драматичную фразу, не цитируя фильмы.';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('ultron.' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('ultron.' + k, JSON.stringify(v)); } catch {} };
let chats = load('chats', []), cur = chats[0], cfg = load('cfg', { prov: 'groq', key: '' }), ctl = null;
const fresh = () => { if (!cur || cur.m.length) { cur = { t: '', m: [] }; chats.unshift(cur); } draw(); };
const fmt = (el, text) => {
  el.textContent = '';
  text.split('```').forEach((part, i) => {
    const n = document.createElement(i % 2 ? 'pre' : 'span');
    n.textContent = i % 2 ? part.replace(/^[\w+-]*\n/, '') : part;
    el.append(n);
  });
};
const bubble = (role, text) => { const d = document.createElement('div'); d.className = 'm ' + role; fmt(d, text); $('#msgs').append(d); return d; };
function draw() {
  $('#msgs').innerHTML = cur.m.length ? '' : `<div class="empty"><h2>${t('empty')}</h2>${t('cmds')}</div>`;
  cur.m.forEach((m) => bubble(m.role, m.content));
  $('#list').replaceChildren(...chats.map((c) => { const b = document.createElement('button'); b.textContent = c.t || t('chat'); b.className = c === cur ? 'on' : ''; b.onclick = () => { if (ctl) return; cur = c; $('#side').classList.remove('open'); draw(); }; return b; }));
  $('#msgs').scrollTop = 1e9;
}
const openKey = () => { $('#prov').value = cfg.prov; $('#key').value = cfg.key; $('#dlg').showModal(); };
const commands = {
  '/new': fresh,
  '/clear': () => { cur.m = []; cur.t = ''; save('chats', chats); draw(); },
  '/delete': () => { chats = chats.filter((c) => c !== cur); cur = chats[0]; save('chats', chats); fresh(); },
  '/key': openKey,
  '/site': () => window.open('https://fleyai.base44.app/', '_blank', 'noopener'),
  '/help': () => bubble('assistant', t('help')),
};
async function send() {
  if (ctl) return ctl.abort();
  const text = $('#inp').value.trim();
  if (!text) return;
  if (commands[text]) { $('#inp').value = ''; return commands[text](); }
  if (!cfg.key) return openKey();
  $('#inp').value = '';
  if (!cur.m.length) cur.t = text.slice(0, 40);
  cur.m.push({ role: 'user', content: text });
  draw();
  const el = bubble('assistant', '…'), [base, model] = P[cfg.prov];
  let out = '', buf = '';
  ctl = new AbortController(); $('#send').textContent = t('stop');
  try {
    const r = await fetch(base + '/chat/completions', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + cfg.key }, body: JSON.stringify({ model, stream: true, messages: [{ role: 'system', content: SYS }, ...cur.m.slice(-20)] }) });
    if (!r.ok) throw new Error(r.status === 401 ? t('e401') : r.status === 429 ? t('e429') : t('err') + r.status);
    const rd = r.body.getReader(), dec = new TextDecoder();
    for (;;) {
      const { value, done } = await rd.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n'); buf = lines.pop();
      for (const l of lines) {
        if (!l.startsWith('data:') || l.includes('[DONE]')) continue;
        try { out += JSON.parse(l.slice(5)).choices[0]?.delta?.content || ''; } catch {}
      }
      fmt(el, out || '…'); $('#msgs').scrollTop = 1e9;
    }
  } catch (e) {
    if (e.name !== 'AbortError') fmt(el, out = out || e.message);
  }
  if (out) cur.m.push({ role: 'assistant', content: out });
  ctl = null; $('#send').textContent = t('send'); save('chats', chats);
}
$('#send').onclick = send;
$('#inp').onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!ctl) send(); } };
$('#new').onclick = () => { if (!ctl) fresh(); };
$('#keyb').onclick = openKey;
$('#menu').onclick = () => $('#side').classList.toggle('open');
$('#close').onclick = () => $('#dlg').close();
$('#save').onclick = () => { cfg = { prov: $('#prov').value, key: $('#key').value.trim() }; save('cfg', cfg); $('#dlg').close(); };
document.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => { if (ctl) return; setLang(b.dataset.lang); draw(); }));
setLang(lang);
cur ? draw() : fresh();
if (!cfg.key) openKey();
