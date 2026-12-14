// Landing do Starrp: JS puro, sem dependências.

// ===== Configuração pública (gerada de .env em config.js) =====
const PUBLIC_ENV = window.STARRP_ENV || {};
const cleanUrl = (value, fallback) => String(value || fallback).replace(/\/+$/, "");
// Chave pública da landing: a segurança da API é feita pela origem autorizada e pelo rate limit.
const PUBLIC_API_TOKEN = "pk_UqWOPEnWGNI8WAjccmbq779zq3NgQR1X";
const CONFIG = {
  whatsapp: "5521966621486",
  apiBase: cleanUrl(PUBLIC_ENV.API_URL, "https://rp-api.star.dev.br"),
  appBase: cleanUrl(PUBLIC_ENV.APP_URL, "https://rp.star.dev.br"),
  publicApiToken: String(PUBLIC_ENV.PUBLIC_API_TOKEN || PUBLIC_API_TOKEN).trim(),
  ga4: String(PUBLIC_ENV.GA4_ID || "").trim(),
  googleAdsId: String(PUBLIC_ENV.GOOGLE_ADS_ID || "").trim(),
  googleAdsConversionLabel: String(PUBLIC_ENV.GOOGLE_ADS_CONVERSION_LABEL || "").trim(),
};

// Fallback coerente com o cadastro padrão do Starrp. Com a chave, a API substitui estes dados.
const PLAN_COLORS = ["#0284c7", "#2563eb", "#0a1a3a", "#7c3aed"];
const FALLBACK_PLANS = [
  {
    code: "basico", name: "Básico", monthly_price: 119.9, color: PLAN_COLORS[0], trial_days: 7,
    description: "Para começar: venda, nota, estoque, financeiro e tarefas em um só lugar.",
    limits: { stores: 1, users: 3, terminals: 1, products: 2000, customers: 0 },
    features: ["PDV com NFC-e e NF-e", "Estoque e compras", "Financeiro e caixa", "Tarefas da equipe"],
    modules: ["stock", "finance", "boards"],
  },
  {
    code: "profissional", name: "Profissional", monthly_price: 249.9, color: PLAN_COLORS[1], featured: true, trial_days: 7,
    description: "Para crescer com IA, serviços, orçamentos, RH e até 3 lojas.",
    limits: { stores: 3, users: 10, terminals: 5, products: 0, customers: 0 },
    features: ["Tudo do Básico", "Cosmos, a assistente de IA", "Orçamentos e ordens de serviço", "RH, férias e recrutamento", "NF-e de entrada e patrimônio"],
    modules: ["stock", "finance", "boards", "cosmos", "proposals", "service_orders", "inbound_nfe", "hr", "assets"],
  },
  {
    code: "business", name: "Business", monthly_price: 599.9, color: PLAN_COLORS[2], trial_days: 7,
    description: "Para redes: operação sem limites, loja offline e inteligência de preço e SEO.",
    limits: { stores: 0, users: 0, terminals: 0, products: 0, customers: 0 },
    features: ["Tudo do Profissional", "Lojas, PDVs e usuários sem limite", "Precificação × mercado", "Analítico de SEO", "Servidor local para loja offline"],
    modules: ["stock", "finance", "boards", "cosmos", "proposals", "service_orders", "inbound_nfe", "hr", "assets", "pricing", "seo", "sync"],
  },
];
let PLANS = FALLBACK_PLANS;
const CUSTOM_PLAN_NAME = "Plano personalizado";
let syncPlanCarousel = () => {};
window.addEventListener("resize", () => syncPlanCarousel());

const MODULES = [
  { code: "base", name: "Base: PDV e vendas", c: "#2563eb", plan: "Todos", desc: "PDV, vendas, produtos, clientes e fiscal NFC-e/NF-e." },
  { code: "stock", name: "Estoque e compras", c: "#0284c7", plan: "Básico", desc: "Movimentações, inventário, lotes, compras, WMS e etiquetas." },
  { code: "finance", name: "Financeiro", c: "#1d4ed8", plan: "Básico", desc: "Caixa, contas a pagar e receber, recorrências, cobranças e DRE." },
  { code: "boards", name: "Tarefas e agenda", c: "#7c3aed", plan: "Básico", desc: "Quadros kanban, responsáveis, comentários, prazos e agenda da equipe." },
  { code: "cosmos", name: "Cosmos (IA)", c: "#1e3a8a", plan: "Profissional", desc: "Assistente de IA que conversa com os dados e executa tarefas supervisionadas." },
  { code: "proposals", name: "Orçamentos", c: "#0f766e", plan: "Profissional", desc: "Propostas com link, senha, aceite do cliente e geração de cobrança." },
  { code: "service_orders", name: "Ordens de serviço", c: "#c2410c", plan: "Profissional", desc: "Assistência técnica, oficina e manutenção ligadas à venda e ao estoque." },
  { code: "hr", name: "RH e recrutamento", c: "#be185d", plan: "Profissional", desc: "Funcionários, cargos, salários, férias, ausências, vagas e candidaturas." },
  { code: "inbound_nfe", name: "NF-e de entrada (DF-e)", c: "#0891b2", plan: "Profissional", desc: "Notas de fornecedores chegam e viram entrada conferida no estoque." },
  { code: "assets", name: "Patrimônio", c: "#334155", plan: "Profissional", desc: "Controle de equipamentos, móveis, veículos, movimentações e baixas." },
  { code: "pricing", name: "Precificação", c: "#f59e0b", plan: "Business", desc: "Compare o preço com o mercado sem abrir mão da margem mínima." },
  { code: "seo", name: "Analítico de SEO", c: "#0e7490", plan: "Business", desc: "Palavras-chave e qualidade das páginas de produto para vender online." },
  { code: "sync", name: "Servidor local", c: "#3b82f6", plan: "Business", desc: "A loja inteira segue operando sem internet e sincroniza quando voltar." },
];

const FAQ = [
  ["O caixa para se a internet cair?", "Não. O PDV desktop continua vendendo offline, emite NFC-e em contingência e envia tudo ao servidor quando a conexão volta. No plano Business, o servidor local mantém a loja inteira funcionando sem internet."],
  ["Em quais aparelhos o Starrp funciona?", "A retaguarda e o PDV web rodam no navegador. O PDV desktop tem instalador para Windows e versão para Linux. O app móvel está disponível para Android e iOS."],
  ["Posso trocar de plano depois?", "Sim. Você pode subir ou descer de plano quando quiser; os módulos são liberados na hora, sem reinstalar nada."],
  ["Preciso de certificado digital para emitir nota?", "Sim, para NFC-e e NF-e é preciso o certificado A1 da empresa e o CSC da SEFAZ. Nossa equipe ajuda a configurar na implantação."],
  ["Tenho várias lojas. Cada uma vê só os próprios dados?", "Sim. Produtos, clientes e fornecedores podem ser compartilhados pela rede, enquanto vendas, caixa, estoque e financeiro ficam isolados por loja. Cada usuário acessa só as lojas liberadas para ele."],
  ["Como funciona o precificador da concorrência?", "O Starrp pesquisa o preço dos seus produtos no mercado de hora em hora, confere se cada oferta é mesmo o seu produto e compara com a mediana. Quando vale ajustar, ele sugere um preço que nunca fica abaixo do seu custo mais a margem mínima, e você aprova ou recusa."],
  ["O que é a Cosmos?", "É a assistente de IA do Starrp. Você pergunta em português sobre vendas, estoque e clientes, e ela responde com base nos dados da sua conta. Também executa tarefas supervisionadas e está incluída nos planos que a exibem."],
  ["O Starrp também cuida de serviços e da equipe?", "Sim. Há orçamentos com aceite, ordens de serviço, tarefas em quadros, agenda e RH com férias, ausências, recrutamento e página pública de vagas, conforme o plano."],
];

// ===== Utilitários =====
const $ = (s, el = document) => el.querySelector(s);
const brl = (v, digits = 2) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: digits, maximumFractionDigits: digits });
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
}[char]));
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "wbraid", "gbraid"];

function signupUrl(planCode = "") {
  const url = new URL("/cadastro", `${CONFIG.appBase}/`);
  if (planCode) url.searchParams.set("plano", planCode);
  const current = new URLSearchParams(location.search);
  CAMPAIGN_KEYS.forEach((key) => {
    if (current.get(key)) url.searchParams.set(key, current.get(key));
  });
  return url.toString();
}

// ===== Render =====
function renderModules() {
  $("#modules-grid").innerHTML = MODULES.map((m) => `
    <article class="module" style="--c:${m.c}" data-reveal>
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-lg font-semibold">${m.name}</h3>
        <span class="m-plan shrink-0">${m.plan}</span>
      </div>
      <p class="mt-2 text-muted">${m.desc}</p>
    </article>`).join("");
}

function setupPlanCarousel(total) {
  const viewport = $("#plans-viewport");
  const track = $("#plans");
  const previous = $("#plans-prev");
  const next = $("#plans-next");
  const position = $("#plans-position");

  const metrics = () => {
    const card = track.querySelector(".plan");
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : viewport.clientWidth;
    const visible = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
    return { step, visible };
  };
  const update = () => {
    const { step, visible } = metrics();
    const maximum = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const first = Math.min(total, Math.round(viewport.scrollLeft / step) + 1);
    const last = Math.min(total, first + visible - 1);
    previous.disabled = viewport.scrollLeft <= 4;
    next.disabled = viewport.scrollLeft >= maximum - 4;
    position.textContent = first === last ? `${first} de ${total} planos` : `${first}–${last} de ${total} planos`;
  };
  const move = (direction) => {
    const { step } = metrics();
    viewport.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
  };

  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  viewport.onkeydown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };
  viewport.onscroll = () => requestAnimationFrame(update);
  viewport.scrollLeft = 0;
  syncPlanCarousel = update;
  requestAnimationFrame(update);
}

function renderPlans() {
  const planCards = PLANS.map((p) => {
    const price = Number(p.monthly_price);
    const [reais, cents] = price.toFixed(2).split(".");
    const limits = [
      [p.limits.stores, "loja", "lojas"], [p.limits.users, "usuário", "usuários"],
      [p.limits.terminals, "PDV", "PDVs"],
    ].map(([value, one, many]) => value === 0 ? `<b>${many} ilimitados</b>` : `<b>${value}</b> ${value === 1 ? one : many}`);
    return `
    <article class="plan shown ${p.featured ? "featured" : ""}" style="--c:${p.color}" role="listitem" data-reveal>
      ${p.featured ? '<span class="badge">Mais escolhido</span>' : ""}
      <h3 class="text-xl font-semibold" style="color:${p.color}">${escapeHtml(p.name)}</h3>
      <p class="mt-2 min-h-[3rem] text-sm text-muted">${escapeHtml(p.description)}</p>
      <p class="mt-6 flex items-baseline gap-1">
        <span class="text-lg font-semibold text-muted">R$</span>
        <span class="price">${reais}</span><span class="text-xl font-bold">,${cents}</span>
        <span class="ml-1 text-sm text-muted">/mês</span>
      </p>
      <a href="${escapeHtml(signupUrl(p.code))}" data-plan-code="${escapeHtml(p.code)}" data-plan-name="${escapeHtml(p.name)}" class="btn ${p.featured ? "btn-primary" : "btn-outline"} mt-6 w-full">
        Começar teste grátis ›
      </a>
      <p class="mt-2 text-center text-xs text-muted">${p.trial_days > 0 ? `${p.trial_days} dias grátis, sem cartão de crédito` : "Contratação sem período de teste"}</p>
      <p class="plan-sep">O que inclui</p>
      <ul class="flex-1 space-y-3 text-sm">
        ${limits.map((l) => `<li class="plan-limit"><span>${l}</span></li>`).join("")}
        ${p.features.map((i) => `<li><span>${escapeHtml(i)}</span></li>`).join("")}
      </ul>
    </article>`;
  }).join("");
  const customCard = `
    <article class="plan plan-custom shown" style="--c:#0a1a3a" role="listitem" data-reveal>
      <span class="plan-custom-label">Sob medida</span>
      <h3 class="text-xl font-semibold text-navy-900">${CUSTOM_PLAN_NAME}</h3>
      <p class="mt-2 min-h-[3rem] text-sm text-muted">Para redes, franquias ou operações que precisam de limites, módulos e implantação sob medida.</p>
      <p class="custom-price mt-6">Valor personalizado</p>
      <a id="custom-plan-cta" href="#contato" class="btn btn-outline mt-6 w-full">Falar com um especialista ›</a>
      <p class="mt-2 text-center text-xs text-muted">Receba uma proposta adequada à sua operação</p>
      <p class="plan-sep">Construído para você</p>
      <ul class="flex-1 space-y-3 text-sm">
        <li><span>Quantidade de lojas, usuários e PDVs sob medida</span></li>
        <li><span>Seleção personalizada de módulos e integrações</span></li>
        <li><span>Implantação e treinamento planejados com a equipe</span></li>
        <li><span>Condições comerciais para o tamanho da operação</span></li>
      </ul>
    </article>`;
  $("#plans").innerHTML = planCards + customCard;

  document.querySelectorAll("[data-plan-code]").forEach((link) => link.addEventListener("click", () => {
    const plan = PLANS.find((p) => p.code === link.dataset.planCode);
    trackEvent("begin_checkout", { currency: "BRL", value: Number(plan?.monthly_price || 0),
      items: [{ item_id: link.dataset.planCode, item_name: link.dataset.planName }] });
  }));

  const select = $("#contact-form select[name=plano]");
  select.innerHTML = `${PLANS.map((p) => `<option${p.featured ? " selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}<option>${CUSTOM_PLAN_NAME}</option><option>Ainda não sei</option>`;
  $("#custom-plan-cta").addEventListener("click", () => {
    select.value = CUSTOM_PLAN_NAME;
    trackEvent("select_content", { content_type: "custom_plan", item_id: "personalizado" });
  });
  setupPlanCarousel(PLANS.length + 1);
}

function renderCompare() {
  const cell = (v) => v === true ? '<span class="yes">✓</span>' : v === false ? '<span class="no">—</span>' : v;
  $("#compare-head").innerHTML = `<th class="px-6 py-4 font-semibold">Comparativo</th>${PLANS.map((p) =>
    `<th class="px-6 py-4 font-semibold" style="color:${p.color}">${escapeHtml(p.name)}</th>`).join("")}`;
  const limit = (value, singular, plural) => value === 0 ? "Ilimitados" : `${value} ${value === 1 ? singular : plural}`;
  const rows = [
    ["Preço mensal", ...PLANS.map((p) => brl(Number(p.monthly_price)))],
    ["Lojas", ...PLANS.map((p) => limit(p.limits.stores, "loja", "lojas"))],
    ["Usuários", ...PLANS.map((p) => limit(p.limits.users, "usuário", "usuários"))],
    ["PDVs", ...PLANS.map((p) => limit(p.limits.terminals, "PDV", "PDVs"))],
    ...MODULES.map((module) => [module.name, ...PLANS.map((p) => module.code === "base" || p.modules.includes(module.code))]),
  ];
  $("#compare").innerHTML = rows.map(([label, ...vals]) =>
    `<tr class="hover:bg-slate-50"><td class="px-6 py-3 font-medium">${escapeHtml(label)}</td>${vals.map((v) => `<td class="px-6 py-3">${cell(v)}</td>`).join("")}</tr>`).join("");
}

function updatePlanSeo() {
  const prices = PLANS.map((p) => Number(p.monthly_price)).filter(Number.isFinite);
  if (!prices.length) return;
  $("#hero-price").textContent = brl(Math.min(...prices));
  try {
    const schema = JSON.parse($("#product-schema").textContent);
    const software = schema["@graph"].find((item) => item["@type"] === "SoftwareApplication");
    software.offers.lowPrice = Math.min(...prices).toFixed(2);
    software.offers.highPrice = Math.max(...prices).toFixed(2);
    software.offers.offerCount = String(PLANS.length);
    $("#product-schema").textContent = JSON.stringify(schema);
  } catch (_) { /* O schema estático continua válido. */ }
}

function renderPlanArea() {
  renderPlans();
  renderCompare();
  updatePlanSeo();
}

async function loadPlans() {
  const status = $("#plan-status");
  if (!CONFIG.publicApiToken) {
    status.textContent = "Valores de referência. Consulte as condições atuais ao iniciar o cadastro.";
    return;
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`${CONFIG.apiBase}/api/v1/public/plans/`, {
      headers: { "X-Public-Key": CONFIG.publicApiToken }, signal: controller.signal,
    });
    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.plans) || !data.plans.length) throw new Error("Nenhum plano público");
    PLANS = data.plans.map((p, index) => ({
      code: String(p.code || `plano-${index + 1}`), name: String(p.name || "Plano"),
      description: String(p.description || ""), features: Array.isArray(p.features) ? p.features.map(String) : [],
      monthly_price: Number(p.monthly_price), trial_days: Number(p.trial_days || 0), featured: Boolean(p.featured),
      limits: { stores: Number(p.limits?.stores || 0), users: Number(p.limits?.users || 0),
        terminals: Number(p.limits?.terminals || 0), products: Number(p.limits?.products || 0), customers: Number(p.limits?.customers || 0) },
      modules: Array.isArray(p.modules) ? p.modules.map((m) => String(m.code)) : [],
      color: PLAN_COLORS[index % PLAN_COLORS.length],
    })).filter((p) => Number.isFinite(p.monthly_price));
    if (!PLANS.length) throw new Error("Preços inválidos");
    renderPlanArea();
    status.textContent = "Planos e valores atualizados diretamente pelo Starrp.";
  } catch (error) {
    console.warn("Não foi possível atualizar os planos; usando os valores de referência.", error);
    status.textContent = "Não foi possível consultar os planos agora. Exibindo valores de referência.";
  } finally {
    clearTimeout(timeout);
  }
}

function faqSchema() {
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  document.head.appendChild(s);
}

function renderFaq() {
  $("#faq-list").innerHTML = FAQ.map(([q, a], i) =>
    `<details class="faq" ${i === 0 ? "open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("");
}

// ===== Animações =====
function startRotator() {
  const words = ["primeira loja", "primeira venda", "décima filial", "rede inteira"];
  const el = $("#rotator");
  let i = 0;
  if (reduced) return;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("out");
    }, 300);
  }, 2600);
}

function startPdvDemo() {
  const products = [
    ["Detergente 500ml", 2.79], ["Açúcar refinado 1kg", 4.99], ["Macarrão espaguete", 5.49],
    ["Sabão em pó 1kg", 13.9], ["Refrigerante 2L", 9.99], ["Biscoito recheado", 3.29],
  ];
  const list = $("#pdv-items"), sub = $("#pdv-sub"), tot = $("#pdv-total"), pill = $("#net-pill");
  let total = 55.19, n = 0;
  setInterval(() => {
    const [name, price] = products[n % products.length];
    n++;
    if (list.children.length >= 5) { list.firstElementChild.remove(); }
    const li = document.createElement("li");
    li.className = "pdv-row new";
    li.innerHTML = `<span>${name}</span><span>${brl(price)}</span>`;
    list.appendChild(li);
    total += price;
    sub.textContent = tot.textContent = brl(total);
    // Alterna online/offline para mostrar que a venda não para.
    const offline = n % 4 === 2 || n % 4 === 3;
    pill.classList.toggle("offline", offline);
    pill.textContent = offline ? "● offline: vendendo" : "● online";
  }, 2200);
}

function buildBars() {
  const wrap = $("#bars");
  const values = Array.from({ length: 30 }, (_, i) => 25 + Math.sin(i / 3) * 18 + Math.random() * 45 + (i > 20 ? 15 : 0));
  wrap.innerHTML = values.map(() => '<div class="bar"></div>').join("");
  return () => {
    [...wrap.children].forEach((b, i) => setTimeout(() => { b.style.height = `${Math.min(values[i], 100)}%`; }, i * 25));
    $(".meter").style.width = "78%";
    countTo($("#fat"), 186430, (v) => brl(v, 0));
  };
}

function countTo(el, target, fmt = (v) => String(v)) {
  if (reduced) { el.textContent = fmt(target); return; }
  const start = performance.now(), dur = 1400;
  const step = (t) => {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setupReveal(onBento) {
  let barsDone = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("shown");
      e.target.querySelectorAll("[data-count]").forEach((c) => countTo(c, Number(c.dataset.count)));
      if (!barsDone && e.target.contains($("#bars"))) { barsDone = true; onBento(); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
}

// ===== Interações =====
function setupMenu() {
  const btn = $("#menu-btn"), menu = $("#menu-mobile");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    btn.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menu.classList.add("hidden");
    btn.setAttribute("aria-expanded", "false");
  }));
}

function apiErrorMessage(data) {
  if (typeof data?.detail === "string") return data.detail;
  const labels = { name: "Nome", email: "E-mail", phone: "WhatsApp", company: "Loja", plan: "Plano", message: "Mensagem" };
  for (const [field, value] of Object.entries(data || {})) {
    const text = Array.isArray(value) ? value[0] : value;
    if (typeof text === "string") return `${labels[field] || field}: ${text}`;
  }
  return "Não foi possível enviar seus dados.";
}

async function postLead(payload) {
  if (!CONFIG.publicApiToken) throw new Error("A integração de contato ainda não está configurada.");
  const response = await fetch(`${CONFIG.apiBase}/api/v1/public/leads/`, {
    method: "POST",
    headers: { "X-Public-Key": CONFIG.publicApiToken, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const error = new Error(apiErrorMessage(data));
    error.status = response.status;
    throw error;
  }
}

function setupForm() {
  const form = $("#contact-form"), msg = $("#form-msg"), button = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let ok = true;
    ["nome", "loja", "whats"].forEach((k) => {
      const input = form.elements[k];
      const bad = !String(data[k] || "").trim() || (k === "whats" && String(data[k]).replace(/\D/g, "").length < 10);
      input.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    const emailInvalid = Boolean(data.email) && !form.elements.email.validity.valid;
    form.elements.email.classList.toggle("invalid", emailInvalid);
    if (emailInvalid) ok = false;
    const lgpd = form.elements.lgpd.checked;
    msg.classList.remove("hidden");
    if (ok && !lgpd) {
      msg.className = "mt-3 text-center text-sm text-red-600";
      msg.textContent = "Marque a autorização de uso dos dados para continuar.";
      return;
    }
    if (!ok) {
      msg.className = "mt-3 text-center text-sm text-red-600";
      msg.textContent = emailInvalid ? "Confira o endereço de e-mail." : "Preencha nome, loja e um WhatsApp com DDD.";
      return;
    }
    const plan = PLANS.find((item) => item.name === data.plano);
    const planCode = plan?.code || (data.plano === CUSTOM_PLAN_NAME ? "personalizado" : "");
    const params = new URLSearchParams(location.search);
    const extra = Object.fromEntries(["utm_content", "utm_term", "gclid", "wbraid", "gbraid"]
      .flatMap((key) => params.get(key) ? [[key, params.get(key)]] : []));
    const payload = {
      kind: "lead", form: "demonstracao", name: String(data.nome).trim(), email: String(data.email || "").trim(),
      phone: String(data.whats).trim(), company: String(data.loja).trim(), plan: planCode,
      message: String(data.msg || "").trim(), consent: true, page_url: location.href,
      utm_source: params.get("utm_source") || "", utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "", extra, website: String(data.website || ""),
    };
    const text = `Olá! Quero uma demonstração do Starrp.\nNome: ${data.nome}\nLoja: ${data.loja}\nWhatsApp: ${data.whats}${data.email ? `\nE-mail: ${data.email}` : ""}\nPlano: ${data.plano}${data.msg ? `\nMensagem: ${data.msg}` : ""}`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    button.disabled = true;
    button.textContent = "Enviando…";
    try {
      await postLead(payload);
      trackEvent("generate_lead", { currency: "BRL", value: 1, method: "site_form", plan: planCode || "unknown" });
      trackAdsConversion();
      msg.className = "mt-3 text-center text-sm text-emerald-600";
      msg.innerHTML = `Recebemos seus dados. <a class="font-semibold underline" href="${escapeHtml(url)}" target="_blank" rel="noopener">Continuar no WhatsApp ›</a>`;
      form.reset();
    } catch (error) {
      msg.className = "mt-3 text-center text-sm text-red-600";
      if (error.status === 400) {
        msg.textContent = error.message;
      } else {
        msg.innerHTML = `Não conseguimos registrar automaticamente. <a class="font-semibold underline" href="${escapeHtml(url)}" target="_blank" rel="noopener">Envie pelo WhatsApp ›</a>`;
      }
    } finally {
      button.disabled = false;
      button.textContent = "Agendar minha demonstração ›";
    }
  });
}

// Máscara do WhatsApp: (21) 96662-1486 enquanto digita.
function maskPhone(input) {
  input.addEventListener("input", () => {
    const d = input.value.replace(/\D/g, "").slice(0, 11);
    let v = d;
    if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) v = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    input.value = v;
  });
}

function trackEvent(name, params = {}) {
  if (localStorage.getItem("starrp-consent-v2") !== "ok" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

function trackAdsConversion() {
  if (!CONFIG.googleAdsId || !CONFIG.googleAdsConversionLabel) return;
  trackEvent("conversion", { send_to: `${CONFIG.googleAdsId}/${CONFIG.googleAdsConversionLabel}` });
}

function setupSignupLinks() {
  document.querySelectorAll("[data-signup-link]").forEach((link) => {
    link.href = signupUrl();
    link.addEventListener("click", () => trackEvent("select_content", {
      content_type: "signup_cta", item_id: link.dataset.analytics || "signup",
    }));
  });
}

// Google tag com Consent Mode v2: Analytics e Ads só recebem dados após o aceite.
function setupAnalytics() {
  const tagId = CONFIG.ga4 || CONFIG.googleAdsId;
  const hasTagManager = Boolean(window.STARRP_GTM_ID);
  if (!tagId && !hasTagManager) return;
  const KEY = "starrp-consent-v2";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    wait_for_update: 500,
  });
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    // O contêiner do Tag Manager já é carregado no <head>. O carregador direto
    // abaixo continua disponível quando os IDs GA4/Ads forem informados no GitHub.
    if (!tagId) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    if (CONFIG.ga4) window.gtag("config", CONFIG.ga4, { anonymize_ip: true });
    if (CONFIG.googleAdsId) window.gtag("config", CONFIG.googleAdsId);
  };
  const choice = localStorage.getItem(KEY);
  if (choice === "ok") {
    window.gtag("consent", "update", {
      analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted",
    });
    return load();
  }
  if (choice === "no") return;
  const bar = document.createElement("div");
  bar.className = "cookie-bar";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Aviso de cookies");
  bar.innerHTML = `<p>Com sua permissão, usamos cookies para medir visitas e campanhas. Veja a <a href="privacidade.html">Política de Privacidade</a>.</p>
    <div class="flex gap-2"><button class="btn btn-outline" data-c="no">Recusar</button><button class="btn btn-primary" data-c="ok">Aceitar</button></div>`;
  bar.addEventListener("click", (e) => {
    const c = e.target.dataset && e.target.dataset.c;
    if (!c) return;
    localStorage.setItem(KEY, c);
    bar.remove();
    if (c === "ok") {
      window.gtag("consent", "update", {
        analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted",
      });
      load();
    }
  });
  document.body.appendChild(bar);
}

// ===== Início =====
renderModules();
renderPlanArea();
renderFaq();
faqSchema();
maskPhone($("#contact-form input[name=whats]"));
setupAnalytics();
setupSignupLinks();
void loadPlans();
$("#year").textContent = new Date().getFullYear();
setupMenu();
setupForm();
startRotator();
if (!reduced) startPdvDemo();
setupReveal(buildBars());
