/* ==========================================================================
   Behaviour: nav, typing headline, reveals, counters, neural canvas
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- Year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state + mobile toggle + active link ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");

  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  var navAnchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          ro.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      ro.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = +el.getAttribute("data-count"), t0 = null;
        co.unobserve(el);
        (function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1200, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { c.textContent = "0"; co.observe(c); });
  }

  /* ---------- Typing headline ---------- */
  var typed = document.getElementById("typed");
  var typingTimer = null;

  function roles() {
    var r = window.I18N ? window.I18N.t("hero.roles") : null;
    return Array.isArray(r) && r.length ? r : [typed.textContent];
  }

  function startTyping() {
    clearTimeout(typingTimer);
    var list = roles();
    if (reduceMotion) { typed.textContent = list[0]; return; }
    var i = 0, j = 0, deleting = false;
    typed.textContent = "";
    (function tick() {
      var word = list[i % list.length];
      if (!deleting) {
        j++;
        typed.textContent = word.slice(0, j);
        if (j === word.length) { deleting = true; typingTimer = setTimeout(tick, 1800); return; }
        typingTimer = setTimeout(tick, 55 + Math.random() * 45);
      } else {
        j--;
        typed.textContent = word.slice(0, j);
        if (j === 0) { deleting = false; i++; typingTimer = setTimeout(tick, 350); return; }
        typingTimer = setTimeout(tick, 28);
      }
    })();
  }
  if (typed) {
    startTyping();
    if (window.I18N) window.I18N.onChange(startTyping);
  }

  /* ---------- Neural network canvas ---------- */
  var canvas = document.getElementById("neural");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var hero = canvas.parentElement;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, nodes = [], running = true, visible = true, rafId = null;
  var mouse = { x: -9999, y: -9999 };
  var COLORS = ["247,92,126", "157,78,221", "63,208,255"];
  var LINK = 140;

  function resize() {
    var r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var count = Math.round(Math.min(110, Math.max(36, (W * H) / 14000)));
    nodes = [];
    for (var k = 0; k < count; k++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.8,
        c: COLORS[k % COLORS.length],
        phase: Math.random() * Math.PI * 2
      });
    }
    if (reduceMotion) draw(0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    var n = nodes.length, a, b, dx, dy, d2, d, alpha, i, j;

    for (i = 0; i < n; i++) {
      a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        // gentle attraction to cursor
        dx = mouse.x - a.x; dy = mouse.y - a.y; d2 = dx * dx + dy * dy;
        if (d2 < 200 * 200) { a.x += dx * 0.004; a.y += dy * 0.004; }
      }
    }

    // edges
    for (i = 0; i < n; i++) {
      a = nodes[i];
      for (j = i + 1; j < n; j++) {
        b = nodes[j];
        dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy;
        if (d2 < LINK * LINK) {
          d = Math.sqrt(d2);
          alpha = (1 - d / LINK) * 0.35;
          ctx.strokeStyle = "rgba(" + a.c + "," + alpha + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      // edges to cursor
      dx = a.x - mouse.x; dy = a.y - mouse.y; d2 = dx * dx + dy * dy;
      if (d2 < 180 * 180) {
        alpha = (1 - Math.sqrt(d2) / 180) * 0.6;
        ctx.strokeStyle = "rgba(63,208,255," + alpha + ")";
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }

    // nodes ("neurons" pulsing)
    for (i = 0; i < n; i++) {
      a = nodes[i];
      var pulse = reduceMotion ? 0.7 : 0.55 + 0.45 * Math.sin(time * 0.002 + a.phase);
      ctx.fillStyle = "rgba(" + a.c + "," + (0.5 + pulse * 0.5) + ")";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r + pulse * 0.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  function loop(time) {
    if (!running || !visible) { rafId = null; return; }
    draw(time);
    rafId = requestAnimationFrame(loop);
  }
  function start() { if (!reduceMotion && !rafId && running && visible) rafId = requestAnimationFrame(loop); }

  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(resize, 150);
  });
  hero.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });

  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    start();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      start();
    }).observe(hero);
  }

  resize();
  start();
})();
