/* ============================================
   VH Despachante — Main Script
   ============================================ */

const WHATSAPP_URL =
  "https://wa.me/5538999696808?text=" +
  encodeURIComponent("Olá! Gostaria de solicitar atendimento da VH Despachante.");

/* ---------- Data ---------- */
const services = [
  { icon: "car", title: "Transferência de Veículos", desc: "Transferência de propriedade com segurança e agilidade." },
  { icon: "credit-card", title: "IPVA", desc: "Pagamento e regularização do IPVA sem dor de cabeça." },
  { icon: "file-text", title: "Licenciamento Anual", desc: "Licenciamento atualizado para você circular tranquilo." },
  { icon: "tag", title: "Emplacamento", desc: "Emplacamento completo dentro das normas do DETRAN." },
  { icon: "refresh-cw", title: "Segunda Via de Documentos", desc: "Emissão de segunda via de CRLV, CRV e demais documentos." },
  { icon: "shield-check", title: "Regularização de Veículos", desc: "Regularize débitos, restrições e pendências." },
  { icon: "send", title: "Comunicação de Venda", desc: "Comunicação oficial de venda ao órgão competente." },
  { icon: "edit-3", title: "Alteração de Dados", desc: "Alteração de características e dados cadastrais." },
  { icon: "truck", title: "Transferência Interestadual", desc: "Transferência entre estados com toda documentação." },
  { icon: "bike", title: "Documentação de Motos", desc: "Serviços especializados para motocicletas." },
  { icon: "map-pin", title: "Placas Mercosul", desc: "Instalação e substituição de placas Mercosul." },
  { icon: "printer", title: "Xerox e Impressões", desc: "Cópias autenticadas e impressões de documentos." },
];

const differentials = [
  { icon: "zap", title: "Atendimento Rápido" },
  { icon: "shield-check", title: "Segurança Jurídica" },
  { icon: "sparkles", title: "Agilidade nos Processos" },
  { icon: "handshake", title: "Atendimento Personalizado" },
  { icon: "check-circle-2", title: "Transparência" },
  { icon: "wallet", title: "Facilidade no Pagamento" },
  { icon: "award", title: "Experiência no Mercado" },
  { icon: "message-circle", title: "Atendimento via WhatsApp" },
];

const steps = [
  { title: "Entre em contato", desc: "Fale conosco pelo WhatsApp ou telefone." },
  { title: "Envie seus documentos", desc: "Nos envie a documentação necessária." },
  { title: "Analisamos o processo", desc: "Avaliamos e planejamos cada etapa." },
  { title: "Executamos toda documentação", desc: "Cuidamos de toda a burocracia por você." },
  { title: "Processo concluído", desc: "Você recebe tudo pronto e regularizado." },
];

const tips = [
  { title: "Como fazer transferência de veículo", desc: "Passo a passo para transferir a propriedade do seu carro sem complicações.", image: "assets/tip-transfer.jpg", tag: "Transferência" },
  { title: "Quando pagar o IPVA", desc: "Entenda o calendário do IPVA e evite multas e juros no seu estado.", image: "assets/tip-ipva.jpg", tag: "IPVA" },
  { title: "Como evitar multas por documentação vencida", desc: "Dicas essenciais para manter a documentação sempre em dia.", image: "assets/tip-fines.jpg", tag: "Multas" },
  { title: "O que fazer ao comprar um veículo usado", desc: "Checklist completo para comprar seu carro usado com segurança.", image: "assets/tip-used-car.jpg", tag: "Compra" },
  { title: "Documentos necessários para transferência", desc: "A lista definitiva de documentos exigidos no processo de transferência.", image: "assets/tip-docs.jpg", tag: "Documentos" },
  { title: "Como emitir segunda via do CRLV", desc: "Aprenda como emitir a segunda via do CRLV de forma rápida e prática.", image: "assets/tip-crlv.jpg", tag: "CRLV" },
];

const galleryItems = [
  { src: "assets/gallery-plate.jpg", alt: "Placa Mercosul", label: "Placas Mercosul", span: "md:col-span-2 md:row-span-2" },
  { src: "assets/hero-vehicles.jpg", alt: "Veículos", label: "Carros" },
  { src: "assets/gallery-moto.jpg", alt: "Motocicleta", label: "Motos" },
  { src: "assets/gallery-truck.jpg", alt: "Caminhão", label: "Caminhões" },
  { src: "assets/tip-docs.jpg", alt: "Documentos", label: "Documentos" },
  { src: "assets/gallery-signing.jpg", alt: "Assinatura", label: "Assinatura" },
  { src: "assets/tip-crlv.jpg", alt: "CRLV digital", label: "CRLV" },
  { src: "assets/hero-documents.jpg", alt: "Atendimento", label: "Atendimento" },
];

/* ---------- Render: Services ---------- */
function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = services
    .map(
      (s, i) => `
    <div class="reveal" style="transition-delay:${i * 40}ms">
      <div class="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-brand-blue hover:shadow-elegant">
        <div class="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-gold/20 opacity-0 transition-all duration-500 group-hover:opacity-100"></div>
        <div class="relative flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue text-white transition-all duration-500 group-hover:bg-brand-gold group-hover:text-brand-black group-hover:rotate-6">
          <i data-lucide="${s.icon}" class="h-7 w-7"></i>
        </div>
        <h3 class="relative mt-5 text-lg font-bold text-brand-black">${s.title}</h3>
        <p class="relative mt-2 text-sm leading-relaxed text-muted-foreground">${s.desc}</p>
        <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="relative mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-blue transition-all group-hover:gap-2">
          Saiba Mais
          <i data-lucide="chevron-right" class="h-4 w-4"></i>
        </a>
      </div>
    </div>`,
    )
    .join("");
}

/* ---------- Render: Differentials ---------- */
function renderDifferentials() {
  const grid = document.getElementById("differentials-grid");
  grid.innerHTML = differentials
    .map(
      (d, i) => `
    <div class="reveal" style="transition-delay:${i * 50}ms">
      <div class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-500 hover:border-brand-gold hover:bg-white/10">
        <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold text-brand-black transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
          <i data-lucide="${d.icon}" class="h-6 w-6"></i>
        </div>
        <h3 class="mt-4 text-lg font-bold">${d.title}</h3>
        <div class="mt-3 flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold/80">
          <i data-lucide="check-circle-2" class="h-3.5 w-3.5"></i>
          Garantido
        </div>
      </div>
    </div>`,
    )
    .join("");
}

/* ---------- Render: Process ---------- */
function renderProcess() {
  const container = document.getElementById("process-steps");
  container.innerHTML = steps
    .map((s, i) => {
      const left = i % 2 === 0;
      return `
    <div class="reveal" style="transition-delay:${i * 80}ms">
      <div class="grid gap-4 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div class="${left ? "lg:order-1" : "lg:order-2"}">
          <div class="rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-elegant md:p-8 ${
            left ? "lg:text-right" : "lg:text-left"
          }">
            <div class="text-xs font-bold uppercase tracking-widest text-brand-blue">Etapa ${String(i + 1).padStart(2, "0")}</div>
            <h3 class="mt-2 text-2xl font-black text-brand-black">${s.title}</h3>
            <p class="mt-2 text-muted-foreground">${s.desc}</p>
          </div>
        </div>
        <div class="hidden lg:flex lg:justify-center ${left ? "lg:order-2" : "lg:order-1"}">
          <div class="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue text-2xl font-black text-white shadow-elegant ring-8 ring-white">
            ${i + 1}
            <span class="absolute -inset-2 rounded-full border-2 border-dashed border-brand-gold animate-spin-slow"></span>
          </div>
        </div>
      </div>
    </div>`;
    })
    .join("");
}

/* ---------- Render: Tips ---------- */
function renderTips() {
  const grid = document.getElementById("tips-grid");
  grid.innerHTML = tips
    .map(
      (t, i) => `
    <div class="reveal" style="transition-delay:${i * 60}ms">
      <article class="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant">
        <div class="relative aspect-[16/10] overflow-hidden">
          <img src="${t.image}" alt="${t.title}" loading="lazy" width="800" height="600"
               class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <span class="absolute left-4 top-4 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-brand-black">${t.tag}</span>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-black text-brand-black transition-colors group-hover:text-brand-blue">${t.title}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${t.desc}</p>
          <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-blue transition-all group-hover:gap-2">
            Tirar dúvida
            <i data-lucide="arrow-right" class="h-4 w-4"></i>
          </a>
        </div>
      </article>
    </div>`,
    )
    .join("");
}

/* ---------- Render: Gallery ---------- */
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = galleryItems
    .map(
      (g, i) => `
    <div class="reveal group relative overflow-hidden rounded-2xl ${g.span || ""}" style="transition-delay:${i * 40}ms">
      <img src="${g.src}" alt="${g.alt}" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-125" />
      <div class="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/20 to-transparent opacity-70 transition-opacity group-hover:opacity-90"></div>
      <div class="absolute inset-x-4 bottom-4 text-white">
        <div class="text-xs font-bold uppercase tracking-widest text-brand-gold">VH</div>
        <div class="mt-1 text-lg font-black">${g.label}</div>
      </div>
    </div>`,
    )
    .join("");
}

/* ---------- Navbar ---------- */
function initNavbar() {
  const header = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const menuBtn = document.getElementById("menu-btn");
  const menuIcon = document.getElementById("menu-icon");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function onScroll() {
    const scrolled = window.scrollY > 24;
    if (scrolled) {
      header.classList.add("bg-white/95", "backdrop-blur-md");
      header.classList.remove("bg-transparent");
      header.style.boxShadow = "0 4px 24px -8px rgba(10,79,191,0.15)";
      navLinks.forEach((l) => {
        l.classList.remove("text-white", "hover:text-brand-gold");
        l.classList.add("text-brand-black", "hover:text-brand-blue");
      });
      menuIcon && menuIcon.classList.remove("text-white");
    } else {
      header.classList.remove("bg-white/95", "backdrop-blur-md");
      header.classList.add("bg-transparent");
      header.style.boxShadow = "";
      navLinks.forEach((l) => {
        l.classList.add("text-white", "hover:text-brand-gold");
        l.classList.remove("text-brand-black", "hover:text-brand-blue");
      });
    }
    if (menuBtn) menuBtn.classList.toggle("text-brand-black", scrolled);
    if (menuBtn) menuBtn.classList.toggle("text-white", !scrolled);
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  let open = false;
  function toggleMenu() {
    open = !open;
    mobileMenu.classList.toggle("hidden", !open);
    menuIcon.setAttribute("data-lucide", open ? "x" : "menu");
    lucide.createIcons();
  }
  menuBtn.addEventListener("click", toggleMenu);
  mobileLinks.forEach((l) =>
    l.addEventListener("click", () => {
      if (open) toggleMenu();
    }),
  );
}

/* ---------- Hero Slider ---------- */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const contents = document.querySelectorAll(".hero-slide-content");
  const dots = document.querySelectorAll(".hero-dot");
  let idx = 0;

  function setSlide(next) {
    slides[idx].classList.remove("active");
    contents[idx].classList.remove("active");
    dots[idx].classList.remove("active");
    idx = next;
    slides[idx].classList.add("active");
    contents[idx].classList.add("active");
    dots[idx].classList.add("active");
  }

  dots.forEach((dot, i) => dot.addEventListener("click", () => setSlide(i)));

  setInterval(() => {
    setSlide((idx + 1) % slides.length);
  }, 6500);
}

/* ---------- Animated Counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll(".counter");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = parseInt(el.dataset.end, 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const value = Math.floor(end * (1 - Math.pow(1 - p, 3)));
          el.textContent = value.toLocaleString("pt-BR") + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.3 },
  );
  counters.forEach((c) => io.observe(c));
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  items.forEach((item) => io.observe(item));
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderDifferentials();
  renderProcess();
  renderTips();
  renderGallery();

  initNavbar();
  initHeroSlider();
  initCounters();
  initReveal();

  document.getElementById("year").textContent = new Date().getFullYear();

  if (window.lucide) lucide.createIcons();
});
