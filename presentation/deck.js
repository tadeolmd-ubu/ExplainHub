(() => {
  "use strict";

  const stage = document.getElementById("stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const bar = document.getElementById("progressBar");
  const total = slides.length;

  let index = 0;
  let frame = 0;

  const clamp = (value) => Math.min(Math.max(value, 0), total - 1);

  function fit() {
    frame = 0;
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.setProperty("--scale", String(Math.max(scale, 0.1)));
  }

  function requestFit() {
    if (frame) return;
    frame = window.requestAnimationFrame(fit);
  }

  function show(next, syncHash = true) {
    index = clamp(next);

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
      const pager = slide.querySelector(".pager");
      if (pager) pager.textContent = `${i + 1} / ${total}`;
    });

    if (bar) bar.style.width = `${((index + 1) / total) * 100}%`;

    const title = slides[index].dataset.title || "ExplainHub";
    document.title = `${title} — ExplainHub`;

    if (syncHash) {
      const hash = `#${index + 1}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", hash);
      }
    }
  }

  function next() {
    show(index + 1);
  }

  function prev() {
    show(index - 1);
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      return;
    }
    document.documentElement.requestFullscreen?.().catch(() => {});
  }

  function fromHash() {
    const parsed = Number.parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(parsed) ? clamp(parsed - 1) : 0;
  }

  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
      case "Spacebar":
        event.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        event.preventDefault();
        prev();
        break;
      case "Home":
        event.preventDefault();
        show(0);
        break;
      case "End":
        event.preventDefault();
        show(total - 1);
        break;
      case "f":
      case "F":
        event.preventDefault();
        toggleFullscreen();
        break;
      default:
        break;
    }
  });

  window.addEventListener("hashchange", () => {
    show(fromHash(), false);
  });

  window.addEventListener("resize", requestFit);
  window.addEventListener("orientationchange", requestFit);

  fit();
  show(fromHash(), false);
})();
