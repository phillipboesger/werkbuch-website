(function () {
  var header = document.querySelector(".site-header");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateHeader() {
    if (header) header.classList.toggle("is-compact", window.scrollY > 24);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (reduced || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-motion");

  var reveal = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -7% 0px", threshold: 0.08 },
  );

  document
    .querySelectorAll("[data-reveal], [data-stagger]")
    .forEach(function (el) {
      reveal.observe(el);
    });

  var pause = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
  });
  document.querySelectorAll("[data-float], .flow").forEach(function (el) {
    pause.observe(el);
  });

  var chip = document.querySelector(".sync-chip");
  if (chip) {
    var label = chip.querySelector(".sync-label");
    var syncState = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          label.textContent = "synchronisiert";
          chip.classList.add("is-synced");
          window.setTimeout(function () {
            label.textContent = "offline gespeichert";
            chip.classList.remove("is-synced");
          }, 2400);
        });
      },
      { threshold: 0.8 },
    );
    syncState.observe(chip);
  }
})();
