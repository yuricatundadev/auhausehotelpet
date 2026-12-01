/* AuhAuse Hotel Pet: interações e motion (sem dependências) */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cfg = window.AUH || {};

  /* ---------- Analytics (GA4 só com consentimento) ---------- */
  const CONSENT_KEY = "auh_consent";
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  let gaReady = false;
  function loadGA() {
    if (!cfg.ga4 || gaReady) return;
    gaReady = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", cfg.ga4, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4);
    document.head.appendChild(s);
  }
  function track(name, params = {}) {
    if (gaReady && window.gtag) gtag("event", name, params);
  }
  if (cfg.ga4) {
    const c = store.get(CONSENT_KEY);
    const box = $("[data-consent]");
    if (c === "yes") loadGA();
    else if (!c && box) {
      box.hidden = false;
      $("[data-consent-yes]", box).addEventListener("click", () => { store.set(CONSENT_KEY, "yes"); box.hidden = true; loadGA(); });
      $("[data-consent-no]", box).addEventListener("click", () => { store.set(CONSENT_KEY, "no"); box.hidden = true; });
    }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-track]");
    if (!a) return;
    const name = a.dataset.track === "whatsapp" ? "whatsapp_click" : a.dataset.track;
    track(name, { link_location: a.dataset.loc || "", page_path: location.pathname });
  });

  /* ---------- Header ---------- */
  const header = $("[data-header]");
  const onScrollHeader = () => header && header.classList.toggle("is-scrolled", scrollY > 12);

  const toggle = $(".menu-toggle");
  const menu = $("#menu");
  const setMenu = (open) => {
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
  };
  toggle && toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu && menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-in"));

  /* ---------- Vídeo do topo (carrega após a página, para não pesar o LCP) ---------- */
  const video = $("[data-hero-video]");
  if (video) {
    const conn = navigator.connection || {};
    const skip = reduce || conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
    if (skip) video.remove();
    else {
      const start = () => {
        video.preload = "auto";
        video.addEventListener("playing", () => video.classList.add("is-playing"), { once: true });
        video.addEventListener("error", () => video.remove(), true);
        $("source", video)?.addEventListener("error", () => video.remove());
        video.load();
        const p = video.play();
        p && p.catch(() => {});
      };
      if (document.readyState === "complete") setTimeout(start, 600);
      else addEventListener("load", () => setTimeout(start, 600), { once: true });
    }
  }

  /* ---------- Tilt sutil na mídia do hero ---------- */
  const frame = $("[data-tilt]");
  if (frame && fine && !reduce) {
    const box = frame.parentElement;
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
      frame.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
    });
    box.addEventListener("pointerleave", () => { frame.style.setProperty("--ry", "0deg"); frame.style.setProperty("--rx", "0deg"); });
  }

  /* ---------- Linha do tempo guiada pela rolagem ---------- */
  const tl = $("[data-timeline]");
  const steps = tl ? $$("[data-step]", tl) : [];
  function updateTimeline() {
    if (!tl) return;
    const r = tl.getBoundingClientRect();
    const mid = innerHeight * 0.55;
    const pct = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    tl.style.setProperty("--progress", (pct * 100).toFixed(1) + "%");
    steps.forEach((s) => {
      const sr = s.getBoundingClientRect();
      s.classList.toggle("is-active", sr.top + 28 < mid);
    });
  }

  /* ---------- Parallax leve na galeria ---------- */
  const para = reduce ? [] : $$("[data-parallax]");
  function updateParallax() {
    const h = innerHeight;
    para.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > h + 100) return;
      const center = r.top + r.height / 2 - h / 2;
      el.style.setProperty("--py", (center * parseFloat(el.dataset.parallax) * -1).toFixed(1) + "px");
    });
  }

  /* ---------- Barra de CTA no celular ---------- */
  const bar = $("[data-mobile-cta]");
  const hero = $(".hero, .page-hero");
  const form = $("#orcamento");
  function updateBar() {
    if (!bar) return;
    const pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : scrollY > 400;
    const atForm = form ? form.getBoundingClientRect().top < innerHeight * 0.7 && form.getBoundingClientRect().bottom > 0 : false;
    bar.classList.toggle("is-visible", pastHero && !atForm);
  }

  /* ---------- Loop de rolagem (rAF) ---------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScrollHeader(); updateTimeline(); updateParallax(); updateBar(); ticking = false; });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Lembrete do WhatsApp (uma vez por sessão) ---------- */
  const fab = $(".wa-float");
  if (fab && !reduce) {
    let seen = false;
    try { seen = sessionStorage.getItem("auh_nudge") === "1"; } catch {}
    if (!seen) setTimeout(() => {
      fab.classList.add("is-nudge");
      try { sessionStorage.setItem("auh_nudge", "1"); } catch {}
      setTimeout(() => fab.classList.remove("is-nudge"), 3200);
    }, 14000);
  }

  /* ---------- Lightbox ---------- */
  const gal = $("[data-gallery]");
  if (gal) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Foto ampliada");
    dlg.innerHTML = '<button class="lightbox__close" type="button" aria-label="Fechar">×</button><img alt="">';
    document.body.appendChild(dlg);
    const img = $("img", dlg);
    gal.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lightbox]");
      if (!b || typeof dlg.showModal !== "function") return;
      img.src = b.dataset.lightbox;
      img.alt = $("img", b).alt;
      dlg.showModal();
      track("gallery_open", { image: b.dataset.lightbox });
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest(".lightbox__close")) dlg.close(); });
  }

  /* ---------- Formulário -> WhatsApp ---------- */
  const qf = $("[data-quote-form]");
  if (qf) {
    const err = $("[data-form-error]", qf);
    const ini = qf.elements.inicio, fim = qf.elements.fim;
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    ini.min = today; fim.min = today;
    ini.addEventListener("change", () => { fim.min = ini.value || today; if (fim.value && fim.value < ini.value) fim.value = ""; });
    const br = (d) => d ? d.split("-").reverse().join("/") : "";
    let started = false;
    qf.addEventListener("input", () => { if (!started) { started = true; track("form_start"); } });
    qf.addEventListener("submit", (e) => {
      e.preventDefault();
      const req = ["nome", "pet"].map((n) => qf.elements[n]);
      let bad = null;
      req.forEach((f) => { const ok = f.value.trim().length > 1; f.setAttribute("aria-invalid", String(!ok)); if (!ok && !bad) bad = f; });
      if (bad) { err.textContent = "Preencha seu nome e o nome do seu cão para continuar."; err.hidden = false; bad.focus(); return; }
      if (ini.value && fim.value && fim.value < ini.value) { err.textContent = "A data de saída precisa ser depois da entrada."; err.hidden = false; fim.focus(); return; }
      err.hidden = true;
      const v = (n) => qf.elements[n].value.trim();
      const lines = [
        "Olá! Vim pelo site da AuhAuse e gostaria de um orçamento.",
        "",
        "*Nome:* " + v("nome"),
        "*Cão:* " + v("pet"),
        "*Serviço:* " + v("servico"),
      ];
      if (ini.value || fim.value) lines.push("*Datas:* " + (br(ini.value) || "?") + " a " + (br(fim.value) || "?"));
      if (v("mensagem")) lines.push("*Observações:* " + v("mensagem"));
      track("form_submit", { service: v("servico") });
      track("whatsapp_click", { link_location: "form", page_path: location.pathname });
      const url = "https://wa.me/" + (cfg.wa || "5571993256192") + "?text=" + encodeURIComponent(lines.join("\n"));
      const w = window.open(url, "_blank", "noopener");
      if (!w) location.href = url;
    });
  }
})();
