/**
 * ============================================================
 *  WAVECRAFT — ARQUIVO DE CONFIGURAÇÃO
 *  Edite este arquivo para personalizar toda a landing page.
 *  Não é necessário mexer em index.html, style.css ou main.js
 * ============================================================
 */

const CONFIG = {

  // ── MARCA ─────────────────────────────────────────────────
  brand: {
    logo: "◈ WAVECRAFT",          // Nome / logotipo no topo
    tagline: "Sound Effects Pack", // Texto pequeno sobre o título
  },

  // ── HERO ──────────────────────────────────────────────────
  hero: {
    headline: ["O som que faz", "seu projeto"],
    headlineHighlight: "decolar",  // Palavra em destaque (verde)
    description:
      "+800 efeitos sonoros profissionais, prontos para uso em games, vídeos, podcasts e muito mais. Licença comercial inclusa.",
    ctaPrimary: {
      label: "Comprar o Pack — R$97",
      href: "#pricing",
    },
    ctaSecondary: {
      label: "▶ Ouvir amostra",
      href: "#preview",
    },
  },

  // ── ESTATÍSTICAS (barra abaixo do hero) ───────────────────
  stats: [
    { value: "800+", label: "Sound Effects" },
    { value: "24bit",label: "Alta Qualidade" },
    { value: "∞",    label: "Uso Comercial"  },
  ],

  // ── SEÇÃO DE PREVIEW DE SONS ──────────────────────────────
  preview: {
    tag: "Prévia",
    title: "O que está dentro do pack",
    description:
      "Sons organizados por categoria para você encontrar o que precisa em segundos.",
  },

  // ── CATEGORIAS (pills de filtro) ──────────────────────────
  categories: [
    "Todos",
    "Interface UI",
    "Impacto",
    "Ambiente",
    "Notificação",
    "Explosão",
    "Natureza",
  ],

  // ── SONS DE EXEMPLO ───────────────────────────────────────
  // Adicione quantos quiser. "file" pode ser caminho local ou URL.
  sounds: [
    { name: "Click Suave",      category: "Interface UI", duration: "0.3s", file: "" },
    { name: "Swoosh de Tela",   category: "Interface UI", duration: "0.6s", file: "" },
    { name: "Notificação Pop",  category: "Notificação",  duration: "0.8s", file: "" },
    { name: "Impacto Grave",    category: "Impacto",      duration: "1.2s", file: "" },
    { name: "Chuva Ambiente",   category: "Ambiente",     duration: "loop", file: "" },
    { name: "Explosão Média",   category: "Explosão",     duration: "2.1s", file: "" },
    { name: "Vento Florestal",  category: "Natureza",     duration: "loop", file: "" },
    { name: "Alerta Crítico",   category: "Notificação",  duration: "1.0s", file: "" },
  ],

  // ── PLANOS DE PREÇO ───────────────────────────────────────
  pricing: {
    tag: "Planos",
    title: "Escolha seu pacote",
    description: "Pagamento único. Sem assinatura. Seus sons, para sempre.",
    plans: [
      {
        name: "Starter",
        price: "47",
        currency: "R$",
        period: "pagamento único",
        featured: false,
        features: [
          "300 sound effects",
          "Formato MP3 (192kbps)",
          "Uso pessoal",
          "Download imediato",
        ],
        ctaLabel: "Começar",
        ctaHref: "#",
      },
      {
        name: "Pro",
        price: "97",
        currency: "R$",
        period: "pagamento único",
        featured: true,           // ← destaca este plano
        featuredBadge: "Mais popular",
        features: [
          "800+ sound effects",
          "WAV 24bit + MP3",
          "Licença comercial ilimitada",
          "Download imediato",
          "Atualizações gratuitas",
        ],
        ctaLabel: "Comprar agora",
        ctaHref: "#",
      },
      {
        name: "Studio",
        price: "197",
        currency: "R$",
        period: "pagamento único",
        featured: false,
        features: [
          "Tudo do Pro",
          "+200 sons exclusivos",
          "Stems e loops inclusos",
          "Suporte prioritário",
          "Arquivos sem compressão (FLAC)",
        ],
        ctaLabel: "Adquirir",
        ctaHref: "#",
      },
    ],
  },

  // ── DEPOIMENTOS ───────────────────────────────────────────
  testimonials: {
    tag: "Depoimentos",
    title: "Quem usa, aprova",
    description: "Criadores de todo o Brasil usando WAVECRAFT nos seus projetos.",
    items: [
      {
        text: "Economizei horas de trabalho. Os sons de UI do pack são exatamente o que eu precisava para meu app mobile.",
        name: "Lucas Carvalho",
        role: "Dev Indie / São Paulo",
        initials: "LC",
      },
      {
        text: "Qualidade incrível pelo preço. Uso em todos os meus vídeos do YouTube e os inscritos sempre perguntam de onde vêm os efeitos.",
        name: "Ana Mello",
        role: "Criadora de Conteúdo / BH",
        initials: "AM",
      },
      {
        text: "Trabalho com pós-produção de jogos e o pack Studio virou minha primeira opção para prototipagem rápida. Recomendo.",
        name: "Rodrigo Pires",
        role: "Game Designer / Curitiba",
        initials: "RP",
      },
    ],
  },

  // ── CTA FINAL ─────────────────────────────────────────────
  cta: {
    headline: ["Pronto para", "soar bem"],
    headlineHighlight: "soar bem",
    description: "Sem assinatura. Sem royalties. Baixe hoje e use para sempre.",
    buttonLabel: "Comprar o Pack Pro — R$97",
    buttonHref: "#pricing",
  },

  // ── RODAPÉ ────────────────────────────────────────────────
  footer: {
    copy: "© 2025 WAVECRAFT · Todos os direitos reservados",
    links: [
      // { label: "Termos de uso", href: "#" },
      // { label: "Contato",       href: "#" },
    ],
  },

  // ── TEMA / CORES ──────────────────────────────────────────
  theme: {
    accent: "#c8ff57",        // Cor de destaque principal
    accentHover: "#d4ff6e",   // Hover da cor de destaque
    bg: "#0a0a0f",            // Fundo da página
    surface: "#0d0d14",       // Fundo dos cards
    surfaceHover: "#131320",  // Hover dos cards
    text: "#f0ede6",          // Texto principal
    textMuted: "rgba(240,237,230,0.55)", // Texto secundário
  },

};
