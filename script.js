/* =========================================================
   AuhAuse Hotel Pet | scripts
   Configure os dados de contato no bloco CONFIG abaixo.
   ========================================================= */

const CONFIG = {
  // Número do WhatsApp com DDI e DDD, só dígitos.
  whatsapp: "5571993256192",

  // URL completa do Instagram. Deixe vazio para ocultar os botões.
  instagram: "https://www.instagram.com/auhausehotelpet?knvt=dWljcG1zenFnNW8y",
};

/* ---------- Helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function formatarWhatsapp(numero) {
  const d = String(numero).replace(/\D/g, "");
  if (d.length === 13) return `+${d.slice(0, 2)} (${d.slice(2, 4)}) ${d.slice(4, 9)}-${d.slice(9)}`;
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  return numero;
}

function linkWhatsapp(mensagem) {
  const texto = encodeURIComponent(mensagem || "Olá! Quero saber mais sobre a AuhAuse.");
  return `https://wa.me/${CONFIG.whatsapp}?text=${texto}`;
}

const numeroConfigurado = CONFIG.whatsapp !== "5571000000000";
if (!numeroConfigurado) {
  console.warn("AuhAuse: troque CONFIG.whatsapp pelo número real em script.js.");
}

/* ---------- Ano no rodapé ---------- */
const anoEl = $("#ano");
if (anoEl) anoEl.textContent = new Date().getFullYear();

/* ---------- Links do WhatsApp ---------- */
$$(".wa-link").forEach((el) => {
  el.href = linkWhatsapp(el.dataset.waMessage);
  el.target = "_blank";
  el.rel = "noopener";
});

// Mostra o número na área de contato do rodapé
$$("[data-wa-display]").forEach((el) => {
  el.textContent = formatarWhatsapp(CONFIG.whatsapp);
});

/* ---------- Instagram (oculto se não configurado) ---------- */
$$(".ig-link").forEach((el) => {
  if (CONFIG.instagram) {
    el.href = CONFIG.instagram;
    el.target = "_blank";
    el.rel = "noopener";
    el.hidden = false;
  } else {
    el.hidden = true;
  }
});

/* ---------- Menu mobile ---------- */
const toggle = $(".menu-toggle");
const menu = $("#menu");

function fecharMenu() {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
  menu.classList.remove("is-open");
}

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const aberto = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!aberto));
    toggle.setAttribute("aria-label", aberto ? "Abrir menu" : "Fechar menu");
    menu.classList.toggle("is-open", !aberto);
  });

  // Fecha o menu ao clicar em um link ou pressionar Esc
  $$("a", menu).forEach((a) => a.addEventListener("click", fecharMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });
}

/* ---------- Animação ao rolar ---------- */
const reveals = $$(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Lightbox da galeria ---------- */
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.setAttribute("role", "dialog");
lightbox.setAttribute("aria-modal", "true");
lightbox.setAttribute("aria-label", "Imagem ampliada");
lightbox.innerHTML = `
  <button class="lightbox-close" type="button" aria-label="Fechar imagem">&times;</button>
  <img alt="">
`;
document.body.appendChild(lightbox);

const lbImg = $("img", lightbox);
const lbClose = $(".lightbox-close", lightbox);
let ultimoFocado = null;

function abrirLightbox(src, alt) {
  ultimoFocado = document.activeElement;
  lbImg.src = src;
  lbImg.alt = alt || "";
  lightbox.classList.add("is-open");
  lbClose.focus();
}

function fecharLightbox() {
  lightbox.classList.remove("is-open");
  lbImg.removeAttribute("src");
  if (ultimoFocado) ultimoFocado.focus();
}

$$(".gallery-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    abrirLightbox(btn.dataset.full, btn.dataset.alt);
  });
});

lbClose.addEventListener("click", fecharLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) fecharLightbox(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("is-open")) fecharLightbox();
});

/* ---------- Formulário: monta a mensagem e abre o WhatsApp ---------- */
const form = $("#form-contato");
const statusEl = $(".form-status", form || document);

if (form) {
  // Limpa o destaque de erro ao digitar
  $$("input, select, textarea", form).forEach((campo) => {
    campo.addEventListener("input", () => campo.classList.remove("invalido"));
    campo.addEventListener("change", () => campo.classList.remove("invalido"));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.textContent = "";

    // Validação simples: campos obrigatórios
    const obrigatorios = $$("[required]", form);
    let primeiroInvalido = null;

    obrigatorios.forEach((campo) => {
      const vazio = campo.type === "checkbox" ? !campo.checked : !campo.value.trim();
      campo.classList.toggle("invalido", vazio);
      if (vazio && !primeiroInvalido) primeiroInvalido = campo;
    });

    if (primeiroInvalido) {
      statusEl.textContent = "Preencha os campos obrigatórios para continuar.";
      primeiroInvalido.focus();
      return;
    }

    const dados = new FormData(form);
    const get = (nome) => (dados.get(nome) || "").toString().trim();

    const linhas = [
      "Olá! Quero fazer um pedido pelo site da AuhAuse.",
      "",
      `Nome: ${get("nome")}`,
      `WhatsApp: ${get("whatsapp")}`,
      `Cão: ${get("pet")}`,
      `Serviço: ${get("servico")}`,
    ];
    if (get("inicio")) linhas.push(`Início: ${get("inicio")}`);
    if (get("fim")) linhas.push(`Término: ${get("fim")}`);
    if (get("mensagem")) linhas.push("", `Mensagem: ${get("mensagem")}`);

    const url = linkWhatsapp(linhas.join("\n"));
    window.open(url, "_blank", "noopener");

    statusEl.textContent = "Abrimos o WhatsApp com a sua mensagem. Basta enviar para concluir.";
    form.reset();
  });
}
