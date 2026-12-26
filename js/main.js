/* MAIN — site behaviour (menu, page transitions, cursor, reveals, hero visual).
   You normally never need to edit this file. Content lives in data.js. */
(() => {
  clearTimeout(window.__rdy);
  const $ = (s, r = document) => r.querySelector(s),
    RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  Components.shell();
  Components.mount();
  Components.behaviours();

  /* contact form — open Gmail compose */
  $("#cf")?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = $("#fn").value.trim();
    const email = $("#fe").value.trim();
    const message = $("#fm").value.trim();

    if (!$("#cf").reportValidity()) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    $("#st").textContent = "Opening Gmail...";
  });
  const pt = $("#pt");

  /* short loader on the first visit of a session; quick curtain reveal on every other page */
  let first = true;
  try {
    first = !sessionStorage.getItem("ca");
    sessionStorage.setItem("ca", 1);
  } catch {}
  if (first && !RM) {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<div id="ld" role="status" aria-live="polite"><div>LOADING THE ATLAS<i></i></div></div>',
    );
    setTimeout(() => {
      $("#ld").classList.add("off");
      pt.classList.add("rev");
    }, 950);
  } else requestAnimationFrame(() => pt.classList.add("rev"));
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      pt.classList.remove("go");
      pt.classList.add("rev");
    }
  });

  /* smooth page-to-page transitions (internal .html links only) */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (
      !a ||
      e.defaultPrevented ||
      e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      a.target ||
      a.hasAttribute("download")
    )
      return;
    const u = new URL(a.href, location.href);
    if (
      !/^(https?|file):$/.test(u.protocol) ||
      u.origin !== location.origin ||
      !/\.html?$|\/$/.test(u.pathname)
    )
      return;
    if (u.pathname === location.pathname) {
      if (!u.hash) {
        e.preventDefault();
        tog(false);
        scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
      }
      return;
    }
    if (RM) return;
    e.preventDefault();
    pt.classList.remove("rev");
    pt.classList.add("go");
    setTimeout(() => (location.href = u.href), 480);
  });

  /* menu */
  const mb = $("#mb"),
    menu = $("#menu"),
    inertEls = () => document.querySelectorAll("main,#app-footer");
  function tog(o) {
    menu.classList.toggle("open", o);
    mb.setAttribute("aria-expanded", o);
    $("i", mb).textContent = o ? "CLOSE" : "MENU";
    document.body.style.overflow = o ? "hidden" : "";
    menu.inert = !o;
    inertEls().forEach((e) => (e.inert = o));
  }
  menu.inert = true;
  mb.onclick = () => tog(mb.getAttribute("aria-expanded") !== "true");
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      tog(false);
      mb.focus();
    }
  });
  const top = $("#top");
  if (top)
    top.onclick = () => scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });

  /* scroll reveals, progress bar, header background */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));
  const hd = $("header"),
    onS = () => {
      const m = document.documentElement.scrollHeight - innerHeight;
      $("#bar").style.width = (m > 0 ? (scrollY / m) * 100 : 0) + "%";
      hd.classList.toggle("sc", scrollY > 30);
    };
  addEventListener("scroll", onS, { passive: true });
  onS();

  /* custom cursor (desktop pointer only) */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.body.classList.add("cc");
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0;
    const ring = $("#cur"),
      dot = $("#curd");
    addEventListener("pointermove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px,${y}px)`;
    });
    document.addEventListener("pointerover", (e) =>
      ring.classList.toggle(
        "h",
        !!e.target.closest("a,button,input,textarea,.pill"),
      ),
    );
    (function f() {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(f);
    })();
  }

  /* hero constellation (only on pages that have the hero) */
  const c = $("#cv");
  if (!c) return;
  const g = c.getContext("2d"),
    words = SITE.words || [];
  let W,
    H,
    N = [],
    m = { x: -999, y: -999 },
    run = true;
  const rs = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = c.clientWidth;
    H = c.clientHeight;
    c.width = W * d;
    c.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    N = Array.from(
      { length: Math.round(Math.min(90, (W * H) / 14000)) },
      (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1,
        k: i % 3 == 0 ? "#c6ff3d" : "#3a63ff",
        w: words[i] || "",
      }),
    );
  };
  const draw = () => {
    g.clearRect(0, 0, W, H);
    for (const a of N) {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;
      const dx = a.x - m.x,
        dy = a.y - m.y,
        d = Math.hypot(dx, dy);
      if (d < 150) {
        a.x += (dx / d) * 1.6;
        a.y += (dy / d) * 1.6;
      }
    }
    for (let i = 0; i < N.length; i++) {
      const a = N[i];
      for (let j = i + 1; j < N.length; j++) {
        const b = N[j],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          g.strokeStyle = `rgba(244,239,227,${0.18 * (1 - d / 130)})`;
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.stroke();
        }
      }
      g.fillStyle = a.k;
      g.beginPath();
      g.arc(a.x, a.y, a.r, 0, 7);
      g.fill();
      if (a.w) {
        g.fillStyle = "rgba(244,239,227,.7)";
        g.font = "11px Space Mono,monospace";
        g.fillText(a.w, a.x + 8, a.y + 3);
      }
    }
    if (run && !RM) requestAnimationFrame(draw);
  };
  rs();
  addEventListener("resize", () => {
    rs();
    if (RM) draw();
  });
  const hero = $("#hero");
  hero.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    m = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  hero.addEventListener("pointerleave", () => (m = { x: -999, y: -999 }));
  new IntersectionObserver(([e]) => {
    run = e.isIntersecting;
    if (run) draw();
  }).observe(hero);
  draw();
})();
