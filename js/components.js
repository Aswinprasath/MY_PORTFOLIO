/* =====================================================================
   COMPONENTS — reusable UI builders. They only READ from data.js.
   To use one on a page: <section data-c="projects"></section>
   Available: hero, teaser, aboutMain, skills, beyond, toolkit, projects,
              education, journey, certs, resume, contact, cta
   ===================================================================== */

window.Components = (() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const E = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const tags = (a) =>
    (a || []).map((t) => `<span class="tag">${E(t)}</span>`).join("");
  const ext = (u, l, cls = "pl") =>
    u
      ? `<a class="${cls}" href="${E(u)}" target="_blank" rel="noopener">${l} ↗</a>`
      : "";
  const W = (eyebrow, title, body) =>
    `<div class="wrap"><p class="eyebrow rv">${eyebrow}</p><h2 class="rv">${title}</h2>${body}</div>`;
  /* ----- site navigation: add/rename pages here ----- */
  const PAGES = [
    ["index", "Home"],
    ["about", "About me"],
    ["projects", "Projects"],
    ["education", "Education"],
    ["achievements", "Achievements"],
    ["resume", "Resume"],
    ["contact", "Contact"],
  ];
  const here = () => document.body.dataset.page;
  const navLinks = (n) =>
    PAGES.map(
      ([h, l], i) =>
        `<a href="${h}.html"${here() === h ? ' aria-current="page"' : ""}>${n ? `<small>0${i + 1}</small>` : ""}${l}</a>`,
    ).join("");
  const socials = () =>
    S.socials
      .map((s) =>
        s.url
          ? `<a href="${E(s.url)}" target="_blank" rel="noopener">${E(s.label)}</a>`
          : `<span title="Add this URL in js/data.js">${E(s.label)}</span>`,
      )
      .join("");

  /* ----- project card + filters ----- */
  const card = (
    p,
    i,
  ) => `<article class="pj rv" data-c="${E(p.category)}" data-t="${E((p.tech || []).join("|"))}">
    <div class="art${p.image ? " has" : ""}" style="--h:${+p.hue || 228}" data-n="${String(i + 1).padStart(2, "0")}" ${p.image ? "" : `role="img" aria-label="Generated cover for ${E(p.title)}"`}>${p.image ? `<img src="${E(p.image)}" alt="${E(p.imageAlt || p.title)}" loading="lazy" decoding="async">` : ""}</div>
    <div><span class="tag">${E(p.category)}</span><span class="tag">${E(p.year)}</span></div>
    <h3>${E(p.title)}</h3><p>${E(p.summary)}</p><p>${tags(p.tech)}</p><p class="out">↳ ${E(p.outcome)}</p>
    <div class="pls">${ext(p.github, "GitHub")}${ext(p.demo, "Live demo")}${!p.github && !p.demo ? '<span class="pl off">Links — add in data.js</span>' : ""}</div></article>`;
  const group = (k, label, items) =>
    `<div class="flt ${k === "t" ? "t" : ""} rv" data-k="${k}" role="group" aria-label="Filter by ${label}"><small>${label}</small>${items.map((c, i) => `<button type="button" aria-pressed="${!i}" data-v="${E(c)}">${E(c)}</button>`).join("")}</div>`;

  const C = {
    hero: () => `<canvas id="cv" aria-hidden="true"></canvas>
    <figure class="hero-portrait">
  <img
    src="assets/ProfessinalMain.png"
    alt="${E(S.name)} — portrait"
  />
  <figcaption>ASWIN PRASATH <span>DEVELOPER</span></figcaption>
</figure>
      <div class="wrap">
        
        <p class="who"><b>${E(S.name)}</b><span>${E(S.tagline)}</span><span>${E(S.location)}</span></p>
        <h1 id="h1" aria-label="Turning ideas into meaningful web experiences.">${"Turning ideas into meaningful web experiences."
          .split(" ")
          .map(
            (w, i) =>
              `<span aria-hidden="true"><b style="--i:${i}">${/meaningful/.test(w) ? `<em>${w}</em>` : w}</b></span>`,
          )
          .join(" ")}</h1>
        <div class="hi"><p class="lead" style="font-size:clamp(18px,1.6vw,22px)">${E(S.intro)}</p>
        <div class="cta"><a class="btn p" href="projects.html">Explore my work →</a><a class="btn" href="contact.html">Let’s connect</a></div></div>
      </div>
      <span class="scrollcue">SCROLL ↓ MOVE YOUR CURSOR / TOUCH THE CONSTELLATION</span>`,

    teaser: () =>
      W(
        "A little about me",
        "Driven by curiosity, <em>defined by creation.</em>",
        `<p class="lead rv">${E(S.about.story[0])}</p><p class="rv" style="margin-top:34px"><a class="btn" href="about.html">Discover my journey →</a></p>`,
      ),

    aboutMain: () =>
      W(
        "The person behind the work",
        "Exploring technology. <em>Creating with purpose.</em>",
        `<div class="g"><div class="a1 rv"><p class="lead">${E(S.about.story[0])}</p>${S.about.story
          .slice(1)
          .map(
            (t) =>
              `<p class="mute" style="margin-top:24px;max-width:56ch">${E(t)}</p>`,
          )
          .join("")}</div>
  <aside class="a2 rv"><p class="mute" style="font:11px var(--mono);letter-spacing:.14em;margin-bottom:12px">MY PHILOSOPHY</p><q>${E(S.about.philosophy)}</q></aside>
  <div class="diff rv">${S.about.different.map((d, i) => `<div><span>${"ABC"[i] || i + 1}</span><h3>${E(d.title)}</h3><p class="mute">${E(d.text)}</p></div>`).join("")}</div></div>`,
      ),

    skills: () =>
      W(
        "What I do",
        "Disciplines, <em>blended.</em>",
        `<div class="rv">${S.skills.map((s, i) => `<div class="sk"><button type="button" aria-expanded="false" aria-controls="sp${i}"><small>0${i + 1}</small><b>${E(s.title)}</b><i aria-hidden="true">+</i></button><div class="pn" id="sp${i}" role="region"><div><p>${E(s.text)}</p>${tags(s.tags)}</div></div></div>`).join("")}</div>`,
      ),

    beyond: () =>
      W(
        "Beyond the screen",
        "The <em>human</em> part.",
        `<div id="bs" class="rv" role="list">${S.about.beyond.map((b) => `<span class="pill" role="listitem">${E(b)}</span>`).join("")}</div><p id="bn" class="rv">${E(S.about.inspiration)}</p>`,
      ),

    toolkit: () => {
      const k = Object.keys(S.toolkit);
      return W(
        "My toolkit",
        "Instruments of <em>curiosity.</em>",
        `<div class="mq" aria-hidden="true"><div>${[...k, ...k, ...k, ...k].map((c) => `${E(c)}<span>✦</span>`).join("")}</div></div><div class="tk rv">${k.map((c) => `<div><h3>${E(c)}</h3>${tags(S.toolkit[c])}</div>`).join("")}</div>`,
      );
    },

    projects: (el) => {
      const feat = el.hasAttribute("data-featured"),
        list = S.projects.filter((p) => !feat || p.featured);
      const filters = el.hasAttribute("data-filters")
        ? group("c", "Category", [
            "All",
            ...new Set(S.projects.map((p) => p.category)),
          ]) +
          group("t", "Technology", [
            "All",
            ...new Set(S.projects.flatMap((p) => p.tech || [])),
          ]) +
          '<p class="mute" id="pcount" role="status" aria-live="polite"></p>'
        : "";
      return W(
        feat ? "Selected work" : "The project archive",
        "Things I’ve <em>made.</em>",
        `${filters}<div id="pg">${list.map(card).join("")}</div>${feat ? '<p style="margin-top:56px"><a class="btn" href="projects.html">All projects →</a></p>' : ""}`,
      );
    },

    education: () =>
      W(
        "Education",
        "Where I <em>learn.</em>",
        `<div class="rv">${S.education.map((e) => `<div class="er"><time>${E(e.period)}</time><div><h3>${E(e.title)}</h3><p class="org">${E(e.org)}</p><p>${E(e.text)}</p></div></div>`).join("")}</div>`,
      ),

    journey: () =>
      W(
        "My journey",
        "The <em>route</em> so far.",
        `<ol id="tl">${S.journey.map((j) => `<li class="rv"><time>${E(j.when)}</time><h3>${E(j.title)}</h3><p>${E(j.text)}</p></li>`).join("")}</ol>`,
      ),

    certs: () =>
      W(
        "Certifications & achievements",
        "Marks on <em>the map.</em>",

        `<div class="agrid">${S.certifications
          .map(
            (c) => `<article class="ach rv ${c.featured ? "ach-featured" : ""}">
  ${c.featured ? `<span class="ach-badge"><span>✦</span> SELECTED ACHIEVEMENT</span>` : ""}
  <div class="ic" aria-hidden="true">✦</div>
  <small>${E(c.year)} · ${E(c.type)}</small>
  <h3>${E(c.title)}</h3>
  <p class="ach-issuer">${E(c.issuer)}</p>
  <p>${E(c.text)}</p>
  <div class="pls">${ext(c.file, "Certificate")}${ext(c.url, "Verify")}</div>
</article>`,
          )
          .join("")}</div>`,
      ),

    resume: () => {
      const r = S.resume;
      return W(
        "Résumé",
        "The <em>short</em> version.",
        `<div class="rsb rv"><a class="btn p" href="${E(r.file)}" download="${E(r.downloadName)}">Download PDF ↓</a><a class="btn" href="${E(r.file)}" target="_blank" rel="noopener">Open in new tab ↗</a><span class="mute">Updated ${E(r.updated)}</span></div>
      <div class="rs rv"><object data="${E(r.file)}#view=FitH" type="application/pdf" aria-label="Résumé PDF"><p>Your browser can’t show PDFs inline. <a href="${E(r.file)}" download="${E(r.downloadName)}">Download the résumé</a> instead.</p></object></div>`,
      );
    },

    contact: () =>
      W(
        "Let’s create something",
        "Say <em>hello.</em>",
        `<div class="cg rv"><div><p class="lead">Interested in working together, have an opportunity to share, or want to discuss an idea? Feel free to get in touch. I'd be happy to hear from you.</p>
      <a class="mail" href="mailto:${E(S.email)}">${E(S.email)}</a><button class="btn" id="cp" type="button">Copy email</button><div class="soc">${socials()}</div></div>
      <form id="cf" novalidate><label>Your name<input id="fn" name="name" autocomplete="name" required></label><label>Your email<input id="fe" name="email" type="email" autocomplete="email" required></label><label>Message<textarea id="fm" name="message" required></textarea></label>
      <button class="btn p" type="submit">Send message →</button><p id="st" role="status"></p></form></div>`,
      ),
  };

  /* ----- shared page chrome: header, menu, footer ----- */
  function shell() {
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<a class="skip" href="#main">Skip to content</a><div id="cur"></div><div id="curd"></div><div id="bar"></div><div id="pt"></div>
      <header><a class="brand" href="index.html" aria-label="${E(S.shortName)} — home"><b>◉</b> ASWIN PRASATH</a><nav class="nl" aria-label="Primary">${navLinks()}</nav><button id="mb" type="button" aria-expanded="false" aria-controls="menu"><span></span><i>MENU</i></button></header>
      <nav id="menu" aria-label="Full menu">${navLinks(1)}</nav>`,
    );
    const f = $("#app-footer");
    if (f)
      f.innerHTML = `<div class="wrap"><p class="big">Stay curious.<br><em style="color:var(--lime)">Keep exploring.</em></p><nav class="fnav" aria-label="Footer">${navLinks()}</nav>
      <div class="fb"><span>© ${new Date().getFullYear()} ${E(S.name)}</span><span class="soc" style="margin:0">${socials()}</span><button id="top" type="button" aria-label="Back to top">↑</button></div></div>`;
  }
  const mount = () =>
    document.querySelectorAll("[data-c]").forEach((el) => {
      if (C[el.dataset.c]) el.innerHTML = C[el.dataset.c](el);
    });

  /* ----- behaviours that belong to components ----- */
  function behaviours() {
    document.querySelectorAll(".sk>button").forEach(
      (b) =>
        (b.onclick = () => {
          const o = !b.parentNode.classList.contains("o");
          b.parentNode.classList.toggle("o", o);
          b.setAttribute("aria-expanded", o);
        }),
    );
    const st = { c: "All", t: "All" },
      count = () => {
        let n = 0;
        document.querySelectorAll(".pj").forEach((p) => {
          const ok =
            (st.c === "All" || p.dataset.c === st.c) &&
            (st.t === "All" || p.dataset.t.split("|").includes(st.t));
          p.classList.toggle("hide", !ok);
          n += ok;
        });
        const c = $("#pcount");
        if (c)
          c.textContent = n
            ? `${n} project${n > 1 ? "s" : ""}`
            : "No projects match — try another filter.";
      };
    document.querySelectorAll(".flt").forEach(
      (g) =>
        (g.onclick = (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          g.querySelectorAll("button").forEach((x) =>
            x.setAttribute("aria-pressed", x === b),
          );
          st[g.dataset.k] = b.dataset.v;
          count();
        }),
    );
    count();
    const cp = $("#cp");
    if (cp)
      cp.onclick = async () => {
        try {
          await navigator.clipboard.writeText(S.email);
          cp.textContent = "Copied ✓";
        } catch {
          cp.textContent = "Select the address above";
        }
        setTimeout(() => (cp.textContent = "Copy email"), 2200);
      };
    const cf = $("#cf");
    if (cf)
      cf.onsubmit = (e) => {
        e.preventDefault();
        const n = $("#fn").value.trim(),
          m = $("#fe").value.trim(),
          b = $("#fm").value.trim(),
          s = $("#st");
        if (!n || !/^\S+@\S+\.\S+$/.test(m) || !b) {
          s.textContent = "Please add your name, a valid email and a message.";
          return;
        }
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Hello from " + n)}&body=${encodeURIComponent(b + "\n\n— " + n + " (" + m + ")")}`;
        s.textContent =
          "Opening your email app… if nothing happens, use the address on the left.";
      };
  }
  return { shell, mount, behaviours };
})();
