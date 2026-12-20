// Decorative background clips. The markup ships only a poster; a clip is
// attached here when the device can comfortably afford it, so phones,
// data-saver users, slow connections, and reduced-motion users keep the still.

type ConnectionNavigator = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

function canPlayAmbientVideo(): boolean {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!matchMedia("(min-width: 768px)").matches) return false;
  const connection = (navigator as ConnectionNavigator).connection;
  if (connection?.saveData) return false;
  return !/^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? "");
}

function attach(video: HTMLVideoElement) {
  for (const src of (video.dataset.sources ?? "").split(" ").filter(Boolean)) {
    const source = document.createElement("source");
    source.src = src;
    source.type = src.endsWith(".webm") ? "video/webm" : "video/mp4";
    video.append(source);
  }
  const control = document.querySelector<HTMLButtonElement>('#film');
  let paused = false;
  if (control) {
    control.hidden = false;
    const update = () => { control.textContent = video.paused ? 'Play video' : 'Pause video'; };
    video.addEventListener('play', update);
    video.addEventListener('pause', update);
    control.onclick = () => {
      paused = !video.paused;
      if (paused) video.pause();
      else video.play().catch(update);
    };
    update();
  }
  video.load();
  if (!document.hidden) video.play().catch(() => {});

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
    else if (!paused) video.play().catch(() => {});
  });
}

/** `afterLoad` waits until the page itself has finished loading. */
export function initAmbientVideos(selector: string, afterLoad = false) {
  if (!canPlayAmbientVideo()) return;
  const start = () =>
    document.querySelectorAll<HTMLVideoElement>(selector).forEach(attach);

  if (!afterLoad || document.readyState === "complete") start();
  else addEventListener("load", start, { once: true });
}
