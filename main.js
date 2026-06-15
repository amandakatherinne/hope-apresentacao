import { config } from './config.js?v=8';

gsap.registerPlugin(ScrollTrigger, Observer);

/* =====================================================
   STATE
   ===================================================== */
const State = {
  currIndex: 0,
  isAnimating: false,
  totalScenes: 0,
  pipelineProgress: 0,
  methodStep: 0,
  methodPlates: [],
  cleanups: new Map()
};

/* =====================================================
   THEME INJECTION
   ===================================================== */
const injectTheme = () => {
  const r = document.documentElement.style;
  const c = config.theme.colors;
  r.setProperty('--c-bg', c.bg);
  r.setProperty('--c-text', c.text);
  r.setProperty('--c-text-dim', c.textDim);
  r.setProperty('--c-cyan', c.cyan);
  r.setProperty('--c-purple', c.purple);
  r.setProperty('--c-accent', c.accent);
  r.setProperty('--c-success', c.success);
  r.setProperty('--c-yellow', c.hazardYellow);
  r.setProperty('--c-hazard-red', c.hazardRed);
};

/* =====================================================
   TEMPLATES
   ===================================================== */
const Templates = {

  hero: c => `<section id="scene-${c.id}" class="scene scene--hero" data-type="static">
    <div class="scene-glow scene-glow-cyan"></div>
    <div class="hero-content text-center">
      <h1 class="mega-title neon-off" id="hero-title">${c.content.title}</h1>
      ${c.content.effects?.divider ? '<div class="hero-divider" id="hero-divider" style="transform:scaleX(0)"></div>' : ''}
      ${c.content.secondaryTitle ? `<h2 class="mega-title" style="font-size:5vw;margin-top:1rem"><span class="text-${c.content.secondaryTitleStyle}">${c.content.secondaryTitle}</span></h2>` : ''}
      ${c.content.subtitle ? `<p class="hero-sub" style="margin-top:2rem;opacity:0">${c.content.subtitle}</p>` : ''}
    </div>
  </section>`,

  whoWeAre: c => `<section id="scene-${c.id}" class="scene scene--who-we-are" data-type="static">
    <div class="scene-glow scene-glow-purple"></div>
    <div class="who-we-are-container">
      <div>
        <h1 class="who-title-giant" style="opacity:0;transform:skewX(-5deg)">${c.content.mainText}</h1>
        <p class="who-subtitle" style="opacity:0">${c.content.subText}</p>
      </div>
      <div class="who-manifesto">
        <div class="manifesto-title">${c.content.manifesto.title}</div>
        <div class="manifesto-body">
          ${c.content.manifesto.text.split('. ').filter(l => l.trim()).map(l => `
            <div class="manifesto-line-wrapper">
              <span class="manifesto-text">${l.endsWith('.') ? l : l + '.'}</span>
              <div class="manifesto-block-reveal"></div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  </section>`,

  cards: c => `<section id="scene-${c.id}" class="scene scene--cards" data-type="static">
    <div class="scene-glow scene-glow-cyan"></div>
    <div class="problem-header text-center" style="opacity:0;transform:translateY(20px)">
      <h2 class="${c.content.header.titleClass || ''}">${c.content.header.title}</h2>
      <p class="problem-sub">${c.content.header.subtitle}</p>
    </div>
    <div class="problem-grid">
      ${c.content.cards.map((d, i) => `<div class="card-problem glass-card ${d.tint ? d.tint + '-tint' : ''}" style="opacity:0;transform:translateY(30px)" data-idx="${i}">
        <div class="p-icon"><i class="ph ph-fill ${d.icon}"></i></div>
        <h3>${d.title}</h3>
        <p>${d.description}</p>
      </div>`).join('')}
    </div>
    ${c.content.footer ? `<div class="problem-footer" style="opacity:0">
      <div class="highlight-box">
        <p>${c.content.footer.label}</p>
        <div class="big-number">${c.content.footer.value}</div>
        <p>${c.content.footer.sublabel}</p>
      </div>
    </div>` : ''}
  </section>`,

  statGrid: c => `<section id="scene-${c.id}" class="scene scene--stat-grid" data-type="static">
    <div class="scene-glow scene-glow-cyan"></div>
    <div class="stat-grid-container">
      <div class="stat-grid-header" style="opacity:0;transform:translateY(20px)">
        <h2>${c.content.header.title} <span class="${c.content.header.highlightClass}">${c.content.header.highlight}</span></h2>
        <p>${c.content.header.subtitle}</p>
      </div>
      <div class="stat-grid">
        ${c.content.stats.map((s, i) => `<div class="stat-card glass-card" style="opacity:0;transform:translateY(24px)" data-idx="${i}">
          <div class="stat-icon text-${s.color}"><i class="ph ph-fill ${s.icon}"></i></div>
          <div class="stat-value text-${s.color}">${s.value}</div>
          <div class="stat-unit">${s.unit}</div>
          <div class="stat-label">${s.label}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>`,

  pipeline: c => `<section id="scene-${c.id}" class="scene scene--pipeline accent-${c.accentColor}" data-type="pipeline">
    <div class="scene-glow scene-glow-cyan"></div>
    <div class="pipeline-header">
      <h2>${c.content.header.prefix} <span class="text-${c.accentColor}">${c.content.header.highlight}</span></h2>
      <div class="scroll-hint"><i class="ph ph-arrow-right"></i> ${c.content.scrollHint}</div>
    </div>
    <div class="pipeline-track-wrapper">
      <div class="pipeline-track" id="track-${c.id}">
        ${c.content.nodes.map((n, i) => `<div class="pipeline-node glass-card" data-step="${i + 1}" style="opacity:0;transform:translateY(20px)">
          <div class="node-header">
            <span class="node-city">${n.city}</span>
            <span class="node-score score-${n.scoreColor}">${n.score}</span>
          </div>
          <div class="node-icon text-${n.scoreColor}"><i class="ph ph-fill ${n.icon}"></i></div>
          <h3>${n.title}</h3>
          <p>${n.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>`,

  hazard: c => `<section id="scene-${c.id}" class="scene scene--hazard" data-type="static">
    <div class="alarm-pulse"></div>
    <div class="hazard-marquee top">
      <div class="marquee-track" id="mq-top-${c.id}">
        <span class="marquee-text">${c.content.marqueeTop.repeat(4)}</span>
      </div>
      <div class="marquee-overlay">${c.content.marqueeOverlay}</div>
    </div>
    <div class="hazard-center">
      <i class="ph ph-fill ${c.content.center.icon} hazard-skull" style="opacity:0;transform:scale(0.5)"></i>
      <h1 class="hazard-title" style="opacity:0">${c.content.center.title}</h1>
      <p class="hazard-subtitle" style="opacity:0">${c.content.center.subtitle}</p>
      <div class="hazard-box" style="opacity:0;transform:translateY(10px)">
        <span class="box-label">${c.content.center.box.label}</span> ${c.content.center.box.text}
      </div>
    </div>
    <div class="stamp-seal" style="opacity:0;transform:rotate(-45deg) scale(0.3)"><span>${c.content.stamp}</span></div>
    <div class="hazard-marquee bottom">
      <div class="marquee-track reverse" id="mq-bot-${c.id}">
        <span class="marquee-text">${c.content.marqueeBottom.repeat(4)}</span>
      </div>
    </div>
  </section>`,

  solution: c => `<section id="scene-${c.id}" class="scene scene--solution" data-type="static">
    ${c.content.effects?.radar ? '<div class="radar-bg"></div><div class="radar-grid"></div>' : ''}
    <div class="solution-content" style="opacity:0">
      <p class="tagline">${c.content.tagline}</p>
      <h1 class="solution-title ${c.content.titleClass}">${c.content.title}</h1>
      <p class="solution-sub">${c.content.subtitle}</p>
      <div class="source-list">
        ${c.content.sources.map(s => `<div class="source-item" style="opacity:0;transform:translateY(15px)">
          <div class="source-number">${s.number}</div>
          <i class="ph ph-fill ${s.icon} source-icon"></i>
          <span class="source-name">${s.name}</span>
        </div>`).join('')}
      </div>
    </div>
  </section>`,

  methodology: c => `<section id="scene-${c.id}" class="scene scene--methodology" data-type="methodology">
    <div class="scene-glow scene-glow-cyan"></div>
    <div class="methodology-container">
      <p class="method-pre">${c.content.preTitle || 'NOSSA ABORDAGEM'}</p>
      <h2 class="method-title">${c.content.title}</h2>
      <div class="method-plates-container" id="plates-${c.id}">
        ${c.content.steps.map((s, i) => `<div class="method-plate glass-card" data-plate="${i}" style="transform:translateZ(${-i * 80}px) scale(${1 - i * 0.05});opacity:${i === 0 ? 1 : 0.3}">
          <div class="plate-icon"><i class="ph ph-fill ${s.icon}"></i></div>
          <div class="plate-body">
            <div class="plate-step">0${i + 1}</div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        </div>`).join('')}
      </div>
      <div class="method-dots" id="dots-${c.id}">
        ${c.content.steps.map((_, i) => `<div class="method-dot ${i === 0 ? 'active' : ''}" data-dot="${i}"></div>`).join('')}
      </div>
    </div>
  </section>`,

  doctorGrid: c => `<section id="scene-${c.id}" class="scene scene--doctor-grid" data-type="static">
    <div class="doc-grid-wrapper">
      <div class="doc-grid-header" style="opacity:0;transform:translateY(-16px)">
        <h2>OS <span class="text-cyan">${c.content.header.highlight}</span></h2>
        <span class="doc-grid-subtitle">${c.content.header.subtitle}</span>
      </div>
      <div class="doc-grid">
        ${c.content.doctors.map((d, i) => `
        <div class="doc-card score-${d.tier}" style="opacity:0;transform:translateY(18px)" data-idx="${i}">
          <div class="doc-card-top">
            <span class="doc-name">${d.name}</span>
            <span class="doc-score-badge score-${d.scoreColor}">${d.score}/10</span>
          </div>
          <span class="doc-city-tag">${d.city}</span>
          <span class="doc-specialty">${d.specialty}</span>
          <div class="doc-metrics">
            <span class="doc-metric followers">📷 ${d.ig}</span>
            <span class="doc-metric ig-${d.igStatus}">IG ${d.igStatus === 'ok' ? '✅' : d.igStatus === 'warn' ? '⚠️' : '❌'}</span>
            <span class="doc-metric gmb-${d.gmbStatus}">GMB ${d.gmbStatus === 'ok' ? '✅' : d.gmbStatus === 'warn' ? '⚠️' : '❌'}</span>
            <span class="doc-metric ads-no">ADS ❌</span>
            <span class="doc-metric freq">${d.freq}</span>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>`,

  doctorDetail: c => {
    const d = c.content;
    const icon = s => s === 'ok' ? '✅' : s === 'warn' ? '⚠️' : '❌';
    return `<section id="scene-${c.id}" class="scene scene--doctor-detail" data-type="static">
      <div class="dd-wrapper">
        <div class="dd-header" style="opacity:0;transform:translateY(-14px)">
          <div class="dd-name-block">
            <span class="dd-score-badge tier-${d.tier}">${d.score}/10</span>
            <div>
              <h2 class="dd-name">${d.name}</h2>
              <span class="dd-meta">${d.specialty} · ${d.city}</span>
            </div>
          </div>
          <span class="dd-handle ${d.handle ? '' : 'dd-no-handle'}">${d.handle || 'Sem perfil profissional'}</span>
        </div>
        <div class="dd-channels" style="opacity:0;transform:translateY(12px)">
          ${d.channels.map(ch => `<div class="dd-channel">
            <span class="dd-ch-label">${ch.label}</span>
            <span class="dd-ch-status ${ch.status}">${icon(ch.status)} ${ch.statusText}</span>
            <span class="dd-ch-detail">${ch.detail}</span>
          </div>`).join('')}
        </div>
        <div class="dd-profile" style="opacity:0;transform:translateY(10px)">
          <p class="dd-profile-title">Perfil Estratégico</p>
          <ul class="dd-bullets">
            ${d.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
        ${d.alert ? `<div class="dd-alert" style="opacity:0;transform:translateY(8px)">⚠️ ${d.alert}</div>` : ''}
      </div>
    </section>`;
  },

  swot: c => {
    const d = c.content;
    const quadrants = [
      { key: 'strengths',    label: 'Forças',         icon: '💪', cls: 'swot-s' },
      { key: 'weaknesses',   label: 'Fraquezas',      icon: '⚠️', cls: 'swot-w' },
      { key: 'opportunities',label: 'Oportunidades',  icon: '🚀', cls: 'swot-o' },
      { key: 'threats',      label: 'Ameaças',        icon: '🔴', cls: 'swot-t' },
    ];
    return `<section id="scene-${c.id}" class="scene scene--swot" data-type="static">
      <div class="swot-wrapper">
        <div class="swot-header" style="opacity:0;transform:translateY(-12px)">
          <span class="swot-eyebrow">ANÁLISE</span>
          <h2 class="swot-title">${d.title}</h2>
          <p class="swot-subtitle">${d.subtitle}</p>
        </div>
        <div class="swot-grid" style="opacity:0;transform:translateY(14px)">
          ${quadrants.map(q => `<div class="swot-quadrant ${q.cls}">
            <div class="swot-q-header">
              <span class="swot-q-icon">${q.icon}</span>
              <span class="swot-q-label">${q.label}</span>
            </div>
            <ul class="swot-list">
              ${(d[q.key] || []).map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>`).join('')}
        </div>
      </div>
    </section>`;
  },

  roadmap: c => {
    const d = c.content;
    return `<section id="scene-${c.id}" class="scene scene--roadmap" data-type="static">
      <div class="rm-wrapper">
        <div class="rm-header" style="opacity:0;transform:translateY(-12px)">
          <span class="rm-eyebrow">${d.eyebrow}</span>
          <h2 class="rm-title">${d.title}</h2>
        </div>
        <div class="rm-periods" style="opacity:0;transform:translateY(14px)">
          ${d.periods.map(p => `<div class="rm-row${p.highlight ? ' rm-row--highlight' : ''}">
            <div class="rm-period-tag">${p.period}</div>
            <div class="rm-row-body">
              <span class="rm-row-label">${p.label}</span>
              <span class="rm-row-detail">${p.detail}</span>
            </div>
          </div>`).join('')}
        </div>
        <div class="rm-metrics" style="opacity:0;transform:translateY(10px)">
          <span class="rm-metrics-title">MÉTRICAS DE SUCESSO</span>
          <div class="rm-metrics-grid">
            ${d.metrics.map(m => `<div class="rm-metric-group">
              <div class="rm-metric-header">
                <i class="ph ph-fill ${m.icon}"></i>
                <span>${m.group}</span>
              </div>
              <ul class="rm-metric-list">
                ${m.items.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  },

  valueStack: c => {
    const d = c.content;
    if (!d.items || !d.items.length) return `<section id="scene-${c.id}" class="scene" data-type="static"></section>`;
    return `<section id="scene-${c.id}" class="scene scene--value-stack" data-type="static">
      <div class="vs-wrapper">
        <div class="vs-header" style="opacity:0;transform:translateY(-12px)">
          <span class="vs-eyebrow">${d.eyebrow}</span>
          <h2 class="vs-title">${d.title}</h2>
        </div>
        <div class="vs-list" style="opacity:0;transform:translateY(14px)">
          ${d.items.map(item => `<div class="vs-row">
            <div class="vs-row-icon"><i class="ph ph-fill ${item.icon}"></i></div>
            <div class="vs-row-body">
              <span class="vs-row-title">${item.title}</span>
              <span class="vs-row-desc">${item.description}</span>
            </div>
            ${item.marketPrice ? `<div class="vs-row-right">
              <span class="vs-market-price">${item.marketPrice}</span>
              <span class="vs-badge">incluso</span>
            </div>` : ''}
          </div>`).join('')}
          ${d.totalLabel ? `<div class="vs-total-row">
            <span class="vs-total-label">${d.totalLabel}</span>
            <span class="vs-total-value">${d.totalValue}</span>
          </div>` : ''}
        </div>
        ${d.traffic ? `<div class="vs-traffic" style="opacity:0;transform:translateY(10px)">
          <div class="vs-traffic-header">
            <i class="ph ph-fill ph-chart-line-up"></i>
            <span class="vs-traffic-label">${d.traffic.label}</span>
            <span class="vs-traffic-badge">Optativo</span>
          </div>
          <div class="vs-traffic-rows">
            ${d.traffic.rows.map(r => `<div class="vs-traffic-row">
              <span class="vs-traffic-period">${r.period}</span>
              <span class="vs-traffic-value">${r.value}</span>
            </div>`).join('')}
          </div>
          <span class="vs-traffic-note">${d.traffic.note}</span>
        </div>` : ''}
      </div>
    </section>`;
  },

  pricingTable: c => {
    const d = c.content;
    return `<section id="scene-${c.id}" class="scene scene--pricing" data-type="static">
      <div class="pt-wrapper">
        <div class="pt-header" style="opacity:0;transform:translateY(-12px)">
          <span class="pt-eyebrow">${d.eyebrow}</span>
          <h2 class="pt-title">${d.title}</h2>
          <p class="pt-subtitle">${d.subtitle}</p>
        </div>
        <div class="pt-body" style="opacity:0;transform:translateY(14px)">
          <div class="pt-rows">
            ${d.rows.map(r => `<div class="pt-row ${r.highlight ? 'pt-row--highlight' : ''}">
              <div class="pt-row-left">
                <span class="pt-row-label">${r.label}</span>
                ${r.note ? `<span class="pt-row-note">${r.note}</span>` : ''}
              </div>
              <span class="pt-row-value ${r.highlight ? 'text-cyan' : ''}">${r.value}</span>
            </div>`).join('')}
          </div>
          ${d.total ? `<div class="pt-total">
            <span class="pt-total-label">${d.total.label}</span>
            <span class="pt-total-value">${d.total.value}</span>
          </div>` : ''}
          ${d.footnote ? `<p class="pt-footnote">${d.footnote}</p>` : ''}
        </div>
      </div>
    </section>`;
  },

  outro: c => `<section id="scene-${c.id}" class="scene scene--outro" data-type="static">
    <div class="scene-glow scene-glow-cyan"></div>
    <div>
      <h1 class="mega-title" style="font-size:${c.content.fontSize};line-height:0.85" id="outro-title">
        ${c.content.lines.map(l => l.inline
          ? `<span class="${l.style !== 'normal' ? 'text-' + l.style : ''}">${l.text}</span>`
          : `${l.style !== 'normal' ? `<span class="text-${l.style}">${l.text}</span>` : l.text}<br>`
        ).join('')}
      </h1>
      ${c.content.cta ? `<p class="outro-cta" style="opacity:0">${c.content.cta}</p>` : ''}
    </div>
  </section>`
};

/* =====================================================
   SCENE ANIMATIONS
   ===================================================== */
const Animations = {

  hero: {
    enter: (el) => {
      const title = el.querySelector('#hero-title');
      const divider = el.querySelector('#hero-divider');
      const sub = el.querySelector('.hero-sub');
      const h2 = el.querySelector('h2');

      // Neon flicker sequence using classList directly (GSAP className prop unreliable)
      const setNeon = (on) => { title.classList.toggle('neon-on', on); title.classList.toggle('neon-off', !on); };

      const tl = gsap.timeline();
      // Start visible dimly
      tl.set(title, { opacity: 0.15 })
        .call(() => setNeon(true))
        .to(title, { duration: 0.18 })
        .call(() => setNeon(false))
        .to(title, { duration: 0.12 })
        .call(() => setNeon(true), null, '+=0.15')
        .to(title, { duration: 0.08 })
        .call(() => setNeon(false))
        .to(title, { duration: 0.06 })
        .call(() => setNeon(true))
        .to(title, { duration: 0.05 })
        .call(() => setNeon(false))
        .to(title, { duration: 0.04 })
        .call(() => setNeon(true))
        .to(title, { duration: 0.07 })
        .call(() => setNeon(false))
        .to(title, { duration: 0.05 })
        // Final: neon-on, full opacity
        .call(() => setNeon(true))
        .to(title, { opacity: 1, duration: 0.4, ease: 'power2.out' });

      if (divider) tl.to(divider, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, '-=0.2');
      if (h2) tl.from(h2, { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4');
      if (sub) tl.to(sub, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2');

      return tl;
    }
  },

  whoWeAre: {
    enter: (el) => {
      const titleGiant = el.querySelector('.who-title-giant');
      const sub = el.querySelector('.who-subtitle');
      const blocks = el.querySelectorAll('.manifesto-block-reveal');
      const texts = el.querySelectorAll('.manifesto-text');

      const tl = gsap.timeline();
      tl.to(titleGiant, { opacity: 1, skewX: 0, duration: 0.8, ease: 'power3.out' });
      tl.to(sub, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.4');

      blocks.forEach((b, i) => {
        tl.set(b, { x: '-101%' }, i === 0 ? '+=0.2' : '-=0.3');
        tl.to(b, { x: '101%', duration: 0.5, ease: 'power2.inOut' });
      });

      return tl;
    }
  },

  cards: {
    enter: (el) => {
      const header = el.querySelector('.problem-header');
      const cards = el.querySelectorAll('.card-problem');
      const footer = el.querySelector('.problem-footer');

      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
      tl.to(cards, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.5)' }, '-=0.2');
      if (footer) tl.to(footer, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.1');

      // Tilt 3D on hover
      const cleanups = [];
      cards.forEach(card => {
        const h = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(card, { rotationY: x * 12, rotationX: -y * 12, duration: 0.4, ease: 'power2.out', transformPerspective: 800 });
        };
        const reset = () => gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        card.addEventListener('mousemove', h);
        card.addEventListener('mouseleave', reset);
        cleanups.push(() => { card.removeEventListener('mousemove', h); card.removeEventListener('mouseleave', reset); });
      });

      return { tl, cleanup: () => cleanups.forEach(fn => fn()) };
    }
  },

  statGrid: {
    enter: (el) => {
      const header = el.querySelector('.stat-grid-header');
      const cards = el.querySelectorAll('.stat-card');

      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
      tl.to(cards, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'back.out(1.5)' }, '-=0.2');

      return tl;
    }
  },

  pipeline: {
    enter: (el, sceneConfig) => {
      const nodes = el.querySelectorAll('.pipeline-node');
      const track = el.querySelector('.pipeline-track');

      State.pipelineProgress = 0;

      gsap.to(nodes, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' });

      const obs = createPipelineTrap(el, track);
      return { cleanup: () => { if (obs) obs.kill(); } };
    }
  },

  hazard: {
    enter: (el, sceneConfig) => {
      const skull = el.querySelector('.hazard-skull');
      const title = el.querySelector('.hazard-title');
      const subtitle = el.querySelector('.hazard-subtitle');
      const box = el.querySelector('.hazard-box');
      const stamp = el.querySelector('.stamp-seal');
      const mqTop = el.querySelector('.marquee-track:not(.reverse)');
      const mqBot = el.querySelector('.marquee-track.reverse');

      const tl = gsap.timeline();
      tl.to(skull, { opacity: 1, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      tl.to(title, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.2');
      tl.to(subtitle, { opacity: 1, duration: 0.3, ease: 'power2.out' }, '-=0.1');
      tl.to(box, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.1');
      tl.to(stamp, { opacity: 1, scale: 1, rotation: -15, duration: 0.6, ease: 'elastic.out(1, 0.3)' }, '-=0.2');

      const mq1 = gsap.to(mqTop, { xPercent: -50, duration: 20, ease: 'none', repeat: -1 });
      const mq2 = gsap.to(mqBot, { xPercent: 50, duration: 25, ease: 'none', repeat: -1 });

      return { cleanup: () => { mq1.kill(); mq2.kill(); gsap.killTweensOf(skull); } };
    }
  },

  solution: {
    enter: (el) => {
      const content = el.querySelector('.solution-content');
      const sources = el.querySelectorAll('.source-item');
      const radar = el.querySelector('.radar-bg');

      const tl = gsap.timeline();
      tl.to(content, { opacity: 1, duration: 0.6, ease: 'power2.out' });
      tl.to(sources, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)' }, '-=0.2');

      let radarAnim;
      if (radar) {
        radarAnim = gsap.to(radar, { rotation: 360, duration: 4, ease: 'none', repeat: -1 });
      }

      return { cleanup: () => { if (radarAnim) radarAnim.kill(); } };
    }
  },

  methodology: {
    enter: (el, sceneConfig) => {
      const plates = Array.from(el.querySelectorAll('.method-plate'));
      State.methodPlates = plates;
      State.methodStep = 0;

      plates.forEach((p, i) => {
        gsap.set(p, { z: -i * 80, scale: 1 - i * 0.05, opacity: i === 0 ? 1 : 0.3 });
      });

      updateMethodDots(el, 0);

      const obs = createMethodologyTrap(el, plates, el.querySelector(`[id^="dots-"]`));
      return { cleanup: () => { if (obs) obs.kill(); } };
    }
  },

  doctorGrid: {
    enter: (el) => {
      const header = el.querySelector('.doc-grid-header');
      const cards = el.querySelectorAll('.doc-card');
      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      tl.to(cards, { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out' }, '-=0.2');
      return tl;
    }
  },

  doctorDetail: {
    enter: (el) => {
      const header = el.querySelector('.dd-header');
      const channels = el.querySelector('.dd-channels');
      const profile = el.querySelector('.dd-profile');
      const alert = el.querySelector('.dd-alert');
      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      tl.to(channels, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.2');
      tl.to(profile, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.15');
      if (alert) tl.to(alert, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.1');
      return tl;
    }
  },

  pricingTable: {
    enter: (el) => {
      const header = el.querySelector('.pt-header');
      const body   = el.querySelector('.pt-body');
      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
      tl.to(body,   { opacity: 1, y: 0, duration: 0.5,  ease: 'power2.out' }, '-=0.15');
      return tl;
    }
  },

  swot: {
    enter: (el) => {
      const header = el.querySelector('.swot-header');
      const grid   = el.querySelector('.swot-grid');
      const tl = gsap.timeline();
      tl.to(header, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
      tl.to(grid,   { opacity: 1, y: 0, duration: 0.5,  ease: 'power2.out' }, '-=0.15');
      return tl;
    }
  },

  roadmap: {
    enter: (el) => {
      const header  = el.querySelector('.rm-header');
      const periods = el.querySelector('.rm-periods');
      const metrics = el.querySelector('.rm-metrics');
      const tl = gsap.timeline();
      tl.to(header,  { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
      tl.to(periods, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.1');
      tl.to(metrics, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.1');
      return tl;
    }
  },

  valueStack: {
    enter: (el) => {
      const header  = el.querySelector('.vs-header');
      const list    = el.querySelector('.vs-list');
      const traffic = el.querySelector('.vs-traffic');
      const tl = gsap.timeline();
      tl.to(header,  { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
      tl.to(list,    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.1');
      if (traffic) tl.to(traffic, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.05');
      return tl;
    }
  },

  outro: {
    enter: (el) => {
      const title = el.querySelector('.mega-title');
      const cta = el.querySelector('.outro-cta');
      const tl = gsap.timeline();
      tl.from(title, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' });
      if (cta) tl.to(cta, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.2');
      return tl;
    }
  }
};

/* =====================================================
   PIPELINE TRAP
   ===================================================== */
const createPipelineTrap = (sceneEl, trackEl) => {
  State.pipelineProgress = 0;

  return Observer.create({
    target: sceneEl,
    type: 'wheel,touch',
    tolerance: 10,
    onChange: (self) => {
      if (State.isAnimating) return;
      const delta = self.deltaY || 0;
      const totalWidth = trackEl.scrollWidth - window.innerWidth + 120;
      const newProg = State.pipelineProgress + (delta / (totalWidth * 1.5));

      if (newProg < -0.05) {
        State.pipelineProgress = 0;
        navigate('prev');
        return;
      }
      if (newProg > 1.05) {
        State.pipelineProgress = 1;
        navigate('next');
        return;
      }

      State.pipelineProgress = Math.max(0, Math.min(1, newProg));
      gsap.to(trackEl, { x: -State.pipelineProgress * totalWidth, duration: 0.4, ease: 'power2.out' });
    }
  });
};

/* =====================================================
   METHODOLOGY TRAP
   ===================================================== */
const createMethodologyTrap = (sceneEl, plates, dotsEl) => {
  return Observer.create({
    target: sceneEl,
    type: 'wheel,touch',
    onChange: (self) => {
      if (State.isAnimating) return;
      const delta = self.deltaY || 0;
      const nextIdx = State.methodStep + (delta > 0 ? 1 : -1);

      if (nextIdx < 0) { navigate('prev'); return; }
      if (nextIdx >= plates.length) { navigate('next'); return; }

      State.methodStep = nextIdx;
      plates.forEach((p, i) => {
        gsap.to(p, {
          z: -(i - State.methodStep) * 80,
          opacity: i === State.methodStep ? 1 : 0.3,
          scale: i === State.methodStep ? 1 : 1 - Math.abs(i - State.methodStep) * 0.05,
          duration: 0.5, ease: 'power3.inOut'
        });
      });
      updateMethodDots(sceneEl, State.methodStep);
    }
  });
};

const updateMethodDots = (sceneEl, activeIdx) => {
  sceneEl.querySelectorAll('.method-dot').forEach((d, i) => {
    d.classList.toggle('active', i === activeIdx);
  });
};

/* =====================================================
   Z-AXIS TRANSITION
   ===================================================== */
const scenes = [];

const transitionToScene = (from, to, direction = 'next') => {
  if (State.isAnimating || to < 0 || to >= State.totalScenes) return;
  State.isAnimating = true;

  // Cleanup current
  const cleanupFn = State.cleanups.get(from);
  if (cleanupFn) { cleanupFn(); State.cleanups.delete(from); }

  const fromEl = scenes[from];
  const toEl = scenes[to];

  // Reset pipeline progress when leaving pipeline scene
  if (fromEl?.dataset?.type === 'pipeline') State.pipelineProgress = 0;
  if (fromEl?.dataset?.type === 'methodology') State.methodStep = 0;

  const tl = gsap.timeline({
    onComplete: () => {
      fromEl.classList.remove('active');
      State.isAnimating = false;
      State.currIndex = to;
      updateCounter(to);
      updateProgress(to);

      // Run enter animation
      const sceneConfig = config.scenes[to];
      const animFn = Animations[sceneConfig.type];
      if (animFn?.enter) {
        const result = animFn.enter(toEl, sceneConfig);
        if (result?.cleanup) State.cleanups.set(to, result.cleanup);
      }
    }
  });

  tl.to(fromEl, {
    scale: direction === 'next' ? 0.3 : 3,
    opacity: 0,
    z: direction === 'next' ? -600 : 600,
    duration: 0.55,
    ease: 'power3.inOut'
  }, 0);

  toEl.classList.add('active');
  tl.fromTo(toEl, {
    scale: direction === 'next' ? 3 : 0.3,
    opacity: 0,
    z: direction === 'next' ? 600 : -600
  }, {
    scale: 1,
    opacity: 1,
    z: 0,
    duration: 0.55,
    ease: 'power3.inOut'
  }, 0);
};

/* =====================================================
   NAVIGATION
   ===================================================== */
const navigate = (dir) => {
  if (State.isAnimating) return;
  const next = dir === 'next' ? State.currIndex + 1 : State.currIndex - 1;
  transitionToScene(State.currIndex, next, dir);
};

/* =====================================================
   UI HELPERS
   ===================================================== */
const updateCounter = (idx) => {
  document.querySelectorAll('.slide-dot').forEach((d, i) => {
    d.classList.toggle('active', i === idx);
  });
};

const updateProgress = (idx) => {
  const pct = ((idx) / (State.totalScenes - 1)) * 100;
  document.getElementById('progress-fill').style.width = `${pct}%`;
};

const renderSlideCounter = (count) => {
  const container = document.getElementById('slide-counter');
  container.innerHTML = Array.from({ length: count }, (_, i) =>
    `<div class="slide-dot${i === 0 ? ' active' : ''}" data-idx="${i}">${String(i + 1).padStart(2, '0')}</div>`
  ).join('');

  container.querySelectorAll('.slide-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      if (i !== State.currIndex) transitionToScene(State.currIndex, i, i > State.currIndex ? 'next' : 'prev');
    });
  });
};

/* =====================================================
   CUSTOM CURSOR
   ===================================================== */
const initCustomCursor = () => {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  const xTo = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power2.out' });
  const yTo = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power2.out' });
  const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' });
  const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' });

  window.addEventListener('mousemove', (e) => {
    xTo(e.clientX); yTo(e.clientY);
    xDot(e.clientX); yDot(e.clientY);
  });

  document.querySelectorAll('button, .slide-dot, .nav-btn').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(ring, { width: 60, height: 60, duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to(ring, { width: 40, height: 40, duration: 0.3 }));
  });
};

/* =====================================================
   INIT
   ===================================================== */
const init = () => {
  injectTheme();

  const app = document.getElementById('app');
  app.innerHTML = config.scenes.map(c => {
    const fn = Templates[c.type];
    return fn ? fn(c) : `<section id="scene-${c.id}" class="scene"><p>Cena: ${c.type}</p></section>`;
  }).join('');

  // Collect scene elements
  config.scenes.forEach(c => {
    scenes.push(document.getElementById(`scene-${c.id}`));
  });

  State.totalScenes = scenes.length;

  initCustomCursor();
  renderSlideCounter(scenes.length);
  updateProgress(0);

  // Activate first scene
  scenes[0].classList.add('active');
  gsap.set(scenes[0], { scale: 1, opacity: 1, z: 0 });

  // Run first scene animation
  const firstConfig = config.scenes[0];
  const firstAnim = Animations[firstConfig.type];
  if (firstAnim?.enter) {
    const result = firstAnim.enter(scenes[0], firstConfig);
    if (result?.cleanup) State.cleanups.set(0, result.cleanup);
  }

  // Global observer (wheel/touch only) — skip for pipeline/methodology (they have their own)
  Observer.create({
    type: 'wheel,touch',
    tolerance: 50,
    preventDefault: true,
    onDown: () => {
      const type = scenes[State.currIndex]?.dataset?.type;
      if (type === 'pipeline' || type === 'methodology') return;
      navigate('next');
    },
    onUp: () => {
      const type = scenes[State.currIndex]?.dataset?.type;
      if (type === 'pipeline' || type === 'methodology') return;
      navigate('prev');
    }
  });

  // Keyboard
  window.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); navigate('next'); }
    if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); navigate('prev'); }
  });

  // Nav buttons
  document.getElementById('nav-prev')?.addEventListener('click', () => navigate('prev'));
  document.getElementById('nav-next')?.addEventListener('click', () => navigate('next'));

  // Fullscreen
  document.getElementById('fullscreen-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  });
};

init();
