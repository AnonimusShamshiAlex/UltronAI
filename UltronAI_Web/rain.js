// матричный дождь
(() => {
  const c = document.getElementById('rain'), g = c.getContext('2d'), chars = 'アイウエオカキクケコサシスセソ0123456789ULTRON';
  let drops = [];
  const size = () => { c.width = innerWidth; c.height = innerHeight; drops = Array.from({ length: Math.ceil(c.width / 16) }, () => Math.random() * -50); };
  const step = () => {
    g.fillStyle = 'rgba(2,12,6,.09)'; g.fillRect(0, 0, c.width, c.height);
    g.font = '16px monospace';
    drops.forEach((y, i) => {
      g.fillStyle = Math.random() < 0.05 ? '#c8ffe0' : '#00ff78';
      g.fillText(chars[Math.random() * chars.length | 0], i * 16, y * 16);
      drops[i] = y * 16 > c.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };
  size(); addEventListener('resize', size);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 40; i++) step();
  else setInterval(step, 60);
})();
