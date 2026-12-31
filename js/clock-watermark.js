/* SIMA NH — Live clock in Asia/Jakarta. Presentation only; no API and no user data. */
(() => {
  'use strict';
  const timezone = 'Asia/Jakarta';
  const timeFormat = new Intl.DateTimeFormat('id-ID', {
    timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  const dateFormat = new Intl.DateTimeFormat('id-ID', {
    timeZone: timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  let timer = null;
  function tick() {
    const now = new Date();
    const time = timeFormat.format(now).replaceAll('.', ':');
    const date = dateFormat.format(now);
    for (const el of document.querySelectorAll('.nh-clock-time')) {
      el.textContent = time;
      if (el.tagName === 'TIME') el.dateTime = now.toISOString();
    }
    for (const el of document.querySelectorAll('.nh-clock-date')) el.textContent = date;
  }
  function start() {
    if (timer) return;
    tick();
    timer = window.setInterval(tick, 1000);
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
