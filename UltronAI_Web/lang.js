// язык интерфейса: EN по умолчанию
const L = {
  en: { new: '+ New chat', chat: 'New chat', key: 'API key', site: 'Our website', ph: 'Type a message or /help', send: 'Send', stop: 'Stop', welcome: 'Welcome to Ultron AI', s1: 'Click “Create key”.', s2: 'Sign in and press Create API Key.', s3: 'Copy the key and paste it below.', make: 'Create key', paste: 'Paste your key', save: 'Save', close: 'Close', empty: 'What shall we do?', cmds: 'Commands: /help', menu: 'Menu',
    help: '/new — new chat\n/clear — clear chat\n/delete — delete chat\n/key — API key\n/site — our website', e401: 'The key was rejected. Type /key and check it.', e429: 'Rate limit reached. Please wait a moment.', err: 'Server error ' },
  ru: { new: '+ Новый чат', chat: 'Новый чат', key: 'API-ключ', site: 'Наш сайт', ph: 'Напишите сообщение или /help', send: 'Отправить', stop: 'Стоп', welcome: 'Добро пожаловать в Ultron AI', s1: 'Нажмите «Создать ключ».', s2: 'Войдите и нажмите Create API Key.', s3: 'Скопируйте ключ и вставьте ниже.', make: 'Создать ключ', paste: 'Вставьте ключ', save: 'Сохранить', close: 'Закрыть', empty: 'Чем займёмся?', cmds: 'Команды: /help', menu: 'Меню',
    help: '/new — новый чат\n/clear — очистить чат\n/delete — удалить чат\n/key — API-ключ\n/site — наш сайт', e401: 'Ключ не подошёл. Напишите /key и проверьте его.', e429: 'Лимит запросов. Подождите немного.', err: 'Ошибка сервера ' },
};
let lang = 'en';
try { if (localStorage.getItem('ultron.lang') === 'ru') lang = 'ru'; } catch {}
const t = (k) => L[lang][k];
function setLang(v) {
  lang = v;
  try { localStorage.setItem('ultron.lang', v); } catch {}
  document.documentElement.lang = v;
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = t(e.dataset.t)));
  document.getElementById('inp').placeholder = t('ph');
  document.getElementById('key').placeholder = t('paste');
  document.getElementById('menu').setAttribute('aria-label', t('menu'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === v));
}
