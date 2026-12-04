// Keeps the frozen masthead out of the way while reading.
// Once the page is scrolled a little, the bar turns slim. It slides away while
// you scroll down and comes back as soon as you scroll up. Without JS the bar
// simply stays frozen at full height (css/style.css).

const band = document.querySelector(".masthead");

if (band) {
  const SLIM_AT = 64; // px scrolled before the bar turns slim
  const NUDGE = 8; // ignore tiny moves (trackpad jitter, rubber-band bounce)
  let last = Math.max(0, window.scrollY);
  let queued = false;

  const update = () => {
    queued = false;
    const y = Math.max(0, window.scrollY);
    const slim = y > SLIM_AT;
    band.classList.toggle("is-slim", slim);

    if (!slim || band.contains(document.activeElement)) {
      band.classList.remove("is-hidden");
    } else if (y > last + NUDGE) {
      band.classList.add("is-hidden");
    } else if (y < last - NUDGE) {
      band.classList.remove("is-hidden");
    } else {
      return; // small move: keep the old reference point so slow scrolls still count
    }
    last = y;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  // Tabbing into the menu always brings the bar back.
  band.addEventListener("focusin", () => band.classList.remove("is-hidden"));

  update();
}
