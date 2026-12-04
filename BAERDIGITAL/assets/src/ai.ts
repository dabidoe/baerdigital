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

for (const card of document.querySelectorAll<HTMLAnchorElement>('[data-product]')) {
  let preview: HTMLVideoElement | undefined;
  const endPreview = () => {
    card.classList.remove('is-previewing');
    preview?.pause();
    preview?.remove();
    preview = undefined;
  };
  const startPreview = () => {
    const src = card.dataset.preview;
    if (!src || preview || reducedMotion.matches || connection?.saveData || demo?.open) return;
    const video = document.createElement('video');
    preview = video;
    video.className = 'ai-product-preview';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('playing', () => {
      if (preview === video) card.classList.add('is-previewing');
    });
    video.src = src;
    card.querySelector('.ai-product-logo')?.before(video);
    void video.play().catch(() => { if (preview === video) endPreview(); });
  };

  card.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') startPreview(); });
  card.addEventListener('pointerleave', endPreview);
  card.addEventListener('focus', () => { if (card.matches(':focus-visible')) startPreview(); });
  card.addEventListener('blur', endPreview);
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) endPreview(); });
  connection?.addEventListener('change', () => { if (connection.saveData) endPreview(); });

  if (!demo || !demoTitle || !demoMedia || typeof demo.showModal !== 'function') continue;
  card.setAttribute('aria-haspopup', 'dialog');
  card.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    endPreview();
    const isMythos = card.dataset.product === 'mythos';
    const title = isMythos ? 'MythOS reel' : 'RenovAgent demo';
    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.src = card.href;
    player.poster = isMythos ? '/ai-media/mythos-reel.jpg' : '/ai-media/renovagent-demo-30.jpg';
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
    void player.play().catch(() => { /* Native controls still allow playback. */ });
  });
}
demo?.addEventListener('close', () => {
  demoMedia?.querySelector('video')?.pause();
  demoMedia?.replaceChildren();
});
demo?.addEventListener('click', (event) => { if (event.target === demo) demo.close(); });
