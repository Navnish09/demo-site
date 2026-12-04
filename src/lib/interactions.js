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
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const markLoaded = () =>
    setTimeout(() => document.body.classList.add("is-loaded"), reduceMotion ? 0 : 700);
  if (document.readyState === "complete") markLoaded();
  else window.addEventListener("load", markLoaded);
  // Fallback in case 'load' is slow (fonts / third-party)
  setTimeout(() => document.body.classList.add("is-loaded"), 2500);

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
  $$(".solutions, .why-grid, .services, .stats, .steps, .faq-list, .roles, .contact-list").forEach(
    (group) => {
      $$(":scope > .reveal", group).forEach((el, i) =>
        el.style.setProperty("--d", `${Math.min(i, 8) * 0.08}s`),
      );
    },
  );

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

  /* ---------- Custom cursor + magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    const cursor = $(".cursor");
    let cx = -100,
      cy = -100,
      tx = -100,
      ty = -100;
    window.addEventListener(
      "pointermove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursor.classList.add("is-active");
      },
      { passive: true },
    );
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      const s = cursor.offsetWidth / 2;
      cursor.style.transform = `translate3d(${cx - s}px, ${cy - s}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$("a, button, summary, .service, label").forEach((el) => {
      el.addEventListener("pointerenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("pointerleave", () => cursor.classList.remove("is-hover"));
    });
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25;
        const y = (e.clientY - r.top - r.height / 2) * 0.35;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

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

  /* ---------- Blue glyph art inside solution cards ---------- */
  // Each card's illustration is drawn from characters that slowly flicker.
  const GLYPHS = "$#%@&KXWMB08*+=";
  const SHAPES = {
    // Rising bar chart for brokers
    bars: (x, y) => {
      const cols = [0.38, 0.55, 0.48, 0.72, 0.62, 0.9];
      const i = Math.floor(((x + 0.9) / 1.8) * cols.length);
      if (i < 0 || i >= cols.length) return false;
      const local = (((x + 0.9) / 1.8) * cols.length) % 1;
      return local > 0.18 && local < 0.82 && (1 - y) / 2 < cols[i] && y < 0.95;
    },
    // Five-point star for prop firm "funded trader" rewards
    star: (() => {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 ? 0.4 : 0.95,
          a = -Math.PI / 2 + (i * Math.PI) / 5;
        return [Math.cos(a) * r, Math.sin(a) * r + 0.06];
      });
      return (x, y) => {
        // even-odd point-in-polygon
        let inside = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const [xi, yi] = pts[i],
            [xj, yj] = pts[j];
          if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
        }
        return inside;
      };
    })(),
    // Coin with a plus for fintech / payments
    ring: (x, y) => {
      const r = Math.hypot(x, y);
      return (
        (r > 0.62 && r < 0.9) ||
        (Math.abs(x) < 0.1 && Math.abs(y) < 0.42) ||
        (Math.abs(y) < 0.1 && Math.abs(x) < 0.42)
      );
    },
  };
  $$("canvas.glyph").forEach((cv) => {
    const shape = SHAPES[cv.dataset.shape] || SHAPES.ring;
    const g = cv.getContext("2d");
    let cells = [],
      W = 0,
      H = 0,
      gRaf = 0,
      onScreen = false,
      last = 0;
    const CW = 8,
      CH = 10;
    const build = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * d;
      cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const size = Math.min(W, H) * 0.92,
        ox = (W - size) / 2,
        oy = (H - size) / 2;
      cells = [];
      for (let y = oy; y < oy + size; y += CH)
        for (let x = ox; x < ox + size; x += CW) {
          const nx = ((x - ox) / size) * 2 - 1,
            ny = ((y - oy) / size) * 2 - 1;
          if (shape(nx, ny))
            cells.push({
              x,
              y,
              c: GLYPHS[(Math.random() * GLYPHS.length) | 0],
              a: 0.45 + Math.random() * 0.55,
            });
        }
    };
    const paint = () => {
      g.clearRect(0, 0, W, H);
      g.font = '500 9px "JetBrains Mono", ui-monospace, monospace';
      g.textBaseline = "top";
      cells.forEach((p) => {
        g.fillStyle = `rgba(47,128,255,${p.a})`;
        g.fillText(p.c, p.x, p.y);
      });
    };
    const tick = (t) => {
      if (t - last > 90) {
        // ~11 fps flicker keeps it calm
        last = t;
        for (let i = 0; i < Math.max(2, cells.length * 0.04); i++) {
          const p = cells[(Math.random() * cells.length) | 0];
          if (p) {
            p.c = GLYPHS[(Math.random() * GLYPHS.length) | 0];
            p.a = 0.45 + Math.random() * 0.55;
          }
        }
        paint();
      }
      if (onScreen) gRaf = requestAnimationFrame(tick);
    };
    build();
    paint();
    new ResizeObserver(() => {
      build();
      paint();
    }).observe(cv);
    if (!reduceMotion) {
      new IntersectionObserver(([en]) => {
        onScreen = en.isIntersecting;
        cancelAnimationFrame(gRaf);
        if (onScreen) gRaf = requestAnimationFrame(tick);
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
