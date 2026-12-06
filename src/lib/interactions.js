// Ported from ../../../assets/main.js; Lenis comes from npm instead of assets/vendor.
import Lenis from "lenis";

/* =========================================================
   DAVFIN — Interactions
   ========================================================= */
let started = false;

// Runs once per document after hydration (guarded against StrictMode double effects).
export function initInteractions() {
  if (started) return;
  started = true;
  const doc = document.documentElement;
  doc.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Header: scrolled + hide on scroll down ---------- */
  const header = $(".site-header");
  const bar = $(".progress span");
  let lastY = 0,
    ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    const menuOpen = $(".menu-toggle")?.getAttribute("aria-expanded") === "true";
    header.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 400);
    lastY = y;
    const max = doc.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    updateSteps();
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  /* ---------- Smooth scroll (Lenis) ---------- */
  // Same feel as the reference: long, exponential ease-out. Native scroll for reduced motion.
  let lenis = null;
  if (!reduceMotion && typeof Lenis === "function") {
    lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    const lenisRaf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(lenisRaf);
    };
    requestAnimationFrame(lenisRaf);
  }
  // In-page anchors glide to their target, clearing the fixed header
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    const id = a.getAttribute("href");
    if (id === "#") return;
    const target = id === "#top" ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: target === 0 ? 0 : -(header.offsetHeight - 1) });
    if (history.replaceState) history.replaceState(null, "", id);
  });

  /* ---------- Mobile menu ---------- */
  const toggle = $(".menu-toggle");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- Active nav link ---------- */
  const navLinks = $$(".nav a");
  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  navLinks.forEach((a) => {
    const s = $(a.getAttribute("href"));
    if (s) sectionObs.observe(s);
  });

  /* ---------- Crosshair corner markers ---------- */
  $$("[data-corners]").forEach((el) =>
    ["tl", "tr", "bl", "br"].forEach((c) => {
      const s = document.createElement("span");
      s.className = "plus " + c;
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
    }),
  );

  /* ---------- Auto-stagger grouped reveals ---------- */
  $$(
    ".solutions, .why-grid, .svc-groups, .svc-group-stack, .stats, .steps, .faq-list, .roles, .contact-list",
  ).forEach((group) => {
    $$(":scope > .reveal", group).forEach((el, i) =>
      el.style.setProperty("--d", `${Math.min(i, 8) * 0.08}s`),
    );
  });

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          revealObs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  $$(".reveal").forEach((el) => revealObs.observe(el));

  /* ---------- Steps progress line ---------- */
  const steps = $(".steps");
  const stepItems = $$(".step");
  function updateSteps() {
    if (!steps) return;
    const r = steps.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    steps.style.setProperty("--p", p.toFixed(3));
    stepItems.forEach((s) => s.classList.toggle("is-in-step", s.getBoundingClientRect().top < mid));
    stepItems.forEach((s) => {
      if (s.getBoundingClientRect().top < mid) s.classList.add("is-in");
    });
  }

  /* ---------- Word-by-word statement highlight ---------- */
  $$(".split-words").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", words.join(" "));
    el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(" ");
    const spans = $$(".w", el);
    if (reduceMotion) {
      spans.forEach((s) => s.classList.add("on"));
      return;
    }
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  });

  /* ---------- Count-up stats ---------- */
  const countObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        countObs.unobserve(el);
        const to = parseFloat(el.dataset.to);
        const dec = parseInt(el.dataset.decimals || "0", 10);
        if (reduceMotion) {
          el.textContent = to.toFixed(dec);
          return;
        }
        const dur = 1800;
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const e = 1 - Math.pow(1 - k, 4);
          el.textContent = (to * e).toFixed(dec);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.6 },
  );
  $$(".count").forEach((el) => countObs.observe(el));

  /* ---------- Spotlight cards ---------- */
  $$(".card-spot, .form.card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
    });
  });

  /* ---------- Hero canvas: flowing market lines ---------- */
  const canvas = $(".hero-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w,
      h,
      dpr,
      lines = [],
      raf,
      visible = true,
      mouse = { x: 0.5, y: 0.5 };
    const LINE_COUNT = 5;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lines = Array.from({ length: LINE_COUNT }, (_, i) => ({
        base: h * (0.35 + i * 0.07),
        amp: 30 + Math.random() * 60,
        freq: 0.0015 + Math.random() * 0.002,
        speed: 0.00015 + Math.random() * 0.0003,
        phase: Math.random() * 1000,
        alpha: 0.05 + (i / LINE_COUNT) * 0.16,
      }));
    };
    // Smooth pseudo-random walk (layered sines) to mimic a price series
    const series = (x, l, t) =>
      Math.sin(x * l.freq + t * l.speed * 6 + l.phase) * l.amp +
      Math.sin(x * l.freq * 2.7 + t * l.speed * 9 + l.phase * 1.3) * l.amp * 0.35 +
      Math.sin(x * l.freq * 7.1 + t * l.speed * 14) * l.amp * 0.12;
    // Dot-matrix field: slow interference pattern, kept clear behind the headline
    const GAP = 15;
    const field = (t) => {
      const cxm = w * 0.32,
        cym = h * 0.44,
        rx = w * 0.42,
        ry = h * 0.38;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = (x - cxm) / rx,
            dy = (y - cym) / ry;
          const top = Math.min(1, Math.max(0, (y - 90) / 140)); // keep the nav bar clean
          const mask = Math.min(1, Math.max(0, Math.sqrt(dx * dx + dy * dy) - 0.55)) * top;
          if (mask <= 0) continue;
          const v =
            (Math.sin(x * 0.011 + t * 0.00035) +
              Math.cos(y * 0.013 - t * 0.00028) +
              Math.sin((x + y) * 0.006 + t * 0.0002)) /
            3;
          const k = v * mask;
          if (k < 0.12) continue;
          if (k > 0.42) {
            // blue crosses at the crests
            ctx.fillStyle = `rgba(47,128,255,${Math.min(0.85, k * 1.3)})`;
            ctx.fillRect(x - 3, y - 0.5, 7, 1);
            ctx.fillRect(x - 0.5, y - 3, 1, 7);
          } else if (k > 0.26) {
            ctx.fillStyle = `rgba(255,255,255,${k * 0.55})`;
            ctx.fillRect(x - 2.5, y - 0.5, 5, 1);
          } else {
            ctx.fillStyle = `rgba(255,255,255,${k * 0.6})`;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      field(t);
      const shift = (mouse.y - 0.5) * 40;
      lines.forEach((l, i) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = l.base + series(x, l, t) + shift * (i / LINE_COUNT);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          i === LINE_COUNT - 1 ? "rgba(47,128,255,.75)" : `rgba(255,255,255,${l.alpha * 0.8})`;
        ctx.lineWidth = i === LINE_COUNT - 1 ? 1.5 : 1;
        ctx.stroke();
      });
      // Leading point on the brightest line
      const l = lines[LINE_COUNT - 1];
      const px = w * (0.55 + (mouse.x - 0.5) * 0.2);
      const py = l.base + series(px, l, t) + shift;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#5c9cff";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, py, 14 + Math.sin(t * 0.004) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(47,128,255,.45)";
      ctx.stroke();
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(w, py);
      ctx.strokeStyle = "rgba(47,128,255,.35)";
      ctx.stroke();
      ctx.setLineDash([]);
      if (!reduceMotion && visible) raf = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener("resize", () => {
      cancelAnimationFrame(raf);
      resize();
      draw(performance.now());
    });
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.x = e.clientX / window.innerWidth;
        mouse.y = e.clientY / window.innerHeight;
      },
      { passive: true },
    );
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    }).observe(canvas);
    draw(performance.now());
  }

  /* ---------- Line-diagram art inside solution cards ---------- */
  // Each card gets a quiet, schematic drawing of what the solution does.
  const BLUE = "47,128,255";
  const MONO = '500 9px "JetBrains Mono", ui-monospace, monospace';
  const dotGrid = (g, w, h) => {
    g.fillStyle = "rgba(255,255,255,.07)";
    for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) g.fillRect(x, y, 1, 1);
  };
  const dashed = (g, x1, y1, x2, y2, color) => {
    g.setLineDash([3, 4]);
    g.strokeStyle = color;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.setLineDash([]);
  };
  const ART = {
    // Candlestick chart with a live "last price" tag (brokers)
    candles: (g, w, h, t) => {
      const closes = [0.3, 0.36, 0.33, 0.42, 0.4, 0.48, 0.45, 0.52, 0.58, 0.54, 0.62, 0.6, 0.68];
      closes.push(0.72 + Math.sin(t * 0.0015) * 0.035);
      const x0 = w * 0.08,
        x1 = w * 0.76,
        step = (x1 - x0) / closes.length,
        bw = Math.min(10, step * 0.5);
      const py = (v) => h - 20 - ((v - 0.18) / 0.66) * (h - 40);
      let open = 0.26;
      closes.forEach((c, i) => {
        const x = Math.round(x0 + step * (i + 0.5)) + 0.5;
        const up = c >= open,
          last = i === closes.length - 1;
        const hi = Math.max(open, c) + 0.03 + (i % 3) * 0.015,
          lo = Math.min(open, c) - 0.025 - ((i + 1) % 3) * 0.012;
        const stroke = last ? `rgba(${BLUE},.9)` : `rgba(255,255,255,${up ? 0.55 : 0.32})`;
        g.strokeStyle = stroke;
        g.beginPath();
        g.moveTo(x, py(hi));
        g.lineTo(x, py(lo));
        g.stroke();
        const top = py(Math.max(open, c)),
          bh = Math.max(2, py(Math.min(open, c)) - top);
        g.fillStyle = last ? `rgba(${BLUE},.35)` : up ? "rgba(255,255,255,.16)" : "#0b0b0b";
        g.fillRect(x - bw / 2, top, bw, bh);
        g.strokeRect(x - bw / 2, top, bw, bh);
        open = c;
      });
      const y = Math.round(py(open)) + 0.5,
        lx = x0 + step * (closes.length - 0.5) + bw;
      dashed(g, lx, y, w - 52, y, `rgba(${BLUE},.55)`);
      g.fillStyle = `rgb(${BLUE})`;
      g.fillRect(w - 50, y - 8, 46, 16);
      g.fillStyle = "#fff";
      g.font = MONO;
      g.textBaseline = "middle";
      g.fillText((1.08 + open * 0.01).toFixed(4), w - 45, y + 0.5);
    },
    // Evaluation track: equity curve clears the target above the drawdown floor (prop firms)
    challenge: (g, w, h, t, p) => {
      const pts = [
        [0, 0.5],
        [0.08, 0.46],
        [0.16, 0.37],
        [0.24, 0.42],
        [0.32, 0.31],
        [0.4, 0.35],
        [0.48, 0.49],
        [0.56, 0.45],
        [0.64, 0.58],
        [0.72, 0.63],
        [0.8, 0.76],
        [0.88, 0.73],
        [1, 0.84],
      ];
      const target = 0.7,
        floor = 0.2;
      const X = (v) => w * 0.06 + v * w * 0.88,
        Y = (v) => h - 18 - v * (h - 36);
      g.font = MONO;
      g.textBaseline = "bottom";
      dashed(g, X(0), Y(target), X(1), Y(target), `rgba(${BLUE},.5)`);
      dashed(g, X(0), Y(floor), X(1), Y(floor), "rgba(255,255,255,.22)");
      dashed(g, X(0), Y(0.5), X(1), Y(0.5), "rgba(255,255,255,.08)");
      g.fillStyle = `rgba(${BLUE},.85)`;
      g.fillText("TARGET +8%", X(0), Y(target) - 4);
      g.fillStyle = "rgba(255,255,255,.4)";
      g.fillText("MAX DD", X(0), Y(floor) - 4);
      // Where the curve first crosses the target
      let cx = 1;
      for (let i = 1; i < pts.length; i++)
        if (pts[i][1] >= target) {
          const [ax, ay] = pts[i - 1],
            [bx, by] = pts[i];
          cx = ax + ((target - ay) / (by - ay)) * (bx - ax);
          break;
        }
      const path = (from, to, color, width) => {
        g.strokeStyle = color;
        g.lineWidth = width;
        g.lineJoin = "round";
        g.beginPath();
        let started = false;
        for (let i = 0; i < pts.length; i++) {
          const [ax, ay] = pts[i];
          if (ax < from || ax > to) {
            if (i > 0 && pts[i - 1][0] < to && ax > to) {
              const [px, py] = pts[i - 1],
                k = (to - px) / (ax - px);
              g.lineTo(X(to), Y(py + (ay - py) * k));
            }
            continue;
          }
          if (!started && i > 0 && from > pts[i - 1][0]) {
            const [px, py] = pts[i - 1],
              k = (from - px) / (ax - px);
            g.moveTo(X(from), Y(py + (ay - py) * k));
            started = true;
          }
          started ? g.lineTo(X(ax), Y(ay)) : g.moveTo(X(ax), Y(ay));
          started = true;
        }
        g.stroke();
        g.lineWidth = 1;
      };
      path(0, Math.min(p, cx), "rgba(255,255,255,.7)", 1.25);
      if (p > cx) {
        path(cx, p, `rgba(${BLUE},.95)`, 1.5);
        const x = X(cx),
          y = Y(target),
          r = 7 + Math.sin(t * 0.003) * 2.5;
        g.fillStyle = `rgb(${BLUE})`;
        g.beginPath();
        g.arc(x, y, 3.5, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = `rgba(${BLUE},.45)`;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.stroke();
        g.fillStyle = "rgba(255,255,255,.75)";
        g.textBaseline = "top";
        g.fillText("FUNDED", x + 8, y + 8);
      }
    },
    // Multi-PSP routing: deposit fans out to three gateways and settles (payments)
    routing: (g, w, h, t) => {
      const src = [w * 0.12, h / 2],
        dst = [w * 0.88, h / 2];
      const psps = [0.24, 0.5, 0.76].map((k) => [w / 2, 14 + k * (h - 28)]);
      const curve = (a, b) => [a, [(a[0] + b[0]) / 2, a[1]], [(a[0] + b[0]) / 2, b[1]], b];
      const at = ([a, c1, c2, b], u) => {
        const m = 1 - u;
        return [0, 1].map(
          (k) =>
            m * m * m * a[k] + 3 * m * m * u * c1[k] + 3 * m * u * u * c2[k] + u * u * u * b[k],
        );
      };
      const stroke = ([a, c1, c2, b], color, width) => {
        g.strokeStyle = color;
        g.lineWidth = width;
        g.beginPath();
        g.moveTo(...a);
        g.bezierCurveTo(...c1, ...c2, ...b);
        g.stroke();
        g.lineWidth = 1;
      };
      const ACTIVE = 0;
      psps.forEach((q, i) => {
        if (i === ACTIVE) return;
        stroke(curve(src, q), "rgba(255,255,255,.2)", 1);
        stroke(curve(q, dst), "rgba(255,255,255,.2)", 1);
      });
      const legs = [curve(src, psps[ACTIVE]), curve(psps[ACTIVE], dst)];
      legs.forEach((l) => stroke(l, `rgba(${BLUE},.75)`, 1.25));
      psps.forEach(([x, y], i) => {
        g.fillStyle = i === ACTIVE ? `rgba(${BLUE},.3)` : "#0b0b0b";
        g.strokeStyle = i === ACTIVE ? `rgb(${BLUE})` : "rgba(255,255,255,.45)";
        g.fillRect(x - 6, y - 6, 12, 12);
        g.strokeRect(x - 5.5, y - 5.5, 11, 11);
      });
      g.font = MONO;
      g.textBaseline = "middle";
      g.fillStyle = "rgba(255,255,255,.4)";
      g.textAlign = "center";
      ["PSP A", "PSP B", "PSP C"].forEach((s, i) => g.fillText(s, psps[i][0], psps[i][1] - 13));
      [src, dst].forEach(([x, y], i) => {
        g.fillStyle = "#0b0b0b";
        g.strokeStyle = i ? `rgb(${BLUE})` : "rgba(255,255,255,.7)";
        g.beginPath();
        g.arc(x, y, 5, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        if (i) {
          g.strokeStyle = `rgba(${BLUE},.35)`;
          g.beginPath();
          g.arc(x, y, 10, 0, Math.PI * 2);
          g.stroke();
        }
      });
      g.textBaseline = "top";
      g.fillStyle = "rgba(255,255,255,.45)";
      g.textAlign = "center";
      g.fillText("DEPOSIT", src[0], src[1] + 14);
      g.fillText("SETTLED", dst[0], dst[1] + 16);
      g.textAlign = "start";
      // Packet travelling the active route
      const u = (t / 1800) % 2 || 0.6;
      const [x, y] = at(legs[Math.floor(u)], u % 1);
      g.fillStyle = `rgba(${BLUE},.22)`;
      g.beginPath();
      g.arc(x, y, 7, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#7fb0ff";
      g.beginPath();
      g.arc(x, y, 3, 0, Math.PI * 2);
      g.fill();
    },
  };
  $$("canvas.card-canvas").forEach((cv) => {
    const art = ART[cv.dataset.art] || ART.routing;
    const g = cv.getContext("2d");
    let W = 0,
      H = 0,
      raf = 0,
      last = 0,
      start = 0;
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
    };
    const paint = (t) => {
      g.clearRect(0, 0, W, H);
      dotGrid(g, W, H);
      // Draw-in progress (0→1) for art that reveals itself; static art ignores it
      const p = reduceMotion ? 1 : Math.min(1, (t - start) / 1800);
      art(g, W, H, reduceMotion ? 0 : t, 1 - Math.pow(1 - p, 3));
    };
    const tick = (t) => {
      if (!start) start = t;
      if (t - last > 33) {
        last = t;
        paint(t);
      }
      raf = requestAnimationFrame(tick);
    };
    size();
    paint(0);
    new ResizeObserver(() => {
      size();
      paint(last);
    }).observe(cv);
    if (!reduceMotion) {
      new IntersectionObserver(([en]) => {
        cancelAnimationFrame(raf);
        if (en.isIntersecting) raf = requestAnimationFrame(tick);
      }).observe(cv);
    }
  });

  /* ---------- Prefill enquiry type from solution cards ---------- */
  $$("[data-enquiry]").forEach((a) =>
    a.addEventListener("click", () => {
      const r = $(`#contact-form input[name="enquiry"][value="${a.dataset.enquiry}"]`);
      if (r) r.checked = true;
    }),
  );

  /* ---------- Forms ---------- */
  $$(".field select").forEach((s) => {
    const sync = () => s.classList.toggle("has-value", !!s.value);
    s.addEventListener("change", sync);
    sync();
  });

  const MAX_CV = 5 * 1024 * 1024;
  const cvInput = $("#c-cv");
  if (cvInput) {
    const wrap = cvInput.closest(".field");
    const text = $(".file-text", wrap);
    const original = text.innerHTML;
    cvInput.addEventListener("change", () => {
      const f = cvInput.files[0];
      text.innerHTML = f
        ? `<strong>${escapeHtml(f.name)}</strong> <small>${(f.size / 1024 / 1024).toFixed(2)} MB · click to change</small>`
        : original;
      validateField(cvInput);
    });
    ["dragenter", "dragover"].forEach((ev) =>
      wrap.addEventListener(ev, (e) => {
        e.preventDefault();
        wrap.classList.add("dragging");
      }),
    );
    ["dragleave", "drop"].forEach((ev) =>
      wrap.addEventListener(ev, (e) => {
        e.preventDefault();
        wrap.classList.remove("dragging");
      }),
    );
    wrap.addEventListener("drop", (e) => {
      if (e.dataTransfer.files.length) {
        cvInput.files = e.dataTransfer.files;
        cvInput.dispatchEvent(new Event("change"));
      }
    });
  }

  function escapeHtml(s) {
    return s.replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  }

  function errorFor(el) {
    const v = (el.value || "").trim();
    if (el.type === "checkbox")
      return el.required && !el.checked ? "Please accept to continue." : "";
    if (el.required && !v) return "This field is required.";
    if (v && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
      return "Please enter a valid email address.";
    if (v && el.type === "url") {
      try {
        new URL(/^https?:\/\//i.test(v) ? v : "https://" + v);
      } catch {
        return "Please enter a valid URL.";
      }
    }
    if (el.type === "file" && el.files[0]) {
      const f = el.files[0];
      if (f.size > MAX_CV) return "File is larger than 5 MB.";
      if (!/\.(pdf|docx?|DOCX?|PDF)$/.test(f.name)) return "Please upload a PDF, DOC or DOCX file.";
    }
    return "";
  }
  function validateField(el) {
    const msg = errorFor(el);
    const field = el.closest(".field");
    const errEl = field ? $(".err", field) : el.closest("form").querySelector(".consent-err");
    if (field) field.classList.toggle("invalid", !!msg);
    if (errEl) errEl.textContent = msg;
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  $$("form.form").forEach((form) => {
    const inputs = $$("input:not([type=radio]):not([name=_gotcha]), textarea, select", form);
    inputs.forEach((el) => {
      el.addEventListener("blur", () => {
        if (el.value || el.type === "checkbox") validateField(el);
      });
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true") validateField(el);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $(".form-status", form);
      status.className = "form-status";
      status.textContent = "";
      const firstBad = inputs.map((el) => (validateField(el) ? null : el)).find(Boolean);
      if (firstBad) {
        firstBad.focus();
        status.classList.add("bad");
        status.textContent = "Please check the highlighted fields.";
        return;
      }
      if ($("[name=_gotcha]", form).value) return; // bot

      const btn = $("button[type=submit]", form);
      const label = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = "Sending…";

      const data = new FormData(form);
      data.delete("_gotcha");
      data.append("form", form.dataset.type);
      data.append("submitted_at", new Date().toISOString());
      data.append("site", "demo-site");
      const endpoint = form.dataset.endpoint;

      try {
        if (endpoint) {
          const res = await fetch(endpoint, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          });
          if (!res.ok) throw new Error("Request failed: " + res.status);
        } else {
          // No endpoint configured yet — simulate success so the UX can be reviewed.
          console.info(
            "[Davfin] No data-endpoint set on #" + form.id + ". Payload:",
            Object.fromEntries(data),
          );
          await new Promise((r) => setTimeout(r, 900));
        }
        showSuccess(form);
      } catch (err) {
        console.error(err);
        status.classList.add("bad");
        status.textContent = "Something went wrong. Please try again or email us directly.";
        btn.disabled = false;
        btn.innerHTML = label;
      }
    });
  });

  function showSuccess(form) {
    const isCareers = form.dataset.type === "careers";
    const box = document.createElement("div");
    box.className = "form-success";
    box.setAttribute("tabindex", "-1");
    box.innerHTML = `
      <span class="tick" aria-hidden="true">✓</span>
      <h3>${isCareers ? "Profile received." : "Thank you — message sent."}</h3>
      <p>${
        isCareers
          ? "Thanks for your interest in Davfin. Our talent team will be in touch when a matching role opens."
          : "A member of our team will get back to you within one business day."
      }</p>`;
    form.appendChild(box);
    form.classList.add("is-sent");
    box.focus();
  }
}
