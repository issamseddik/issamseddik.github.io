/* Issam Seddik · site behaviour. No dependencies.
   1. types the thesis question
   2. the desk: hover tilts a page, click opens a paper in the viewer
   3. the log: a progress rule that verifies (✓) each section as you scroll */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------------------------------------------------------- 1 */
  const typed = document.getElementById("typed");
  if (typed && !reduce) {
    const text = typed.textContent;
    typed.textContent = "";
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(tick, 26 + Math.random() * 40);
    };
    setTimeout(tick, 500);
  }

  /* ---------------------------------------------------------------- 2 */
  const desk = document.getElementById("desk");
  const caption = document.getElementById("caption");
  const viewer = document.getElementById("viewer");
  const sheets = [...desk.querySelectorAll(".sheet")];
  if (!fine) caption.textContent = "swipe the pages · tap a paper to open it";
  const idle = caption.textContent;
  let current = null;

  const show = (text) => { caption.textContent = text; caption.classList.add("live"); };
  const rest = () => {
    const sel = sheets.find((s) => s.dataset.paper === current);
    if (sel) show(sel.dataset.caption);
    else { caption.textContent = idle; caption.classList.remove("live"); }
  };
  const flat = (s) => { s.style.setProperty("--rx", "0deg"); s.style.setProperty("--ry", "0deg"); };

  const select = (id) => {
    current = id;
    sheets.forEach((s) => {
      if (!s.dataset.paper) return;
      const on = s.dataset.paper === id;
      s.classList.toggle("selected", on);
      s.setAttribute("aria-expanded", String(on));
    });
    viewer.querySelectorAll(".detail").forEach((d) => { d.hidden = d.id !== "d-" + id; });
    viewer.classList.toggle("open", Boolean(id));
    rest();
  };

  sheets.forEach((s, k) => {
    const enter = () => { desk.classList.add("hovering"); s.classList.add("hot"); show(s.dataset.caption); };
    const leave = () => { desk.classList.remove("hovering"); s.classList.remove("hot"); flat(s); rest(); };
    s.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") enter(); });
    s.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") leave(); });
    s.addEventListener("focus", enter);
    s.addEventListener("blur", leave);

    if (fine && !reduce) {
      s.addEventListener("pointermove", (e) => {
        const r = s.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        s.style.setProperty("--ry", (x * 16).toFixed(2) + "deg");
        s.style.setProperty("--rx", (-y * 16).toFixed(2) + "deg");
      });
    }

    if (s.dataset.paper) {
      s.addEventListener("click", (e) => {
        e.preventDefault();
        select(current === s.dataset.paper ? null : s.dataset.paper);
        if (current && !fine) viewer.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      });
    }

    s.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next = sheets[(k + (e.key === "ArrowRight" ? 1 : sheets.length - 1)) % sheets.length];
      next.focus();
    });
  });

  viewer.addEventListener("click", (e) => { if (e.target.closest(".close")) select(null); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && current) select(null); });

  /* ---------------------------------------------------------------- 3 */
  const log = document.querySelector(".log");
  const steps = [...log.querySelectorAll(".step")];
  const verified = document.getElementById("verified");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    steps.forEach((s) => io.observe(s));
  } else {
    steps.forEach((s) => s.classList.add("in"));
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const line = innerHeight * 0.62;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const r = log.getBoundingClientRect();
    const p = atEnd ? 1 : Math.min(1, Math.max(0, (line - r.top) / r.height));
    log.style.setProperty("--p", p.toFixed(4));
    let done = 0;
    steps.forEach((s) => {
      const ok = atEnd || s.firstElementChild.getBoundingClientRect().top < line;
      s.classList.toggle("done", ok);
      if (ok) done++;
    });
    verified.textContent = done === steps.length
      ? `${done}/${steps.length} steps verified ✓`
      : `${done}/${steps.length} steps verified`;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
})();
