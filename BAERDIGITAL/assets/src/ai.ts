for (const poster of document.querySelectorAll<HTMLAnchorElement>('a[data-youtube]')) {
  poster.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = poster.dataset.youtube;
    if (!id || !/^[\w-]{11}$/.test(id)) return;
    event.preventDefault();
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    iframe.title = poster.dataset.title || 'Baer Digital Studios film';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    poster.replaceWith(iframe);
    iframe.focus();
  });
}

const demo = document.querySelector<HTMLDialogElement>('.ai-demo');
const demoTitle = demo?.querySelector('h2');
const demoMedia = demo?.querySelector('.ai-demo-media');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;

const cards = [...document.querySelectorAll<HTMLAnchorElement>('[data-product]')];
const touchOnly = matchMedia('(hover: none) and (pointer: coarse)');
const previewControls = new Map<HTMLAnchorElement, { start: () => void; stop: () => void }>();
const visibleCards = new Map<HTMLAnchorElement, number>();
let activeTouchCard: HTMLAnchorElement | undefined;
const minVisible = .72;

function syncTouchPreview() {
  const next = !touchOnly.matches || reducedMotion.matches || connection?.saveData || demo?.open || document.hidden
    ? undefined
    : cards.filter(card => (visibleCards.get(card) ?? 0) >= minVisible)
        .sort((a, b) => (visibleCards.get(b) ?? 0) - (visibleCards.get(a) ?? 0))[0];
  if (next !== activeTouchCard) {
    if (activeTouchCard) previewControls.get(activeTouchCard)?.stop();
    activeTouchCard = next;
    if (next) previewControls.get(next)?.start();
  }
}

for (const card of cards) {
  let preview: HTMLVideoElement | undefined;
  let previewTimer: number | undefined;
  const endPreview = () => {
    window.clearTimeout(previewTimer);
    card.classList.remove('is-previewing');
    preview?.pause();
    preview?.remove();
    preview = undefined;
  };
  const startPreview = () => {
    const src = card.dataset.preview;
    if (!src || preview || reducedMotion.matches || connection?.saveData || demo?.open || document.hidden) return;
    const video = document.createElement('video');
    preview = video;
    video.className = 'ai-product-preview';
    video.muted = true;
    const isTouch = touchOnly.matches;
    video.loop = !isTouch;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('playing', () => {
      if (preview !== video) return;
      card.classList.add('is-previewing');
      if (isTouch) previewTimer = window.setTimeout(endPreview, 4400);
    }, { once: true });
    video.addEventListener('ended', endPreview, { once: true });
    video.src = src;
    card.querySelector('.ai-product-caption')?.before(video);
    void video.play().catch(() => {
      if (preview === video) endPreview();
    });
  };

  previewControls.set(card, { start: startPreview, stop: endPreview });
  card.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse' && !touchOnly.matches) startPreview(); });
  card.addEventListener('pointerleave', () => { if (!touchOnly.matches) endPreview(); });
  card.addEventListener('focus', () => { if (card.matches(':focus-visible') && !touchOnly.matches) startPreview(); });
  card.addEventListener('blur', () => { if (!touchOnly.matches) endPreview(); });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) endPreview(); });
  connection?.addEventListener('change', () => { if (connection.saveData) endPreview(); });

  if (!demo || !demoTitle || !demoMedia || typeof demo.showModal !== 'function') continue;
  card.setAttribute('aria-haspopup', 'dialog');
  card.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    endPreview();
    const isMythos = card.dataset.product === 'mythos';
    const title = card.dataset.title ?? (isMythos ? 'MythOS reel' : 'RenovAgent demo');
    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.src = card.href;
    player.poster = card.dataset.poster ?? (isMythos ? '/ai-media/mythos-reel.jpg' : '/ai-media/renovagent-demo-30.jpg');
    player.setAttribute('aria-label', title);
    if (isMythos) {
      const captions = document.createElement('track');
      captions.kind = 'captions';
      captions.src = '/ai-media/mythos-reel.vtt';
      captions.srclang = 'en';
      captions.label = 'English';
      player.append(captions);
    }
    demoTitle.textContent = title;
    demoMedia.replaceChildren(player);
    demo.showModal();
    syncTouchPreview();
    void player.play().catch(() => { /* Native controls still allow playback. */ });
  });
}
demo?.addEventListener('close', () => {
  demoMedia?.querySelector('video')?.pause();
  demoMedia?.replaceChildren();
  syncTouchPreview();
});
demo?.addEventListener('click', (event) => { if (event.target === demo) demo.close(); });

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      visibleCards.set(entry.target as HTMLAnchorElement, entry.intersectionRatio);
    }
    syncTouchPreview();
  }, { threshold: [0, minVisible, .9, 1], rootMargin: '-64px 0px 0px' });
  const watchTouch = () => {
    observer.disconnect();
    visibleCards.clear();
    if (touchOnly.matches) cards.forEach(card => observer.observe(card));
    syncTouchPreview();
  };
  watchTouch();
  touchOnly.addEventListener('change', watchTouch);
  reducedMotion.addEventListener('change', syncTouchPreview);
  connection?.addEventListener('change', syncTouchPreview);
  document.addEventListener('visibilitychange', syncTouchPreview);
}
