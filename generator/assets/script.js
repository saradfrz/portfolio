/* Browser-only enhancements. All portfolio content is rendered by Python. */
(() => {
  "use strict";
  const data = document.getElementById("typing-data");
  const out = document.getElementById("typed");
  const lines = JSON.parse(data.textContent);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  function startTyping() {
    clearTimeout(timer);
    if (!lines.length) { out.textContent = ""; return; }
    if (motion.matches) { out.textContent = lines[0]; return; }
    let line = 0, pos = 0, deleting = false;
    out.textContent = "";
    function tick() {
      const text = lines[line];
      pos += deleting ? -1 : 1;
      out.textContent = text.slice(0, pos);
      let delay = deleting ? 22 : 55;
      if (!deleting && pos === text.length) { deleting = true; delay = 1700; }
      else if (deleting && pos === 0) { deleting = false; line = (line + 1) % lines.length; delay = 350; }
      timer = setTimeout(tick, delay);
    }
    tick();
  }
  startTyping();
  motion.addEventListener("change", startTyping);
  // External shields.io badges degrade to text chips when unavailable.
  for (const img of document.querySelectorAll("img.badge")) {
    const fallback = () => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = img.alt;
      img.replaceWith(chip);
    };
    img.addEventListener("error", fallback, { once: true });
    if (img.complete && !img.naturalWidth) fallback();
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();

(function setupPostCarousel() {
  const posts = document.querySelector(".latest-posts");
  if (!posts) return;
  const list = posts.querySelector(".post-list");
  const cards = Array.from(list.querySelectorAll(".post-card"));
  if (cards.length < 2) return;

  const controls = document.createElement("div");
  controls.className = "post-controls";
  let current = 0;

  function button(label, action, path) {
    const el = document.createElement("button");
    el.type = "button";
    el.setAttribute("aria-label", label);
    el.addEventListener("click", action);
    if (path) {
      el.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
    } else {
      el.className = "post-dot";
    }
    controls.append(el);
    return el;
  }

  button("Previous post", () => show(current - 1), "M11 4l-5 5 5 5");
  const dots = cards.map((card, i) =>
    button("Show " + card.querySelector("h4").textContent, () => show(i)));
  button("Next post", () => show(current + 1), "M7 4l5 5-5 5");

  function show(index) {
    const moveFocus = cards[current] === document.activeElement;
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      card.toggleAttribute("inert", i !== current);
      if (i === current) dots[i].setAttribute("aria-current", "true");
      else dots[i].removeAttribute("aria-current");
    });
    if (moveFocus) cards[current].focus({ preventScroll: true });
  }

  posts.classList.add("has-carousel");
  list.before(controls);
  show(0);
  list.setAttribute("aria-live", "polite");
  posts.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  let start;
  list.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  list.addEventListener("touchend", event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
