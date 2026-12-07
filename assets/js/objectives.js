// Research objectives cycle: hovering a circle or its description lights up both,
// with the arrows touching that circle. When idle, the highlight steps around the cycle.
(function () {
  var root = document.querySelector(".objectives-cycle");
  if (!root) return;
  var targets = root.querySelectorAll("[data-obj]");
  var arcs = root.querySelectorAll(".cycle-arc");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 1, timer = null;

  function activate(n) {
    current = n;
    targets.forEach(function (el) { el.classList.toggle("active", el.dataset.obj === String(n)); });
    arcs.forEach(function (a) { a.classList.toggle("lit", a.dataset.link.split(" ").indexOf(String(n)) !== -1); });
  }
  function start() { if (!reduce && !timer) timer = setInterval(function () { activate(current % 3 + 1); }, 3200); }
  function stop() { clearInterval(timer); timer = null; }

  targets.forEach(function (el) {
    el.addEventListener("mouseenter", function () { stop(); activate(+el.dataset.obj); });
  });
  root.addEventListener("mouseleave", start);
  activate(1);
  start();
})();
