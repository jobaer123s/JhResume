(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // theme: saved choice > OS preference
  const store = {
    get: () => { try { return localStorage.getItem("theme"); } catch { return null; } },
    set: (v) => { try { localStorage.setItem("theme", v); } catch {} },
  };
  const initial = store.get() || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.dataset.theme = initial;
  $("#theme").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set(next);
  });

  // mobile menu
  const links = $(".nav-links");
  const menu = $("#menu");
  menu.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));

  // typing role
  const roles = ["Team Lead & Project Manager", "Odoo ERP Engineer", "SaaS & Python Backend Developer", "Kubernetes · Terraform · Ansible", "AI Solutions Specialist"];
  const out = $("#typed");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    out.textContent = roles[0];
  } else {
    let r = 0, c = 0, del = false;
    const tick = () => {
      const word = roles[r];
      out.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    };
    tick();
  }

  // scroll reveal
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  // active nav link
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  // project filter
  $$(".filters button").forEach((b) => b.addEventListener("click", () => {
    $$(".filters button").forEach((x) => x.classList.toggle("on", x === b));
    const f = b.dataset.f;
    $$(".proj").forEach((p) => p.classList.toggle("hide", f !== "all" && !p.dataset.tags.split(" ").includes(f)));
  }));

  $("#year").textContent = new Date().getFullYear();
})();
