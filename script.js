// Ritar signalen (sinus + fyrkantsvåg) på startsidan och tonar in innehåll vid scroll.
// Du behöver inte ändra något här.

(function () {
  var svg = document.getElementById("signal");
  if (svg) {
    var W = 2400, P = 300, sine = "M0,80", square = "M0,125";
    for (var x = 0; x <= W; x += 6) {
      sine += " L" + x + "," + (80 - 45 * Math.sin(2 * Math.PI * x / P)).toFixed(1);
    }
    for (var s = 0; s < W; s += P) {
      square += " L" + s + ",125 L" + s + ",95 L" + (s + P / 2) + ",95 L" + (s + P / 2) + ",125";
    }
    square += " L" + W + ",125";
    svg.innerHTML =
      '<path class="square" d="' + square + '" fill="none" stroke-width="2"/>' +
      '<path class="sine" d="' + sine + '" fill="none" stroke-width="2.5"/>';
  }

  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("show"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("show"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
