/**
 * WAVECRAFT — main.js
 * Lê o CONFIG de config.js e monta toda a página dinamicamente.
 * Não é necessário editar este arquivo.
 */

(function () {
  "use strict";

  /* ── Helpers ────────────────────────────────────────────── */
  function el(tag, attrs = {}, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else e.setAttribute(k, v);
    }
    children.forEach((c) => {
      if (typeof c === "string") e.insertAdjacentHTML("beforeend", c);
      else if (c) e.appendChild(c);
    });
    return e;
  }

  function wavePath(seed) {
    let d = "M0 16 ";
    for (let i = 0; i < 40; i++) {
      const x = i * 5;
      const amp = 6 + Math.abs(Math.sin((i + seed) * 0.8)) * 10;
      const y = 16 + Math.sin(i * 0.9 + seed) * amp;
      d += `Q${x + 2.5} ${y.toFixed(1)} ${x + 5} 16 `;
    }
    return d;
  }

  /* ── Apply theme from config ────────────────────────────── */
  function applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty("--accent",        theme.accent);
    root.style.setProperty("--accent-hover",  theme.accentHover);
    root.style.setProperty("--bg",            theme.bg);
    root.style.setProperty("--surface",       theme.surface);
    root.style.setProperty("--surface-hover", theme.surfaceHover);
    root.style.setProperty("--text",          theme.text);
    root.style.setProperty("--text-muted",    theme.textMuted);
    document.body.style.background = theme.bg;
  }

  /* ── NAV ────────────────────────────────────────────────── */
  function buildNav(cfg) {
    const nav = el("nav");
    const inner = el("div", { class: "container nav-inner" });

    inner.appendChild(
      el("a", { href: "#", class: "nav-logo" }, cfg.brand.logo)
    );

    const ul = el("ul", { class: "nav-links" });
    [
      { label: "Amostras", href: "#preview" },
      { label: "Preços",   href: "#pricing" },
      { label: "FAQ",      href: "#faq" },
    ].forEach(({ label, href }) => {
      ul.appendChild(el("li", {}, el("a", { href }, label)));
    });
    inner.appendChild(ul);

    inner.appendChild(
      el(
        "a",
        { href: cfg.hero.ctaPrimary.href, class: "btn-primary",
          style: "padding:0.6rem 1.4rem;font-size:0.82rem" },
        "Comprar agora"
      )
    );

    nav.appendChild(inner);
    return nav;
  }

  /* ── HERO ───────────────────────────────────────────────── */
  function buildHero(cfg) {
    const hero = el("div", { class: "hero" });

    // Waveform decoration
    const deco = el("div", { class: "waveform-deco", "aria-hidden": "true" });
    deco.innerHTML = `<svg viewBox="0 0 420 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="${wavePath(0)}" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <path d="${wavePath(3)}" stroke="var(--accent)" stroke-width="0.5" stroke-linecap="round" fill="none" opacity="0.4"/>
    </svg>`;
    hero.appendChild(deco);

    hero.appendChild(el("div", { class: "hero-eyebrow" }, cfg.brand.tagline));

    const h1 = el("h1", { class: "hero-title" });
    h1.innerHTML =
      cfg.hero.headline.join("<br>") +
      `<br><span class="highlight">${cfg.hero.headlineHighlight}</span>`;
    hero.appendChild(h1);

    hero.appendChild(el("p", { class: "hero-desc" }, cfg.hero.description));

    const actions = el("div", { class: "hero-actions" });
    actions.appendChild(
      el("a", { href: cfg.hero.ctaPrimary.href, class: "btn-primary" },
        cfg.hero.ctaPrimary.label)
    );
    actions.appendChild(
      el("a", { href: cfg.hero.ctaSecondary.href, class: "btn-ghost" },
        cfg.hero.ctaSecondary.label)
    );
    hero.appendChild(actions);

    return hero;
  }

  /* ── STATS ──────────────────────────────────────────────── */
  function buildStats(stats) {
    const bar = el("div", { class: "stats-bar",
      style: `grid-template-columns: repeat(${stats.length}, 1fr)` });
    stats.forEach(({ value, label }) => {
      const s = el("div", { class: "stat" });
      s.appendChild(el("div", { class: "stat-value" }, value));
      s.appendChild(el("div", { class: "stat-label" }, label));
      bar.appendChild(s);
    });
    return bar;
  }

  /* ── SOUND PREVIEW ──────────────────────────────────────── */
  function buildPreview(cfg) {
    const section = el("section", { class: "section", id: "preview" });

    section.appendChild(el("div", { class: "section-tag" }, cfg.preview.tag));
    section.appendChild(el("h2", { class: "section-title" }, cfg.preview.title));
    section.appendChild(el("p", { class: "section-desc" }, cfg.preview.description));

    // Category pills
    const cats = el("div", { class: "cats" });
    cfg.categories.forEach((cat, i) => {
      const pill = el("button", { class: "cat-pill" + (i === 0 ? " active" : "") }, cat);
      pill.addEventListener("click", () => {
        cats.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        filterSounds(cat === "Todos" ? null : cat);
      });
      cats.appendChild(pill);
    });
    section.appendChild(cats);

    // Sound grid
    const grid = el("div", { class: "sound-grid", id: "soundGrid" });
    let playingIdx = null;

    cfg.sounds.forEach((sound, i) => {
      const card = el("div", { class: "sound-card", "data-cat": sound.category });

      const top = el("div", { class: "sound-top" });
      top.appendChild(el("span", { class: "sound-cat" }, sound.category));

      const playBtn = el("button", { class: "play-btn", title: "Reproduzir" }, "▶");
      top.appendChild(playBtn);
      card.appendChild(top);

      card.appendChild(el("div", { class: "sound-name" }, sound.name));

      // Mini waveform SVG
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "mini-wave");
      svg.setAttribute("viewBox", "0 0 200 32");
      svg.setAttribute("fill", "none");
      svg.setAttribute("xmlns", svgNS);
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", wavePath(i));
      path.setAttribute("stroke", "var(--accent)");
      path.setAttribute("stroke-width", "1.5");
      path.setAttribute("stroke-linecap", "round");
      svg.appendChild(path);
      card.appendChild(svg);

      card.appendChild(el("div", { class: "sound-dur" }, sound.duration));

      // Play interaction
      let timer = null;
      card.addEventListener("click", () => {
        const allCards = grid.querySelectorAll(".sound-card");
        if (playingIdx === i) {
          card.classList.remove("playing");
          playBtn.textContent = "▶";
          clearTimeout(timer);
          playingIdx = null;
        } else {
          allCards.forEach((c) => {
            c.classList.remove("playing");
            c.querySelector(".play-btn").textContent = "▶";
          });
          card.classList.add("playing");
          playBtn.textContent = "■";
          playingIdx = i;

          // Play real audio if file is provided
          if (sound.file) {
            const audio = new Audio(sound.file);
            audio.play().catch(() => {});
            audio.onended = () => {
              card.classList.remove("playing");
              playBtn.textContent = "▶";
              playingIdx = null;
            };
          } else {
            // Simulate playback for demo
            clearTimeout(timer);
            timer = setTimeout(() => {
              if (playingIdx === i) {
                card.classList.remove("playing");
                playBtn.textContent = "▶";
                playingIdx = null;
              }
            }, 2500);
          }
        }
      });

      grid.appendChild(card);
    });

    section.appendChild(grid);

    function filterSounds(cat) {
      grid.querySelectorAll(".sound-card").forEach((card) => {
        const match = !cat || card.dataset.cat === cat;
        card.style.display = match ? "" : "none";
      });
    }

    return section;
  }

  /* ── PRICING ────────────────────────────────────────────── */
  function buildPricing(cfg) {
    const section = el("section", { class: "section", id: "pricing" });

    section.appendChild(el("div", { class: "section-tag" }, cfg.pricing.tag));
    section.appendChild(el("h2", { class: "section-title" }, cfg.pricing.title));
    section.appendChild(el("p", { class: "section-desc" }, cfg.pricing.description));

    const grid = el("div", { class: "pricing-grid" });

    cfg.pricing.plans.forEach((plan) => {
      const card = el("div", { class: "price-card" + (plan.featured ? " featured" : "") });

      if (plan.featured && plan.featuredBadge) {
        card.appendChild(el("div", { class: "featured-badge" }, plan.featuredBadge));
      }

      card.appendChild(el("div", { class: "plan-name" }, plan.name));

      const priceEl = el("div", { class: "plan-price" });
      priceEl.innerHTML = `<sup>${plan.currency}</sup>${plan.price}`;
      card.appendChild(priceEl);

      card.appendChild(el("div", { class: "plan-period" }, plan.period));

      const featureList = el("ul", { class: "plan-features" });
      plan.features.forEach((f) => featureList.appendChild(el("li", {}, f)));
      card.appendChild(featureList);

      const cta = el("button", { class: "plan-cta" }, plan.ctaLabel);
      cta.addEventListener("click", () => {
        if (plan.ctaHref && plan.ctaHref !== "#") window.location.href = plan.ctaHref;
      });
      card.appendChild(cta);

      grid.appendChild(card);
    });

    section.appendChild(grid);
    return section;
  }

  /* ── TESTIMONIALS ───────────────────────────────────────── */
  function buildTestimonials(cfg) {
    const section = el("section", { class: "section" });

    section.appendChild(el("div", { class: "section-tag" }, cfg.testimonials.tag));
    section.appendChild(el("h2", { class: "section-title" }, cfg.testimonials.title));
    section.appendChild(el("p", { class: "section-desc" }, cfg.testimonials.description));

    const grid = el("div", { class: "testi-grid" });

    cfg.testimonials.items.forEach((t) => {
      const card = el("div", { class: "testi-card" });
      card.appendChild(el("p", { class: "testi-text" }, `"${t.text}"`));

      const author = el("div", { class: "testi-author" });
      author.appendChild(el("div", { class: "testi-avatar" }, t.initials));

      const info = el("div", {});
      info.appendChild(el("div", { class: "testi-name" }, t.name));
      info.appendChild(el("div", { class: "testi-role" }, t.role));
      author.appendChild(info);

      card.appendChild(author);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    return section;
  }

  /* ── CTA FINAL ──────────────────────────────────────────── */
  function buildCTA(cfg) {
    const section = el("section", { class: "cta-section" });

    const title = el("h2", { class: "cta-title" });
    const parts = cfg.cta.headline;
    title.innerHTML = parts
      .map((p) =>
        p === cfg.cta.headlineHighlight
          ? `<span class="highlight">${p}</span>`
          : p
      )
      .join("<br>");
    section.appendChild(title);

    section.appendChild(el("p", { class: "cta-desc" }, cfg.cta.description));

    const btn = el(
      "a",
      { href: cfg.cta.buttonHref, class: "btn-primary",
        style: "padding:1.1rem 3rem;font-size:1rem" },
      cfg.cta.buttonLabel
    );
    section.appendChild(btn);

    return section;
  }

  /* ── FOOTER ─────────────────────────────────────────────── */
  function buildFooter(cfg) {
    const footer = el("footer");
    footer.appendChild(el("div", { class: "nav-logo" }, cfg.brand.logo));
    footer.appendChild(el("div", {}, cfg.footer.copy));

    if (cfg.footer.links.length) {
      const links = el("div", { class: "footer-links" });
      cfg.footer.links.forEach(({ label, href }) => {
        links.appendChild(el("a", { href }, label));
      });
      footer.appendChild(links);
    }

    return footer;
  }

  /* ── MOUNT ──────────────────────────────────────────────── */
  function mount() {
    const cfg = window.CONFIG;
    if (!cfg) {
      console.error("config.js não carregado.");
      return;
    }

    applyTheme(cfg.theme);

    const body = document.body;

    // Nav
    body.appendChild(buildNav(cfg));

    // Hero section
    const heroWrap = el("div", { class: "container" });
    heroWrap.appendChild(buildHero(cfg));
    body.appendChild(heroWrap);

    // Stats
    const statsWrap = el("div", { class: "container" });
    statsWrap.appendChild(buildStats(cfg.stats));
    body.appendChild(statsWrap);

    // Preview
    const previewWrap = el("div", { class: "container" });
    previewWrap.appendChild(buildPreview(cfg));
    body.appendChild(previewWrap);

    // Pricing
    const pricingWrap = el("div", { class: "container" });
    pricingWrap.appendChild(buildPricing(cfg));
    body.appendChild(pricingWrap);

    // Testimonials
    const testiWrap = el("div", { class: "container" });
    testiWrap.appendChild(buildTestimonials(cfg));
    body.appendChild(testiWrap);

    // CTA
    const ctaWrap = el("div", { class: "container" });
    ctaWrap.appendChild(buildCTA(cfg));
    body.appendChild(ctaWrap);

    // Footer
    const footerWrap = el("div", { class: "container" });
    footerWrap.appendChild(buildFooter(cfg));
    body.appendChild(footerWrap);
  }

  document.addEventListener("DOMContentLoaded", mount);
})();
