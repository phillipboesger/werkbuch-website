/* Optional motion layer. The page is complete without this file.
   Sets html.js (header turns to glass on scroll) and html.js-motion
   (reveals, hero depth, stacking steps) unless reduced motion is asked for. */
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = !reduced && "IntersectionObserver" in window;

  root.classList.add("js");
  if (motion) root.classList.add("js-motion");

  function clamp(value) {
    return value < 0 ? 0 : value > 1 ? 1 : value;
  }

  function init() {
    var header = document.querySelector(".site-header");
    var scene = document.querySelector(".scene");
    var hero = document.querySelector(".hero");
    var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
    var stacked = window.matchMedia(
      "(min-width: 900px) and (min-height: 700px)",
    );
    var ticking = false;

    function onFrame() {
      ticking = false;
      var y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (!motion) return;

      if (scene && hero && y < hero.offsetHeight) {
        scene.style.setProperty(
          "--sp",
          clamp(y / hero.offsetHeight).toFixed(3),
        );
      }

      steps.forEach(function (step, index) {
        var next = steps[index + 1];
        var cover = 0;
        if (next && stacked.matches) {
          var rect = step.getBoundingClientRect();
          cover = clamp(
            (rect.bottom - next.getBoundingClientRect().top) / rect.height,
          );
        }
        step.style.setProperty("--cover", cover.toFixed(3));
      });
    }

    function requestFrame() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(onFrame);
    }

    onFrame();
    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", requestFrame);

    if (!motion) return;

    var reveal = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          // Also show what is already above the viewport (deep links)
          if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) {
            return;
          }
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      reveal.observe(el);
    });

    var pause = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    });
    document
      .querySelectorAll("[data-scene], .benefit__art, .window")
      .forEach(function (el) {
        pause.observe(el);
      });

    // Pointer depth on the hero, only for mouse and trackpad
    if (
      scene &&
      hero &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      var target = { x: 0, y: 0 };
      var current = { x: 0, y: 0 };
      var running = false;

      var ease = function () {
        current.x += (target.x - current.x) * 0.08;
        current.y += (target.y - current.y) * 0.08;
        scene.style.setProperty("--mx", current.x.toFixed(3));
        scene.style.setProperty("--my", current.y.toFixed(3));
        if (
          Math.abs(target.x - current.x) > 0.002 ||
          Math.abs(target.y - current.y) > 0.002
        ) {
          window.requestAnimationFrame(ease);
        } else {
          running = false;
        }
      };

      var aim = function (x, y) {
        target.x = x;
        target.y = y;
        if (running) return;
        running = true;
        window.requestAnimationFrame(ease);
      };

      hero.addEventListener("pointermove", function (event) {
        var rect = hero.getBoundingClientRect();
        aim(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          ((event.clientY - rect.top) / rect.height) * 2 - 1,
        );
      });
      hero.addEventListener("pointerleave", function () {
        aim(0, 0);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
