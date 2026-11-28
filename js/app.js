/* ==========================================================================
   Main Application Router, State Persistence, Search, Theme & Particle Engine
   ========================================================================== */

(function () {
  const C = window.UMLContent;
  const S = window.UMLSvg;
  const L = window.UMLLabs;
  const A = window.UMLAnalysis;
  const P = window.UMLPlayground;

  const STORAGE_DONE = 'uml_visualizer_completed_v1';
  const STORAGE_THEME = 'uml_visualizer_theme_v1';

  let currentRoute = 'home';
  const activeSubTab = {};
  let completedSet = new Set();

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]');
    if (Array.isArray(saved)) completedSet = new Set(saved);
  } catch (_) {}

  function saveDone() {
    try { localStorage.setItem(STORAGE_DONE, JSON.stringify([...completedSet])); } catch (_) {}
  }

  /* Ambient Rising Ocean & Driftwood Particles */
  function spawnParticles() {
    const field = document.getElementById('particleField');
    if (!field) return;
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.style.left = `${(i * 4.9 + (i % 4) * 3) % 100}%`;
      p.style.animationDuration = `${14 + (i % 6) * 3}s`;
      p.style.animationDelay = `${-(i * 1.9)}s`;
      field.appendChild(p);
    }
  }

  function applyTheme(theme) {
    const icon = document.getElementById('themeIcon');
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (icon) icon.textContent = '🌙';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (icon) icon.textContent = '☀';
    }
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (_) {}
  }

  function syncProgressUI() {
    const count = C.MODULE_ORDER.filter((id) => completedSet.has(id)).length;
    const pct = Math.round((count / C.MODULE_ORDER.length) * 100);
    const pctEl = document.getElementById('sidebarProgressPct');
    const barEl = document.getElementById('sidebarProgressBar');
    const txtEl = document.getElementById('sidebarProgressText');
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (txtEl) txtEl.textContent = `${count} of ${C.MODULE_ORDER.length} modules completed`;

    C.MODULE_ORDER.forEach((id, idx) => {
      const badge = document.getElementById(`badge-${id}`);
      if (badge) {
        const done = completedSet.has(id);
        badge.textContent = done ? '✓' : String(idx + 1).padStart(2, '0');
        badge.classList.toggle('done', done);
      }
    });
  }

  function renderHomeView() {
    const count = C.MODULE_ORDER.filter((id) => completedSet.has(id)).length;
    const pct = Math.round((count / C.MODULE_ORDER.length) * 100);
    return `
      <div class="view-panel">
        <div class="diagram-hero" data-symbol="UML">
          <div class="hero-top-flex">
            <div class="hero-main-col">
              <div class="course-badge">SWE1 · SOFTWARE MODELING &amp; UML · DEPT. OF ICT · MBSTU</div>
              <h1 class="diagram-hero-title">Software Modeling – UML Visualizer</h1>
              <p class="diagram-hero-desc">
                Master all 6 core UML diagrams across the 48-slide curriculum: explore structured tutorials, run live interactive simulators, verify models against class specs, and practice in the offline UML Playground.
              </p>
              <div class="hero-ctas">
                <button class="btn-primary" data-nav="usecase" type="button">Start Learning →</button>
                <button class="btn-gold" data-nav="playground" type="button">Open UML Playground ⌘</button>
                <button class="btn-secondary" data-nav="glossary" type="button">Browse 28 Glossary Terms</button>
              </div>
            </div>

            <div class="author-card">
              <span class="ac-kicker">Prepared By</span>
              <strong class="ac-name">Azharul Islam</strong>
              <span class="ac-meta">ID: IT24031</span>
              <span class="ac-dept">Dept. of ICT</span>
              <span class="ac-dept">MBSTU</span>
            </div>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-val">6</div>
            <div class="kpi-label">UML Diagram Modules (48 Slides)</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val">18+</div>
            <div class="kpi-label">Guided Topics, Labs &amp; Analyzers</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-val">${pct}%</div>
            <div class="kpi-label">${count} / 6 Modules Completed</div>
          </div>
        </div>

        <div class="section-head">
          <div class="section-eyebrow">THE CURRICULUM</div>
          <h2 class="section-title">Choose a UML Diagram Module</h2>
          <p class="section-sub">Follow the 6 modeling perspectives in order or jump directly into any interactive lab.</p>
        </div>

        <div class="curriculum-grid">
          ${C.MODULE_ORDER.map((id) => {
            const m = C.MODULES[id];
            const done = completedSet.has(id);
            return `
              <button class="module-tile" data-nav="${id}" type="button">
                <div class="tile-top">
                  <span class="tile-ico">${S.esc(m.watermark)}</span>
                  <span class="tile-num">MODULE ${m.num} ${done ? '· ✓' : ''}</span>
                </div>
                <div class="tile-title">${S.esc(m.title)}</div>
                <div class="tile-desc">${S.esc(m.desc)}</div>
                <div class="tile-foot">
                  <span>${S.esc(m.pills[2].text)}</span>
                  <span class="tile-arrow">Open ↗</span>
                </div>
              </button>`;
          }).join('')}
        </div>

        <div class="card">
          <div class="card-title">💡 SLIDE 01 LESSON · AVOID THE "THING" ANTI-PATTERN</div>
          <p style="font-size:0.9rem;color:var(--text-soft);margin-bottom:0.85rem;">
            Before diving into individual diagrams, remember why UML exists: vague models like <code>Thing *──has something to do with──* Thing</code> communicate zero design constraints.
          </p>
          ${S.thingAntiPattern()}
        </div>
      </div>
    `;
  }

  function renderGlossaryView() {
    return `
      <div class="view-panel">
        <div class="diagram-hero" data-symbol="Aa">
          <div class="hero-eyebrow">QUICK REFERENCE · 28 CORE CONCEPTS</div>
          <h1 class="diagram-hero-title">UML Modeling Glossary</h1>
          <p class="diagram-hero-desc">Searchable definitions of every key UML element, stereotype, multiplicity rule, and concurrency construct covered across the 48-slide deck.</p>
        </div>

        <div class="card">
          <div class="field-group" style="margin-bottom:0;">
            <label class="field-label" for="glossaryFilter">Filter Glossary Terms</label>
            <input class="input-control" id="glossaryFilter" placeholder="Type a term (e.g., composition, «include», swimlane, guard)..." />
          </div>
          <div class="glossary-grid" id="glossaryGrid"></div>
        </div>
      </div>
    `;
  }

  function bindGlossaryView(root) {
    const inp = root.querySelector('#glossaryFilter');
    const grid = root.querySelector('#glossaryGrid');
    function draw(q) {
      const needle = (q || '').trim().toLowerCase();
      const filtered = C.GLOSSARY.filter((g) =>
        g.term.toLowerCase().includes(needle) ||
        g.def.toLowerCase().includes(needle) ||
        g.mod.toLowerCase().includes(needle)
      );
      grid.innerHTML = filtered.length
        ? filtered.map((g) => `
          <div class="glossary-card">
            <div class="glossary-head">
              <span class="glossary-term">${S.esc(g.term)}</span>
              <span class="glossary-tag">${S.esc(g.mod)}</span>
            </div>
            <p class="glossary-def">${S.esc(g.def)}</p>
          </div>`).join('')
        : '<p style="color:var(--muted);">No matching glossary terms found.</p>';
    }
    inp.addEventListener('input', () => draw(inp.value));
    draw('');
  }

  function renderAboutView() {
    return `
      <div class="view-panel">
        <div class="diagram-hero" data-symbol="48p">
          <div class="hero-eyebrow">COURSE REFERENCE &amp; SYLLABUS MAP</div>
          <h1 class="diagram-hero-title">About &amp; 48-Slide Syllabus</h1>
          <p class="diagram-hero-desc">Project authorship, 48-slide UML coverage breakdown, and interactive learning modules.</p>
        </div>

        <div class="card">
          <div class="card-title">👤 AUTHOR &amp; REFERENCE INFORMATION</div>
          <div class="formula">Created by : Azharul Islam
Student ID : IT24031
Department : Dept. of ICT
University : Mawlana Bhashani Science and Technology University (MBSTU)
Reference  : Software Modeling – UML (Lethbridge &amp; Laganière, OOSE: UML &amp; Java, 2005)</div>
        </div>

        <div class="card">
          <div class="card-title">🗺 COMPLETE 48-SLIDE DECK COVERAGE</div>
          <table class="uc-table">
            <thead>
              <tr><th>Module</th><th>PDF Slides</th><th>Key Concepts &amp; Examples Covered</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>01 Use Case</strong></td><td>1–6, 29–38</td><td>Mail Order System (Fig 4.6), PayVAT UC1 (Fig 4.8), ManageBasket UC10, DisplayBasket UC11, FindProduct UC12, ShowCompanyDetails UC13, Open File Specialization, «extend» &amp; «include»</td></tr>
              <tr><td><strong>02 Package</strong></td><td>7–8</td><td>«subsystem» AddressBookView, AddressBookControl, AddressBookModel, Dependency direction &amp; change propagation</td></tr>
              <tr><td><strong>03 Class</strong></td><td>1, 9–20</td><td>Thing anti-pattern, Rectangle visibility, Associations/Multiplicities, Roles, Reflexive Course, Day→Note, Aggregation (Order/Address Java) vs Composition (Building/Room Java), Generalization (Animal), Interfaces (Cashier)</td></tr>
              <tr><td><strong>04 Sequence</strong></td><td>21–27</td><td>CourseSection collaboration, Activation boxes, Slide 24 consistency check, [opt hasPrerequisite], [alt] branches, [loop 0..numPurchases] Bill/Purchase/Item</td></tr>
              <tr><td><strong>05 State</strong></td><td>39–44</td><td>Tic-Tac-Toe automaton, Start/End states, [trigger][guard]/[action], entry/exit/doActivity (MusicPlaying), Traffic Light (a) &amp; (b)</td></tr>
              <tr><td><strong>06 Activity</strong></td><td>45–48</td><td>Course registration concurrency, Fork / Join / Rendezvous synchronization, Swimlanes (Student | CourseSection)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderModuleView(id) {
    const m = C.MODULES[id];
    const sub = activeSubTab[id] || 'tutorial';
    const idx = C.MODULE_ORDER.indexOf(id);
    const prevId = idx > 0 ? C.MODULE_ORDER[idx - 1] : null;
    const nextId = idx < C.MODULE_ORDER.length - 1 ? C.MODULE_ORDER[idx + 1] : null;
    const isDone = completedSet.has(id);

    let subBody = '';
    if (sub === 'tutorial') {
      subBody = `
        <div class="goals-card">
          <div class="goals-title">Learning Goals</div>
          <ul>${m.goals.map((g) => `<li>${S.esc(g)}</li>`).join('')}</ul>
        </div>
        <div class="tutorial-layout">
          <div class="acc-list">
            ${m.accordions.map((acc, ai) => `
              <div class="acc-item ${ai === 0 ? 'open' : ''}" id="acc-${acc.id}">
                <button class="acc-header" type="button" data-acc="${acc.id}">
                  <span class="acc-title-wrap">
                    <span class="acc-slide-ref">${S.esc(acc.slide)}</span>
                    <span>${S.esc(acc.title)}</span>
                  </span>
                  <span class="acc-chevron">▼</span>
                </button>
                <div class="acc-body"><div class="acc-content">${acc.body()}</div></div>
              </div>
            `).join('')}
          </div>
          <aside class="toc-box">
            <div class="toc-title">ON THIS PAGE</div>
            <div class="toc-list">
              ${m.accordions.map((acc, ai) => `<button class="toc-link" type="button" data-toc="${acc.id}">0${ai + 1} ${S.esc(acc.title)}</button>`).join('')}
            </div>
          </aside>
        </div>
      `;
    } else if (sub === 'lab') {
      subBody = L.render(id);
    } else {
      subBody = A.render(m);
    }

    return `
      <div class="view-panel">
        <div class="diagram-hero" data-symbol="${S.esc(m.watermark)}">
          <div class="hero-eyebrow">${S.esc(m.eyebrow)}</div>
          <h1 class="diagram-hero-title">${S.esc(m.title)}</h1>
          <p class="diagram-hero-desc">${S.esc(m.desc)}</p>
        </div>

        <div class="info-pills">
          ${m.pills.map((p) => `<span class="pill ${p.cls}">${S.esc(p.text)}</span>`).join('')}
        </div>

        <div class="tab-bar" role="tablist">
          <button class="tab-btn ${sub === 'tutorial' ? 'active' : ''}" data-subtab="tutorial" type="button">📖 Tutorial</button>
          <button class="tab-btn ${sub === 'lab' ? 'active' : ''}" data-subtab="lab" type="button">🔬 Interactive Lab</button>
          <button class="tab-btn ${sub === 'analysis' ? 'active' : ''}" data-subtab="analysis" type="button">🔍 Model Analysis &amp; Quiz</button>
        </div>

        <div id="moduleSubMount">${subBody}</div>

        <div class="module-footer-nav">
          <div>${prevId ? `<button class="btn-secondary" data-nav="${prevId}" type="button">← Previous: ${S.esc(C.MODULES[prevId].title)}</button>` : ''}</div>
          <button class="${isDone ? 'btn-gold' : 'btn-primary'}" id="markCompleteBtn" type="button">${isDone ? 'Completed ✓' : 'Mark Module Complete ✓'}</button>
          <div>${nextId ? `<button class="btn-secondary" data-nav="${nextId}" type="button">Next: ${S.esc(C.MODULES[nextId].title)} →</button>` : '<button class="btn-secondary" data-nav="playground" type="button">Open Playground →</button>'}</div>
        </div>
      </div>
    `;
  }

  function wireCopyButtons(root) {
    root.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = root.querySelector('#' + btn.dataset.copyTarget + ' .out-text');
        if (!box) return;
        const txt = box.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(() => {});
        }
        btn.textContent = 'copied!';
        setTimeout(() => { btn.textContent = 'copy'; }, 1200);
      });
    });
  }

  function navigate(route, focusAccId) {
    currentRoute = route;
    if (window.location.hash !== '#' + route) {
      history.replaceState(null, '', '#' + route);
    }

    document.querySelectorAll('[data-route]').forEach((el) => {
      el.classList.toggle('active', el.dataset.route === route);
    });

    const crumb = document.getElementById('crumbCurrent');
    if (crumb) {
      crumb.textContent = route === 'home' ? 'Overview' :
        route === 'playground' ? 'UML Playground' :
        route === 'glossary' ? 'UML Glossary' :
        route === 'about' ? 'About & 48-Slide Map' :
        (C.MODULES[route]?.title || route);
    }

    const mount = document.getElementById('mainMount');
    if (route === 'home') mount.innerHTML = renderHomeView();
    else if (route === 'playground') { mount.innerHTML = P.renderView(); P.bindView(mount); }
    else if (route === 'glossary') { mount.innerHTML = renderGlossaryView(); bindGlossaryView(mount); }
    else if (route === 'about') mount.innerHTML = renderAboutView();
    else if (C.MODULES[route]) {
      mount.innerHTML = renderModuleView(route);
      const sub = activeSubTab[route] || 'tutorial';
      if (sub === 'lab') L.bind(route, mount);
      else if (sub === 'analysis') A.bind(C.MODULES[route], mount);
      else {
        mount.querySelectorAll('[data-acc]').forEach((hdr) => {
          hdr.addEventListener('click', () => {
            hdr.closest('.acc-item').classList.toggle('open');
          });
        });
        mount.querySelectorAll('[data-toc]').forEach((tocBtn) => {
          tocBtn.addEventListener('click', () => {
            const target = mount.querySelector('#acc-' + tocBtn.dataset.toc);
            if (target) {
              target.classList.add('open');
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
        if (focusAccId) {
          const target = mount.querySelector('#acc-' + focusAccId);
          if (target) {
            target.classList.add('open');
            setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
          }
        }
      }

      mount.querySelectorAll('[data-subtab]').forEach((tb) => {
        tb.addEventListener('click', () => {
          activeSubTab[route] = tb.dataset.subtab;
          navigate(route);
        });
      });

      const compBtn = mount.querySelector('#markCompleteBtn');
      if (compBtn) {
        compBtn.addEventListener('click', () => {
          if (completedSet.has(route)) completedSet.delete(route);
          else completedSet.add(route);
          saveDone();
          syncProgressUI();
          navigate(route);
        });
      }
    }

    mount.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate(btn.dataset.nav);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    wireCopyButtons(mount);
    closeMobileSidebar();
  }

  function buildSearchIndex() {
    const items = [];
    C.MODULE_ORDER.forEach((id) => {
      const m = C.MODULES[id];
      items.push({ meta: `Module ${m.num}`, title: m.title, desc: m.desc, route: id });
      m.accordions.forEach((a) => {
        items.push({ meta: `${m.title} · ${a.slide}`, title: a.title, desc: 'Tutorial lesson', route: id, acc: a.id });
      });
    });
    C.GLOSSARY.forEach((g) => {
      items.push({ meta: `Glossary · ${g.mod}`, title: g.term, desc: g.def, route: 'glossary' });
    });
    return items;
  }

  function setupSearch() {
    const idx = buildSearchIndex();
    const inp = document.getElementById('globalSearchInput');
    const drop = document.getElementById('searchDropdown');

    function showMatches(q) {
      const needle = q.trim().toLowerCase();
      if (!needle) { drop.classList.add('hidden'); return; }
      const hits = idx.filter((x) =>
        x.title.toLowerCase().includes(needle) || x.desc.toLowerCase().includes(needle) || x.meta.toLowerCase().includes(needle)
      ).slice(0, 10);
      drop.innerHTML = hits.length
        ? hits.map((h, i) => `
            <button class="search-item" data-hit="${i}" type="button">
              <span class="search-item-meta">${S.esc(h.meta)}</span>
              <span class="search-item-title">${S.esc(h.title)}</span>
              <span class="search-item-desc">${S.esc(h.desc.slice(0, 88))}</span>
            </button>`).join('')
        : '<div class="search-item"><span class="search-item-desc">No matching UML topics found.</span></div>';
      drop.classList.remove('hidden');
      drop.querySelectorAll('[data-hit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hit = hits[Number(btn.dataset.hit)];
          drop.classList.add('hidden');
          inp.value = '';
          if (hit.acc) activeSubTab[hit.route] = 'tutorial';
          navigate(hit.route, hit.acc);
        });
      });
    }

    inp.addEventListener('input', () => showMatches(inp.value));
    document.addEventListener('click', (e) => {
      if (!document.getElementById('searchWrap').contains(e.target)) drop.classList.add('hidden');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== inp && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        inp.focus();
      }
      if (e.key === 'Escape') drop.classList.add('hidden');
    });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  function toggleSidebar() {
    if (window.innerWidth <= 860) {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarBackdrop').classList.toggle('open');
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    spawnParticles();
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME) || 'dark';
      applyTheme(savedTheme);
    } catch (_) { applyTheme('dark'); }

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      applyTheme(isLight ? 'dark' : 'light');
    });

    document.querySelectorAll('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate(btn.dataset.route);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const brandBtn = document.getElementById('brandHomeBtn');
    brandBtn.addEventListener('click', () => navigate('home'));
    brandBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('home'); }
    });

    document.getElementById('sidebarToggleBtn').addEventListener('click', toggleSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    setupSearch();
    syncProgressUI();

    const hashRoute = (window.location.hash || '#home').slice(1);
    const valid = ['home', 'playground', 'glossary', 'about', ...C.MODULE_ORDER];
    navigate(valid.includes(hashRoute) ? hashRoute : 'home');
  });
})();
