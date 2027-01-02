/* Optional motion layer. The page is complete without this file.
   Sets html.js (header turns to glass on scroll) and html.js-motion
   (reveals, hero depth, stacking steps, numbers that count up) unless
   reduced motion is asked for. html.zoom-js marks browsers without CSS
   view timelines: there the scroll zoom is driven from here. */
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = !reduced && "IntersectionObserver" in window;
  var zoomJs =
    motion &&
    !(
      window.CSS &&
      CSS.supports &&
      CSS.supports("animation-timeline: view()")
    );

  root.classList.add("js");

  // Store passend zum Handy hervorheben (iPadOS meldet sich als Mac mit Touch).
  // Läuft auch ohne Bewegung (reduced motion), darum nicht in init().
  function markStore() {
    var storeGrid = document.querySelector("[data-store-grid]");
    if (!storeGrid) return;
    var ua = navigator.userAgent;
    var platform = /android/i.test(ua)
      ? "android"
      : /iPhone|iPad|iPod/.test(ua) ||
          (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
        ? "ios"
        : null;
    if (platform) {
      storeGrid.setAttribute("data-platform", platform);
      var match = storeGrid.querySelector('[data-store="' + platform + '"]');
      if (match) match.classList.add("is-match");
    }
  }
  if (motion) root.classList.add("js-motion");
  if (zoomJs) root.classList.add("zoom-js");

  function clamp(value) {
    return value < 0 ? 0 : value > 1 ? 1 : value;
  }

  // Writes a custom property only when its value changed
  function setVar(el, name, value) {
    var text = value.toFixed(3);
    var seen = el.__vars || (el.__vars = {});
    if (seen[name] === text) return;
    seen[name] = text;
    el.style.setProperty(name, text);
  }

  /* Numbers: "31¾ h" counts 0 h, 1 h ... 31 h and ends on the exact text */
  function readCount(el) {
    var text = el.textContent.replace(/\s+/g, " ").trim();
    var match = /^(\d+)\S*(.*)$/.exec(text);
    if (!match) return null;
    return { el: el, to: Number(match[1]), unit: match[2], text: text, shown: text };
  }

  function showCount(count, progress) {
    var eased = 1 - Math.pow(1 - clamp(progress), 3);
    var next =
      progress >= 1 ? count.text : Math.round(count.to * eased) + count.unit;
    if (next === count.shown) return;
    count.shown = next;
    count.el.textContent = next;
  }

  function runCount(count) {
    var duration = Math.min(1500, 600 + count.to * 14);
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var progress = (now - start) / duration;
      showCount(count, progress);
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.setTimeout(function () {
      window.requestAnimationFrame(tick);
    }, count.delay);
  }

  function init() {
    var header = document.querySelector(".site-header");
    var scene = document.querySelector(".scene");
    var hero = document.querySelector(".hero");
    var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
    var stacked = window.matchMedia(
      "(min-width: 900px) and (min-height: 700px)",
    );
    var zoomFrames = []; // picture frames in view, zoom fallback only
    var ticking = false;

    function onFrame() {
      ticking = false;
      var y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (!motion) return;

      // Read everything first, write after: no layout work in between
      var viewport = window.innerHeight;
      var heroHeight = hero ? hero.offsetHeight : 0;
      var rects = stacked.matches
        ? steps.map(function (step) {
            return step.getBoundingClientRect();
          })
        : null;
      var zooms = zoomFrames.map(function (frame) {
        var rect = frame.getBoundingClientRect();
        // Same range as the CSS path: cover 0% to cover 38%
        return clamp((viewport - rect.top) / (viewport + rect.height) / 0.38);
      });

      if (scene && heroHeight && y < heroHeight) {
        setVar(scene, "--sp", clamp(y / heroHeight));
      }
      steps.forEach(function (step, index) {
        var next = rects && rects[index + 1];
        setVar(
          step,
          "--cover",
          next
            ? clamp((rects[index].bottom - next.top) / rects[index].height)
            : 0,
        );
      });
      zoomFrames.forEach(function (frame, index) {
        setVar(frame, "--z", zooms[index]);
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

    if (zoomJs) {
      var zoomWatch = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var at = zoomFrames.indexOf(entry.target);
          if (entry.isIntersecting && at < 0) zoomFrames.push(entry.target);
          if (!entry.isIntersecting && at >= 0) zoomFrames.splice(at, 1);
        });
        requestFrame();
      });
      document
        .querySelectorAll(".step__art, .benefit__art")
        .forEach(function (el) {
          zoomWatch.observe(el);
        });
    }

    /* Count-up. Hero numbers follow the time of the hero loop, so they
       count on every round; all others count once when they come into view. */
    var cover = scene && scene.querySelector(".scene__cover");
    var loop = cover && cover.getAnimations ? cover.getAnimations()[0] : null;
    var loopCounts = [];
    var viewCounts = [];
    var loopVisible = false;
    var loopRunning = false;

    document.querySelectorAll("[data-count]").forEach(function (el) {
      var count = readCount(el);
      if (!count) return;
      var span = (el.getAttribute("data-count-loop") || "").split(" ");
      if (loop && span.length === 2) {
        count.from = Number(span[0]);
        count.until = Number(span[1]);
        loopCounts.push(count);
      } else {
        count.delay = Number(el.getAttribute("data-count-delay") || 0);
        viewCounts.push(count);
        showCount(count, 0);
      }
    });

    function loopFrame() {
      if (!loopVisible) {
        loopRunning = false;
        return;
      }
      var progress = loop.effect.getComputedTiming().progress;
      loopCounts.forEach(function (count) {
        showCount(
          count,
          progress === null
            ? 1
            : (progress - count.from) / (count.until - count.from),
        );
      });
      window.requestAnimationFrame(loopFrame);
    }

    /* A number starts when it is seen itself, or when a good part of its
       picture is: numbers in a cropped corner would otherwise stay on 0. */
    var counter = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var frame = entry.target;
          var whole = !frame.hasAttribute("data-count");
          if (whole && entry.intersectionRatio < 0.25) return;
          observer.unobserve(frame);
          viewCounts.forEach(function (count) {
            if (count.started) return;
            if (whole ? !frame.contains(count.el) : count.el !== frame) return;
            count.started = true;
            runCount(count);
          });
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: [0, 0.25] },
    );
    var frames = [];
    viewCounts.forEach(function (count) {
      var frame = count.el.closest(".device, .window, .sheet");
      counter.observe(count.el);
      if (frame && frames.indexOf(frame) < 0) {
        frames.push(frame);
        counter.observe(frame);
      }
    });

    var pause = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        if (!entry.target.hasAttribute("data-scene") || !loopCounts.length) {
          return;
        }
        loopVisible = entry.isIntersecting;
        if (loopVisible && !loopRunning) {
          loopRunning = true;
          window.requestAnimationFrame(loopFrame);
        }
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
    document.addEventListener("DOMContentLoaded", markStore);
    document.addEventListener("DOMContentLoaded", init);
  } else {
    markStore();
    init();
  }
})();
