/* ==========================================================================
   Offline UML Playground: Zero-Dependency Live Text-to-SVG Diagram Renderer
   ========================================================================== */

(function () {
  const S = window.UMLSvg;
  const PRESETS = window.UMLContent.PLAYGROUND_PRESETS;

  function renderTextDiagram(raw) {
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const kind = (lines[0] || 'usecase').toLowerCase();

    if (kind === 'usecase') {
      let sys = 'System Boundary';
      const actorsL = [], actorsR = [], uses = [], links = [];
      lines.slice(1).forEach((l) => {
        if (l.startsWith('system:')) sys = l.slice(7).trim();
        else if (l.startsWith('actor:')) actorsL.push(l.slice(6).trim());
        else if (l.startsWith('actorRight:')) actorsR.push(l.slice(11).trim());
        else if (l.startsWith('use:')) uses.push(l.slice(4).trim());
        else if (l.includes('..>') || l.includes('->')) links.push(l);
      });
      const h = Math.max(250, uses.length * 56 + 70);
      const coords = {};
      actorsL.forEach((a, i) => { coords[a] = { x: 86, y: 92 + i * 110, type: 'actorL' }; });
      actorsR.forEach((a, i) => { coords[a] = { x: 504, y: 126 + i * 110, type: 'actorR' }; });
      uses.forEach((u, i) => { coords[u] = { x: 300, y: 78 + i * 52, type: 'use' }; });

      let body = `<rect x="175" y="20" width="250" height="${h - 40}" rx="4" fill="rgba(255,255,255,0.02)" stroke="var(--svg-stroke)" stroke-width="1.6" />
                  <text x="300" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--gold)">${S.esc(sys)}</text>`;

      // Draw links BEFORE nodes so edges attach cleanly to ovals
      links.forEach((l) => {
        const isDashed = l.includes('..>');
        const colonIdx = l.indexOf(':');
        const pair = colonIdx >= 0 ? l.slice(0, colonIdx).trim() : l;
        const label = colonIdx >= 0 ? l.slice(colonIdx + 1).trim() : '';
        const parts = pair.split(isDashed ? '..>' : '->').map((x) => x.trim());
        const p1 = coords[parts[0]];
        const p2 = coords[parts[1]];
        if (p1 && p2) {
          let x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
          if (p1.type === 'use' && p2.type === 'use') {
            y1 += p1.y < p2.y ? 19 : -19;
            y2 += p1.y < p2.y ? -19 : 19;
          } else if (p2.type === 'use') {
            x2 = p1.x < p2.x ? p2.x - 86 : p2.x + 86;
          }
          body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isDashed ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.5" ${isDashed ? 'stroke-dasharray="5 4" marker-end="url(#open-arr)"' : ''} />`;
          if (label) body += `<text x="${(x1 + x2) / 2 + 10}" y="${(y1 + y2) / 2 + 4}" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">${S.esc(label)}</text>`;
        }
      });

      actorsL.forEach((a, i) => {
        const y = 75 + i * 110;
        body += `<circle cx="64" cy="${y}" r="10" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="64" y1="${y + 10}" x2="64" y2="${y + 28}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="51" y1="${y + 17}" x2="77" y2="${y + 17}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="64" y1="${y + 28}" x2="54" y2="${y + 42}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="64" y1="${y + 28}" x2="74" y2="${y + 42}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <text x="64" y="${y + 56}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">${S.esc(a)}</text>`;
      });
      actorsR.forEach((a, i) => {
        const y = 110 + i * 110;
        body += `<circle cx="526" cy="${y}" r="10" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="526" y1="${y + 10}" x2="526" y2="${y + 28}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="513" y1="${y + 17}" x2="539" y2="${y + 17}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="526" y1="${y + 28}" x2="516" y2="${y + 42}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <line x1="526" y1="${y + 28}" x2="536" y2="${y + 42}" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <text x="526" y="${y + 56}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">${S.esc(a)}</text>`;
      });
      uses.forEach((u, i) => {
        const cy = 78 + i * 52;
        body += `<ellipse cx="300" cy="${cy}" rx="86" ry="19" fill="var(--svg-node)" stroke="var(--crimson-light)" stroke-width="1.5" />
                 <text x="300" y="${cy + 4}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">${S.esc(u)}</text>`;
      });
      return S.svgFrame(590, h, body, `Live Preview: Use Case (${sys})`);
    }

    if (kind === 'package') {
      const pkgs = [], deps = [];
      lines.slice(1).forEach((l) => {
        if (l.startsWith('pkg:')) pkgs.push(l.slice(4).trim());
        else if (l.includes('..>')) deps.push(l.split('..>').map((x) => x.trim()));
      });
      const h = Math.max(200, pkgs.length * 95 + 30);
      const pos = {};
      let body = '';
      pkgs.forEach((rawP, i) => {
        const name = rawP.replace(/<<[^>]+>>/g, '').trim();
        const stereo = (rawP.match(/<<([^>]+)>>/) || [])[1] || 'package';
        const y = 24 + i * 94;
        pos[name] = { x: 100, y: y + 40 };
        body += `<rect x="100" y="${y}" width="60" height="14" fill="var(--svg-node)" stroke="var(--green)" stroke-width="1.4" />
                 <rect x="100" y="${y + 14}" width="210" height="52" fill="var(--green-bg)" stroke="var(--green)" stroke-width="1.6" />
                 <text x="205" y="${y + 34}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">«${S.esc(stereo)}»</text>
                 <text x="205" y="${y + 52}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--svg-stroke)">${S.esc(name)}</text>`;
      });
      deps.forEach(([a, b], idx) => {
        if (pos[a] && pos[b]) {
          const offsetX = 326 + idx * 24;
          body += `<polyline points="310,${pos[a].y} ${offsetX},${pos[a].y} ${offsetX},${pos[b].y} 312,${pos[b].y}" fill="none" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#open-arr)" />`;
        }
      });
      return S.svgFrame(500, h, body, 'Live Preview: Package Diagram');
    }

    if (kind === 'class') {
      const classes = [], rels = [];
      lines.slice(1).forEach((l) => {
        if (l.startsWith('class:')) {
          const m = l.slice(6).match(/([^{]+)(?:\{([^}]*)\})?/);
          if (m) classes.push({ name: m[1].trim(), members: (m[2] || '').split('|').map((s) => s.trim()).filter(Boolean) });
        } else if (l.includes('--')) {
          rels.push(l);
        }
      });
      const coords = {};
      let body = '';
      classes.forEach((c, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 35 + col * 305;
        const y = 26 + row * 124;
        coords[c.name] = { x: x + 100, y: y + 36, left: x, right: x + 200 };
        const hBox = 30 + c.members.length * 18 + 8;
        body += `<rect x="${x}" y="${y}" width="200" height="${hBox}" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
                 <text x="${x + 100}" y="${y + 20}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--gold)">${S.esc(c.name)}</text>
                 <line x1="${x}" y1="${y + 28}" x2="${x + 200}" y2="${y + 28}" stroke="var(--border-strong)" />`;
        c.members.forEach((mem, mi) => {
          body += `<text x="${x + 10}" y="${y + 45 + mi * 17}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--text-soft)">${S.esc(mem)}</text>`;
        });
      });
      rels.forEach((r) => {
        const colonIdx = r.indexOf(':');
        const pair = colonIdx >= 0 ? r.slice(0, colonIdx).trim() : r;
        const label = colonIdx >= 0 ? r.slice(colonIdx + 1).trim() : '';
        const isComp = pair.includes('*--');
        const isAgg = pair.includes('o--');
        const [a, b] = pair.split(/[*o]?--/).map((x) => x.trim());
        if (coords[a] && coords[b]) {
          const p1 = coords[a], p2 = coords[b];
          body += `<line x1="${p1.right}" y1="${p1.y}" x2="${p2.left}" y2="${p2.y}" stroke="${isComp ? 'var(--crimson-light)' : 'var(--gold)'}" stroke-width="1.8" />`;
          if (isComp || isAgg) {
            body += `<polygon points="${p1.right},${p1.y} ${p1.right + 11},${p1.y - 7} ${p1.right + 22},${p1.y} ${p1.right + 11},${p1.y + 7}" fill="${isComp ? 'var(--crimson-light)' : 'var(--svg-bg)'}" stroke="${isComp ? 'var(--crimson-light)' : 'var(--gold)'}" stroke-width="1.5" />`;
          }
          if (label) body += `<text x="${(p1.right + p2.left) / 2}" y="${p1.y - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">${S.esc(label)}</text>`;
        }
      });
      const h = Math.max(190, Math.ceil(classes.length / 2) * 124 + 36);
      return S.svgFrame(570, h, body, 'Live Preview: Class Diagram');
    }

    if (kind === 'sequence') {
      const objs = [], msgs = [];
      lines.slice(1).forEach((l) => {
        if (l.startsWith('obj:')) objs.push(l.slice(4).trim());
        else if (l.includes('->') || l.startsWith('opt')) msgs.push(l);
      });
      const span = Math.max(120, Math.floor(460 / Math.max(1, objs.length)));
      const xs = {};
      const h = Math.max(220, msgs.length * 44 + 95);
      let body = '';
      objs.forEach((o, i) => {
        const x = 70 + i * span;
        xs[o] = x;
        body += `<rect x="${x - 50}" y="18" width="100" height="26" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
                 <text x="${x}" y="35" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="11" fill="var(--svg-stroke)">${S.esc(o)}</text>
                 <line x1="${x}" y1="44" x2="${x}" y2="${h - 18}" stroke="var(--muted)" stroke-dasharray="5 4" />`;
      });
      msgs.forEach((m, i) => {
        const y = 78 + i * 42;
        if (m.startsWith('opt')) {
          body += `<rect x="44" y="${y - 10}" width="490" height="36" fill="rgba(212,168,83,0.1)" stroke="var(--gold)" />
                   <text x="54" y="${y + 12}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">${S.esc(m)}</text>`;
        } else {
          const splitAt = m.indexOf(' : ');
          const pair = splitAt >= 0 ? m.slice(0, splitAt).trim() : m;
          const lbl = splitAt >= 0 ? m.slice(splitAt + 3).trim() : '';
          const [a, b] = pair.split('->').map((x) => x.trim());
          if (xs[a] !== undefined && xs[b] !== undefined) {
            body += `<line x1="${xs[a]}" y1="${y}" x2="${xs[b]}" y2="${y}" stroke="var(--gold)" stroke-width="1.6" marker-end="url(#arr-gold)" />
                     <text x="${(xs[a] + xs[b]) / 2}" y="${y - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text)">${S.esc(lbl)}</text>`;
          }
        }
      });
      return S.svgFrame(580, h, body, 'Live Preview: Sequence Diagram');
    }

    /* State & Activity flow renderer (supports fork parallel branches via "|" and [guards]) */
    const edges = [];
    const rows = [];
    const nodePos = {};
    const addNode = (name, rowIdx, colIdx, totalCols) => {
      if (nodePos[name]) return;
      const span = 460 / totalCols;
      const cx = 60 + span * (colIdx + 0.5);
      const cy = 36 + rowIdx * 62;
      nodePos[name] = { cx, cy };
      rows.push({ name, cx, cy });
    };

    let rowCursor = 0;
    lines.slice(1).forEach((l) => {
      if (!l.includes('->')) return;
      const colonIdx = l.indexOf(':');
      const pathPart = colonIdx >= 0 ? l.slice(0, colonIdx).trim() : l;
      const edgeLbl = colonIdx >= 0 ? l.slice(colonIdx + 1).trim() : '';
      const chain = pathPart.split('->').map((x) => x.trim());
      for (let i = 0; i < chain.length - 1; i++) {
        const fromList = chain[i].split('|').map((x) => x.trim());
        let targetRaw = chain[i + 1];
        let inlineGuard = edgeLbl;
        const guardM = targetRaw.match(/^(\[[^\]]+\])\s*(.+)$/);
        if (guardM) {
          inlineGuard = guardM[1];
          targetRaw = guardM[2].trim();
        }
        const toList = targetRaw.split('|').map((x) => x.trim());
        const anyNewFrom = fromList.some((fn) => !nodePos[fn]);
        if (anyNewFrom && rows.length > 0) rowCursor += 1;
        fromList.forEach((fn, fi) => addNode(fn, rowCursor, fi, fromList.length));
        if (toList.length > 1 || toList.some((tn) => !nodePos[tn])) rowCursor += 1;
        toList.forEach((tn, ti) => addNode(tn, rowCursor, ti, toList.length));
        fromList.forEach((fn) => {
          toList.forEach((tn) => {
            edges.push({ from: fn, to: tn, label: inlineGuard });
          });
        });
      }
    });

    const h = Math.max(240, (rowCursor + 1) * 66 + 44);
    let body = '';
    edges.forEach((e) => {
      const p1 = nodePos[e.from], p2 = nodePos[e.to];
      if (p1 && p2) {
        const dy1 = e.from === 'start' ? 11 : e.from === 'fork' || e.from === 'Join' ? 4 : 16;
        const dy2 = e.to === 'end' ? 12 : e.to === 'fork' || e.to === 'Join' ? 4 : 16;
        body += `<line x1="${p1.cx}" y1="${p1.cy + dy1}" x2="${p2.cx}" y2="${p2.cy - dy2}" stroke="var(--crimson-light)" stroke-width="1.5" marker-end="url(#open-arr)" />`;
        if (e.label) {
          body += `<text x="${(p1.cx + p2.cx) / 2 + 8}" y="${(p1.cy + p2.cy) / 2}" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">${S.esc(e.label)}</text>`;
        }
      }
    });

    rows.forEach((n) => {
      if (n.name === 'start') {
        body += `<circle cx="${n.cx}" cy="${n.cy}" r="11" fill="var(--svg-stroke)" />`;
      } else if (n.name === 'end') {
        body += `<circle cx="${n.cx}" cy="${n.cy}" r="12" fill="var(--svg-bg)" stroke="var(--svg-stroke)" stroke-width="1.6" />
                 <circle cx="${n.cx}" cy="${n.cy}" r="7" fill="var(--svg-stroke)" />`;
      } else if (n.name === 'fork' || n.name === 'Join') {
        body += `<rect x="${n.cx - 85}" y="${n.cy - 3}" width="170" height="6" fill="var(--gold)" />
                 <text x="${n.cx + 94}" y="${n.cy + 4}" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">${S.esc(n.name)}</text>`;
      } else {
        body += `<rect x="${n.cx - 90}" y="${n.cy - 16}" width="180" height="32" rx="14" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.5" />
                 <text x="${n.cx}" y="${n.cy + 4}" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="var(--svg-stroke)">${S.esc(n.name)}</text>`;
      }
    });

    return S.svgFrame(580, h, body, `Live Preview: ${kind.toUpperCase()} Diagram`);
  }

  function renderView() {
    return `
      <div class="view-panel">
        <div class="diagram-hero" data-symbol="{ }">
          <div class="hero-eyebrow">INTERACTIVE TOOL · OFFLINE DSL RENDERER</div>
          <h2 class="diagram-hero-title">UML Playground</h2>
          <p class="diagram-hero-desc">Pick a diagram type preset or edit the text specification on the left to live-render vector UML models on the right — zero network dependency, exportable to SVG.</p>
        </div>

        <div class="callout-good" style="margin-bottom:1rem;">
          <strong>How to use:</strong> Choose a diagram preset, edit class/state/use-case lines on the left, click <strong>Render Diagram →</strong>, or download the rendered <code>.svg</code> file.
        </div>

        <div class="playground-shell">
          <div class="preset-list" id="pgPresetList">
            ${Object.entries(PRESETS).map(([k, v], i) => `<button class="preset-btn ${i === 0 ? 'active' : ''}" data-preset="${k}" type="button">${v.name.split(' (')[0]}</button>`).join('')}
          </div>

          <div class="card">
            <div class="card-title">
              <span id="pgPresetTitle">${S.esc(PRESETS.usecase.name)}</span>
              <div class="btn-row" style="margin-bottom:0;">
                <button class="btn-secondary btn-compact" id="pgResetBtn" type="button">Reset</button>
                <button class="btn-gold btn-compact" id="pgExportBtn" type="button">Export SVG ↓</button>
                <button class="btn-primary btn-compact" id="pgRenderBtn" type="button">Render Diagram →</button>
              </div>
            </div>

            <div class="playground-split">
              <div>
                <span class="field-label">UML TEXT SOURCE</span>
                <textarea class="textarea-control playground-editor" id="pgEditor">${S.esc(PRESETS.usecase.code)}</textarea>
              </div>
              <div>
                <span class="field-label">LIVE SVG PREVIEW</span>
                <div id="pgPreview"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindView(root) {
    let curKey = 'usecase';
    const ed = root.querySelector('#pgEditor');
    const prev = root.querySelector('#pgPreview');
    const title = root.querySelector('#pgPresetTitle');

    function draw() {
      prev.innerHTML = renderTextDiagram(ed.value);
    }

    root.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        curKey = b.dataset.preset;
        root.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        title.textContent = PRESETS[curKey].name;
        ed.value = PRESETS[curKey].code;
        draw();
      });
    });

    root.querySelector('#pgRenderBtn').addEventListener('click', draw);
    root.querySelector('#pgResetBtn').addEventListener('click', () => {
      ed.value = PRESETS[curKey].code;
      draw();
    });
    root.querySelector('#pgExportBtn').addEventListener('click', () => {
      const svgEl = prev.querySelector('svg');
      if (!svgEl) return;
      const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `uml-${curKey}-diagram.svg`;
      a.click();
      URL.revokeObjectURL(url);
    });

    ed.addEventListener('input', draw);
    draw();
  }

  window.UMLPlayground = { renderView, bindView };
})();
