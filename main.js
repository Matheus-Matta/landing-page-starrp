// Landing do Starrp: JS puro, sem dependências.

// ===== Configuração: troque aqui =====
const CONFIG = {
  // Número do WhatsApp de vendas, só dígitos com DDI e DDD (ex.: "5511999999999").
  // Vazio: o formulário abre o WhatsApp para o visitante escolher o contato.
  whatsapp: "5521966621486",
  // ID do Google Analytics 4 (ex.: "G-XXXXXXX"). Vazio: nenhuma medição e nenhum aviso de cookies.
  // Preenchido: o visitante vê o aviso e só é medido se aceitar (LGPD).
  ga4: "",
};

// ===== Dados (planos e módulos vêm do cadastro do Starrp: models/platform.py) =====
const PLANS = [
  {
    name: "Básico", price: 149.9, color: "#0284c7",
    desc: "Para a loja que quer sair do caderno e emitir nota no caixa.",
    limits: ["<b>1</b> loja", "<b>5</b> usuários", "<b>2</b> caixas (terminais)"],
    items: ["PDV desktop, web e app móvel", "Vendas, produtos e clientes", "NFC-e e NF-e", "Venda offline com contingência"],
  },
  {
    name: "Profissional", price: 349.9, color: "#2563eb", featured: true,
    desc: "Para quem tem filiais e precisa de estoque e financeiro de verdade.",
    limits: ["Até <b>3</b> lojas", "<b>15</b> usuários", "<b>6</b> caixas (terminais)"],
    items: ["Tudo do Básico", "Estoque e compras", "Financeiro, contas e DRE", "Relatórios por loja e da rede"],
  },
  {
    name: "Completo", price: 799.9, color: "#0a1a3a",
    desc: "Para a rede que quer tudo ligado, sem limite de lojas.",
    limits: ["Lojas <b>ilimitadas</b>", "Usuários <b>ilimitados</b>", "Caixas <b>ilimitados</b>"],
    items: ["Tudo do Profissional", "NF-e de entrada (DF-e)", "Patrimônio", "Servidor local (loja offline)", "Precificação: preço × mercado"],
  },
];

const MODULES = [
  { name: "Base: PDV e vendas", c: "#2563eb", plan: "Todos os planos", desc: "PDV, vendas, produtos, clientes e fiscal NFC-e/NF-e. O coração do sistema." },
  { name: "Estoque e compras", c: "#0284c7", plan: "Profissional", desc: "Movimentações, inventário, lotes, pedidos de compra e etiquetas." },
  { name: "Financeiro", c: "#1d4ed8", plan: "Profissional", desc: "Contas a pagar e receber, fluxo de caixa, recorrências e DRE." },
  { name: "NF-e de entrada (DF-e)", c: "#0891b2", plan: "Completo", desc: "Notas dos fornecedores chegam sozinhas e viram entrada no estoque." },
  { name: "Patrimônio", c: "#0a1a3a", plan: "Completo", desc: "Controle dos bens da empresa: equipamentos, móveis e veículos." },
  { name: "Servidor local", c: "#3b82f6", plan: "Completo", desc: "A loja segue vendendo mesmo sem internet e sincroniza quando voltar." },
  { name: "Precificação", c: "#f59e0b", plan: "Completo", desc: "Compare seus preços com o mercado e ajuste com margem mínima garantida." },
  { name: "Analítico de SEO", c: "#0e7490", plan: "Adicional", desc: "Palavras-chave e análise das páginas de produto para aparecer no Google." },
  { name: "Cosmos (IA)", c: "#1e3a8a", plan: "Adicional", desc: "Assistente de IA que conversa com os dados da sua loja em português." },
];

// [linha, básico, profissional, completo] — true/false ou texto
const COMPARE = [
  ["Preço mensal", "R$ 149,90", "R$ 349,90", "R$ 799,90"],
  ["Lojas", "1", "3", "Ilimitadas"],
  ["Usuários", "5", "15", "Ilimitados"],
  ["Caixas (terminais)", "2", "6", "Ilimitados"],
  ["PDV desktop, web e app", true, true, true],
  ["NFC-e e NF-e", true, true, true],
  ["Estoque e compras", false, true, true],
  ["Financeiro e DRE", false, true, true],
  ["NF-e de entrada (DF-e)", false, false, true],
  ["Patrimônio", false, false, true],
  ["Servidor local (loja offline)", false, false, true],
  ["Precificação × mercado", false, false, true],
  ["Cosmos IA e SEO", "Adicional", "Adicional", "Adicional"],
];

const FAQ = [
  ["O caixa para se a internet cair?", "Não. O PDV desktop continua vendendo offline, emite NFC-e em contingência e envia tudo ao servidor quando a conexão volta. No plano Completo, o servidor local mantém a loja inteira funcionando sem internet."],
  ["Em quais aparelhos o Starrp funciona?", "A retaguarda e o PDV web rodam no navegador. O PDV desktop tem instalador para Windows e versão para Linux. O app móvel está disponível para Android e iOS."],
  ["Posso trocar de plano depois?", "Sim. Você pode subir ou descer de plano quando quiser; os módulos são liberados na hora, sem reinstalar nada."],
  ["Preciso de certificado digital para emitir nota?", "Sim, para NFC-e e NF-e é preciso o certificado A1 da empresa e o CSC da SEFAZ. Nossa equipe ajuda a configurar na implantação."],
  ["Tenho várias lojas. Cada uma vê só os próprios dados?", "Sim. Produtos, clientes e fornecedores podem ser compartilhados pela rede, enquanto vendas, caixa, estoque e financeiro ficam isolados por loja. Cada usuário acessa só as lojas liberadas para ele."],
  ["Como funciona o precificador da concorrência?", "O Starrp pesquisa o preço dos seus produtos no mercado de hora em hora, confere se cada oferta é mesmo o seu produto e compara com a mediana. Quando vale ajustar, ele sugere um preço que nunca fica abaixo do seu custo mais a margem mínima, e você aprova ou recusa."],
  ["O que é a Cosmos?", "É o assistente de IA do Starrp. Você pergunta em português sobre vendas, estoque e clientes, e ela responde com base nos dados da sua conta. É contratada à parte, em qualquer plano."],
];

// ===== Utilitários =====
const $ = (s, el = document) => el.querySelector(s);
const brl = (v, digits = 2) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: digits, maximumFractionDigits: digits });
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

function renderPlans() {
  $("#plans").innerHTML = PLANS.map((p) => {
    const [reais, cents] = p.price.toFixed(2).split(".");
    return `
    <article class="plan ${p.featured ? "featured" : ""}" style="--c:${p.color}" data-reveal>
      ${p.featured ? '<span class="badge">Mais escolhido</span>' : ""}
      <h3 class="text-xl font-semibold" style="color:${p.color}">${p.name}</h3>
      <p class="mt-2 min-h-[3rem] text-sm text-muted">${p.desc}</p>
      <p class="mt-6 flex items-baseline gap-1">
        <span class="text-lg font-semibold text-muted">R$</span>
        <span class="price">${reais}</span><span class="text-xl font-bold">,${cents}</span>
        <span class="ml-1 text-sm text-muted">/mês</span>
      </p>
      <a href="#contato" data-plan="${p.name}" class="btn ${p.featured ? "btn-primary" : "btn-outline"} mt-6 w-full">
        Assinar o ${p.name} ›
      </a>
      <p class="mt-2 text-center text-xs text-muted">7 dias grátis, sem cartão de crédito</p>
      <p class="plan-sep">O que inclui</p>
      <ul class="flex-1 space-y-3 text-sm">
        ${p.limits.map((l) => `<li class="plan-limit"><span>${l}</span></li>`).join("")}
        ${p.items.map((i) => `<li><span>${i}</span></li>`).join("")}
      </ul>
    </article>`;
  }).join("");

  // Escolher um plano já seleciona no formulário.
  document.querySelectorAll("[data-plan]").forEach((a) =>
    a.addEventListener("click", () => { $("#contact-form select[name=plano]").value = a.dataset.plan; }));
}

function renderCompare() {
  const cell = (v) => v === true ? '<span class="yes">✓</span>' : v === false ? '<span class="no">—</span>' : v;
  $("#compare").innerHTML = COMPARE.map(([label, ...vals]) =>
    `<tr class="hover:bg-slate-50"><td class="px-6 py-3 font-medium">${label}</td>${vals.map((v) => `<td class="px-6 py-3">${cell(v)}</td>`).join("")}</tr>`).join("");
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

function setupForm() {
  const form = $("#contact-form"), msg = $("#form-msg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let ok = true;
    ["nome", "loja", "whats"].forEach((k) => {
      const input = form.elements[k];
      const bad = !String(data[k] || "").trim() || (k === "whats" && String(data[k]).replace(/\D/g, "").length < 10);
      input.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    const lgpd = form.elements.lgpd.checked;
    msg.classList.remove("hidden");
    if (ok && !lgpd) {
      msg.className = "mt-3 text-center text-sm text-red-600";
      msg.textContent = "Marque a autorização de uso dos dados para continuar.";
      return;
    }
    if (!ok) {
      msg.className = "mt-3 text-center text-sm text-red-600";
      msg.textContent = "Preencha nome, loja e um WhatsApp com DDD.";
      return;
    }
    const text = `Olá! Quero uma demonstração do Starrp.\nNome: ${data.nome}\nLoja: ${data.loja}\nWhatsApp: ${data.whats}\nPlano: ${data.plano}${data.msg ? `\nMensagem: ${data.msg}` : ""}`;
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
    msg.className = "mt-3 text-center text-sm text-emerald-600";
    msg.textContent = "Abrimos o WhatsApp com a sua mensagem. É só enviar!";
    form.reset();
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

// Google Analytics só com o ID configurado e depois do "aceitar" (LGPD).
function setupAnalytics() {
  if (!CONFIG.ga4) return;
  const KEY = "starrp-cookies";
  const load = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${CONFIG.ga4}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", CONFIG.ga4);
  };
  const choice = localStorage.getItem(KEY);
  if (choice === "ok") return load();
  if (choice === "no") return;
  const bar = document.createElement("div");
  bar.className = "cookie-bar";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Aviso de cookies");
  bar.innerHTML = `<p>Usamos cookies de medição para melhorar o site. Veja a <a href="privacidade.html">Política de Privacidade</a>.</p>
    <div class="flex gap-2"><button class="btn btn-outline" data-c="no">Recusar</button><button class="btn btn-primary" data-c="ok">Aceitar</button></div>`;
  bar.addEventListener("click", (e) => {
    const c = e.target.dataset && e.target.dataset.c;
    if (!c) return;
    localStorage.setItem(KEY, c);
    bar.remove();
    if (c === "ok") load();
  });
  document.body.appendChild(bar);
}

// ===== Início =====
renderModules();
renderPlans();
renderCompare();
renderFaq();
faqSchema();
maskPhone($("#contact-form input[name=whats]"));
setupAnalytics();
$("#year").textContent = new Date().getFullYear();
setupMenu();
setupForm();
startRotator();
if (!reduced) startPdvDemo();
setupReveal(buildBars());
