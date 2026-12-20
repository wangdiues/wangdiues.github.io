// One accessible control governs both the fixed page film and the hero.
export function initAmbientVideos() {
  const videos = [...document.querySelectorAll<HTMLVideoElement>(
    '.hero-media-video, .video-background video'
  )];
  const control = document.querySelector<HTMLButtonElement>('#film');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  let playing = !connection?.saveData && !/^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? '');

  function update() {
    if (!control) return;
    control.hidden = motion.matches;
    const label = playing ? 'Pause video' : 'Play video';
    control.title = label;
    control.setAttribute('aria-label', label);
    control.querySelector('span')!.textContent = playing ? 'Ⅱ' : '▶';
  }

  async function sync() {
    update();
    if (document.hidden || motion.matches || !playing) {
      videos.forEach(video => video.pause());
      return;
    }
    const attempts = await Promise.allSettled(videos.map(video => {
      if (!video.querySelector('source')) {
        video.muted = true;
        for (const src of (video.dataset.sources ?? '').split(' ').filter(Boolean)) {
          const source = document.createElement('source');
          source.src = src;
          source.type = src.endsWith('.webm') ? 'video/webm' : 'video/mp4';
          video.append(source);
        }
        video.load();
      }
      return video.play();
    }));
    if (!document.hidden && !motion.matches && attempts.every(p => p.status === 'rejected')) {
      playing = false;
      update();
    }
  }

  control?.addEventListener('click', () => {
    playing = !playing;
    sync();
  });
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
}
