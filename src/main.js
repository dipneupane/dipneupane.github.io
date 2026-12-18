(function () {
  var now = new Date();

  // Years of experience, counted from the first role (March 2016).
  var years = Math.floor((now - new Date(2016, 2, 1)) / (365.25 * 24 * 3600 * 1000));
  document.querySelectorAll("[data-years]").forEach(function (el) { el.textContent = years; });

  // Role lengths, e.g. "2 yrs 3 mos" (both end months counted).
  function parse(ym) { var p = ym.split("-"); return { y: +p[0], m: +p[1] }; }
  document.querySelectorAll(".job__len[data-start]").forEach(function (el) {
    var s = parse(el.dataset.start);
    var e = el.dataset.end ? parse(el.dataset.end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
    var months = (e.y - s.y) * 12 + (e.m - s.m) + 1;
    var y = Math.floor(months / 12), m = months % 12, out = [];
    if (y) out.push(y + (y === 1 ? " yr" : " yrs"));
    if (m) out.push(m + (m === 1 ? " mo" : " mos"));
    el.textContent = out.join(" ");
  });

  document.getElementById("year").textContent = now.getFullYear();

  // Kathmandu local time (UTC+5:45).
  var clock = document.getElementById("clock");
  function tick() {
    try {
      clock.textContent = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit"
      });
    } catch (e) {
      clock.textContent = "UTC+5:45";
    }
  }
  tick();
  setInterval(tick, 30000);

  // Nav: border once scrolled, and highlight Tech / Fitness for the section in view.
  var nav = document.querySelector(".nav");
  var tech = document.querySelector(".switch__item--tech");
  var fit = document.querySelector(".switch__item--fit");
  var zones = [
    [document.getElementById("tech"), document.getElementById("writing"), tech],
    [document.getElementById("fitness"), document.getElementById("fitness"), fit]
  ];
  var ticking = false;
  function update() {
    ticking = false;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    var mid = window.innerHeight / 2;
    zones.forEach(function (z) {
      var on = z[0].getBoundingClientRect().top <= mid && z[1].getBoundingClientRect().bottom > mid;
      z[2].classList.toggle("is-active", on);
    });
  }
  update();
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);
})();
