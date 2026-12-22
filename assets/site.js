(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||!('IntersectionObserver' in window))return;
  document.documentElement.classList.add('js-motion');
  var reveal=new IntersectionObserver(function(entries,observer){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{rootMargin:'0px 0px -7% 0px',threshold:.08});
  document.querySelectorAll('[data-reveal]').forEach(function(el){reveal.observe(el)});
  var pause=new IntersectionObserver(function(entries){entries.forEach(function(entry){entry.target.classList.toggle('is-offscreen',!entry.isIntersecting)});});
  document.querySelectorAll('[data-float]').forEach(function(el){pause.observe(el)});
})();
