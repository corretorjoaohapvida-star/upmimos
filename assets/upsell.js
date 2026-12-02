'use strict';
(() => {
  const config = window.SUPER_PACK_17_CONFIG || {};
  const https = value => {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {const url = new URL(value);return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;} catch {return null;}
  };
  const notice = document.getElementById('checkout-notice');
  let timer;
  document.querySelectorAll('[data-checkout]').forEach(link => {
    const target = https(config.checkoutSuperPack17);
    if (target) {link.href = target;link.removeAttribute('aria-disabled');}
    link.addEventListener('click', event => {
      if (!https(config.checkoutSuperPack17)) {
        event.preventDefault();
        clearTimeout(timer);notice.hidden = false;
        timer = setTimeout(() => {notice.hidden = true;}, 4500);
      }
    });
  });
  const continuation = https(config.continuarAcesso);
  if (continuation) document.querySelectorAll('[data-continue]').forEach(link => {link.href = continuation;});
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const activate = (tab, focus = false) => {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {event.preventDefault();activate(tabs[next], true);}
    });
  });
  const dialog = document.getElementById('image-zoom');
  const zoomImage = document.getElementById('zoom-image');
  const caption = document.getElementById('zoom-caption');
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    zoomImage.src = button.dataset.zoom;zoomImage.alt = button.dataset.caption;
    caption.textContent = button.dataset.caption;dialog.showModal();
  }));
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {if (event.target === dialog) {const r = dialog.getBoundingClientRect();if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();}});
})();
