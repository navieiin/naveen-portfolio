// Notion-style "peek" pop-ups: projects, product sense and case studies open over the homepage.
(function () {
  const frameDialog = document.getElementById('p-frame');
  const frame = frameDialog && frameDialog.querySelector('iframe');
  const frameCrumb = frameDialog && frameDialog.querySelector('.peek-crumb');
  let lastFocus = null;

  function openPeek(dialog, hash) {
    if (!dialog || dialog.open) return;
    lastFocus = document.activeElement;
    document.querySelectorAll('dialog.peek[open]').forEach(d => d.close());
    const lazy = dialog.querySelector('iframe[data-src]');
    if (lazy && lazy.getAttribute('src') !== lazy.dataset.src) lazy.src = lazy.dataset.src;
    dialog.showModal();
    document.body.classList.add('peek-open');
    const scroller = dialog.querySelector('.peek-scroll');
    if (scroller) scroller.scrollTop = 0;
    dialog.querySelector('button.peek-close')?.focus();
    if (hash && location.hash !== hash) history.pushState({ peek: hash }, '', hash);
  }

  function openFrame(href, title) {
    if (!frameDialog) { location.href = href; return; }
    frame.src = href;
    frameCrumb.textContent = 'Case studies / ' + title;
    frameDialog.querySelector('.peek-open-full').href = href;
    openPeek(frameDialog, '#case=' + encodeURIComponent(href));
  }

  function closeAll() {
    document.querySelectorAll('dialog.peek[open]').forEach(d => d.close());
  }

  document.querySelectorAll('dialog.peek').forEach(d => {
    d.addEventListener('close', () => {
      document.body.classList.remove('peek-open');
      if (d === frameDialog) frame.src = 'about:blank';
      const owns = location.hash === '#' + d.id || (d === frameDialog && location.hash.startsWith('#case='));
      if (owns) {
        if (history.state && history.state.peek) history.back();
        else history.replaceState(null, '', location.pathname + location.search);
      }
      if (lastFocus) lastFocus.focus();
    });
    d.querySelectorAll('button.peek-close').forEach(b => b.addEventListener('click', () => d.close()));
    // Click on the dark backdrop closes
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.closest('#p-frame')) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#p-')) {
      e.preventDefault();
      openPeek(document.getElementById(href.slice(1)), href);
    } else if (href.startsWith('work/')) {
      e.preventDefault();
      const title = a.dataset.title || a.querySelector('.card-title')?.textContent || 'Case study';
      openFrame(href, title.trim());
    }
  });

  function fromHash() {
    const h = location.hash;
    if (h.startsWith('#p-')) openPeek(document.getElementById(h.slice(1)));
    else if (h.startsWith('#case=')) {
      const href = decodeURIComponent(h.slice(6));
      if (href.startsWith('work/')) openFrame(href, 'Case study');
    } else closeAll();
  }
  window.addEventListener('popstate', fromHash);
  fromHash();
})();
