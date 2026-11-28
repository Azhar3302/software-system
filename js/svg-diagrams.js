/* ==========================================================================
   Theme-Aware UML SVG Diagram Library
   Faithfully recreates all diagrams from Lethbridge & Laganière (2005) deck
   ========================================================================== */

(function () {
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgFrame(w, h, body, caption) {
    const defs = `
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--svg-stroke)" />
        </marker>
        <marker id="arr-gold" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--gold)" />
        </marker>
        <marker id="arr-crimson" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="var(--crimson-light)" />
        </marker>
        <marker id="open-arr" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 1 1 L 10 6 L 1 11" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" />
        </marker>
        <marker id="gen-tri" viewBox="0 0 14 14" refX="13" refY="7" markerWidth="11" markerHeight="11" orient="auto-start-reverse">
          <path d="M 1 1 L 13 7 L 1 13 z" fill="var(--svg-bg)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        </marker>
      </defs>`;
    const capHtml = caption ? `<div class="svg-caption">${esc(caption)}</div>` : '';
    return `<div class="svg-stage"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(caption || 'UML Diagram')}">${defs}${body}</svg>${capHtml}</div>`;
  }

  function actorSvg(cx, cy, label, active) {
    const stroke = active ? 'var(--gold)' : 'var(--svg-stroke)';
    const textFill = active ? 'var(--gold)' : 'var(--svg-stroke)';
    const lines = String(label).split('\n');
    const txt = lines.map((l, i) => `<text x="${cx}" y="${cy + 58 + i * 14}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="${active ? '700' : '500'}" fill="${textFill}">${esc(l)}</text>`).join('');
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="11" fill="var(--svg-node)" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}" />
        <line x1="${cx}" y1="${cy + 11}" x2="${cx}" y2="${cy + 30}" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}" />
        <line x1="${cx - 14}" y1="${cy + 18}" x2="${cx + 14}" y2="${cy + 18}" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}" />
        <line x1="${cx}" y1="${cy + 30}" x2="${cx - 11}" y2="${cy + 44}" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}" />
        <line x1="${cx}" y1="${cy + 30}" x2="${cx + 11}" y2="${cy + 44}" stroke="${stroke}" stroke-width="${active ? '2.4' : '1.6'}" />
        ${txt}
      </g>`;
  }

  function useCaseOval(cx, cy, rx, ry, label, active) {
    const stroke = active ? 'var(--gold)' : 'var(--crimson-light)';
    const fill = active ? 'rgba(212, 168, 83, 0.16)' : 'var(--svg-node)';
    const lines = String(label).split('\n');
    const startY = cy - ((lines.length - 1) * 7) + 4;
    const txt = lines.map((l, i) => `<text x="${cx}" y="${startY + i * 14}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--svg-stroke)">${esc(l)}</text>`).join('');
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${active ? '2.3' : '1.6'}" />${txt}`;
  }

  /* Slide 1: "Thing" Stable Data Model Anti-Pattern */
  function thingAntiPattern() {
    const body = `
      <rect x="40" y="28" width="460" height="176" rx="6" fill="var(--svg-node)" stroke="var(--border-strong)" stroke-width="1.5" />
      <text x="56" y="48" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--gold)">GEEK &amp; POKE · "HOW TO CREATE A STABLE DATA MODEL" (SLIDE 1)</text>
      <rect x="85" y="96" width="128" height="62" rx="3" fill="rgba(155,46,43,0.18)" stroke="var(--crimson-light)" stroke-width="2" />
      <text x="149" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="var(--svg-stroke)">Thing</text>
      <polyline points="149,96 149,68 242,68 242,127 213,127" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="195" y="61" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">has something to do with</text>
      <text x="137" y="88" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--crimson-light)">*</text>
      <text x="223" y="121" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--crimson-light)">*</text>
      <rect x="275" y="74" width="205" height="96" rx="8" fill="var(--bg)" stroke="var(--gold)" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="377" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--text)">"Since the requirements</text>
      <text x="377" y="119" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--text)">are a little bit unclear we took</text>
      <text x="377" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--gold)">a more generic approach."</text>
      <text x="377" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--muted)">Anti-pattern: Uninformative model!</text>
    `;
    return svgFrame(540, 224, body, 'Slide 1: Why clear UML modeling beats overly generic abstractions');
  }

  /* Slide 3: Mail Order System (Figure 4.6) */
  function useCaseMailOrder(activeNode) {
    const a = (k) => activeNode === k;
    const lineColor = (k) => (a(k) ? 'var(--gold)' : 'var(--svg-stroke)');
    const body = `
      <rect x="175" y="24" width="310" height="275" rx="4" fill="rgba(255,255,255,0.02)" stroke="var(--svg-stroke)" stroke-width="1.6" />
      <text x="330" y="47" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="var(--gold)">Mail order system</text>
      <text x="485" y="18" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--muted)">system boundary</text>

      ${actorSvg(72, 128, 'Customer', a('Customer') || a('PlaceOrder') || a('CancelOrder') || a('CheckOrder') || a('SendCatalog'))}
      ${actorSvg(568, 65, 'Shipping\nCompany', a('ShipProduct'))}
      ${actorSvg(568, 198, 'Dispatcher', a('ShipProduct'))}

      <line x1="94" y1="142" x2="198" y2="82" stroke="${lineColor('PlaceOrder')}" stroke-width="${a('PlaceOrder') ? 2.4 : 1.4}" />
      <line x1="96" y1="150" x2="196" y2="136" stroke="${lineColor('CancelOrder')}" stroke-width="${a('CancelOrder') ? 2.4 : 1.4}" />
      <line x1="96" y1="158" x2="196" y2="192" stroke="${lineColor('CheckOrder')}" stroke-width="${a('CheckOrder') ? 2.4 : 1.4}" />
      <line x1="94" y1="166" x2="198" y2="250" stroke="${lineColor('SendCatalog')}" stroke-width="${a('SendCatalog') ? 2.4 : 1.4}" />

      <line x1="464" y1="142" x2="546" y2="95" stroke="${lineColor('ShipProduct')}" stroke-width="${a('ShipProduct') ? 2.4 : 1.4}" />
      <line x1="464" y1="154" x2="546" y2="215" stroke="${lineColor('ShipProduct')}" stroke-width="${a('ShipProduct') ? 2.4 : 1.4}" />

      ${useCaseOval(256, 82, 60, 21, 'PlaceOrder', a('PlaceOrder'))}
      ${useCaseOval(256, 136, 60, 21, 'CancelOrder', a('CancelOrder'))}
      ${useCaseOval(256, 192, 60, 22, 'CheckOrder\nStatus', a('CheckOrder'))}
      ${useCaseOval(256, 250, 60, 22, 'Send\nCatalog', a('SendCatalog'))}
      ${useCaseOval(408, 146, 56, 22, 'ShipProduct', a('ShipProduct'))}
    `;
    return svgFrame(640, 316, body, 'Figure 4.6 (Slide 3): Mail Order System Use Case Diagram');
  }

  /* Slides 30 & 34: Advanced Use Case (Specialization, <<extend>>, <<include>>) */
  function useCaseAdvanced(activeId) {
    const a = (id) => activeId === id;
    const body = `
      ${actorSvg(74, 42, 'Ordinary User', a('UC1') || a('UC2') || a('UC4'))}
      ${actorSvg(74, 188, 'System\nAdministrator', a('Admin'))}
      <line x1="74" y1="176" x2="74" y2="112" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#gen-tri)" />

      <line x1="98" y1="62" x2="292" y2="62" stroke="var(--svg-stroke)" stroke-width="1.5" />
      ${useCaseOval(360, 62, 68, 23, 'Open file\n(UC1)', a('UC1'))}

      <!-- Generalization tree from UC2 & UC4 up to UC1 -->
      <line x1="360" y1="112" x2="360" y2="87" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#gen-tri)" />
      <polyline points="260,136 260,112 470,112 470,136" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5" />

      ${useCaseOval(260, 160, 78, 25, 'Open file by\ntyping name (UC2)', a('UC2'))}
      ${useCaseOval(470, 160, 78, 25, 'Open file by\nbrowsing (UC4)', a('UC4'))}

      <!-- <<extend>> arrow points FROM extension UC3 TO base UC2 -->
      <line x1="260" y1="242" x2="260" y2="187" stroke="${a('UC3') ? 'var(--gold)' : 'var(--crimson-light)'}" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#open-arr)" />
      <text x="270" y="218" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--gold)">«extend»</text>
      ${useCaseOval(260, 269, 86, 26, 'Attempt to open file\nthat does not exist (UC3)', a('UC3'))}

      <!-- <<include>> arrow points FROM base UC4 TO included UC5 -->
      <line x1="470" y1="186" x2="470" y2="241" stroke="${a('UC5') ? 'var(--gold)' : 'var(--green)'}" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#open-arr)" />
      <text x="480" y="218" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--green)">«include»</text>
      ${useCaseOval(470, 269, 76, 24, 'Browse for file\n(UC5)', a('UC5'))}
    `;
    return svgFrame(610, 315, body, 'Slides 30 & 34: Actor/Use Case Generalization, «extend», and «include»');
  }

  /* Custom Use Case Builder SVG */
  function useCaseCustom(cfg) {
    const actor = cfg.actor || 'Customer';
    const sys = cfg.system || 'Online Store';
    const primary = cfg.primary || 'Checkout Order';
    const secondary = cfg.secondary || 'Validate Payment';
    const rel = cfg.relation || 'include';

    let arrowSvg = '';
    if (rel === 'include') {
      arrowSvg = `<line x1="340" y1="112" x2="340" y2="165" stroke="var(--green)" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#open-arr)" />
                  <text x="352" y="143" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--green)">«include»</text>`;
    } else if (rel === 'extend') {
      arrowSvg = `<line x1="340" y1="167" x2="340" y2="114" stroke="var(--gold)" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#open-arr)" />
                  <text x="352" y="143" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--gold)">«extend»</text>`;
    } else {
      arrowSvg = `<line x1="340" y1="167" x2="340" y2="116" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#gen-tri)" />
                  <text x="352" y="143" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--muted)">specializes</text>`;
    }

    const body = `
      <rect x="175" y="20" width="335" height="218" rx="4" fill="rgba(255,255,255,0.02)" stroke="var(--svg-stroke)" stroke-width="1.6" />
      <text x="342" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="var(--gold)">${esc(sys)}</text>
      ${actorSvg(80, 92, actor, true)}
      <line x1="104" y1="108" x2="245" y2="90" stroke="var(--svg-stroke)" stroke-width="1.6" />
      ${useCaseOval(340, 88, 95, 24, primary, true)}
      ${arrowSvg}
      ${useCaseOval(340, 192, 95, 24, secondary, false)}
    `;
    return svgFrame(560, 255, body, `Custom Use Case Model: ${sys}`);
  }

  /* Slide 8: Package Diagram (AddressBook MVC) */
  function packageAddressBook(changedPkg, affectedPkgs, deps) {
    const depSet = deps || {
      viewToCtrl: true,
      ctrlToView: true,
      ctrlToModel: true,
      viewToModel: true
    };
    const pkgs = [
      { id: 'AddressBookView', y: 30 },
      { id: 'AddressBookControl', y: 128 },
      { id: 'AddressBookModel', y: 226 }
    ];

    const pkgSvg = pkgs.map((p) => {
      const isSource = changedPkg === p.id;
      const isImpacted = affectedPkgs && affectedPkgs.includes(p.id);
      const border = isSource ? 'var(--gold)' : isImpacted ? 'var(--crimson-light)' : 'var(--green)';
      const fill = isSource ? 'rgba(212, 168, 83, 0.16)' : isImpacted ? 'rgba(155, 46, 43, 0.24)' : 'rgba(58, 125, 68, 0.18)';
      return `
        <g>
          <rect x="85" y="${p.y}" width="64" height="16" fill="var(--svg-node)" stroke="${border}" stroke-width="1.6" />
          <rect x="85" y="${p.y + 16}" width="196" height="54" fill="${fill}" stroke="${border}" stroke-width="1.8" />
          <text x="183" y="${p.y + 37}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--svg-stroke)">«subsystem»</text>
          <text x="183" y="${p.y + 56}" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">${esc(p.id)}</text>
        </g>`;
    }).join('');

    const arr = (x1, y1, x2, y2, active, highlight) => active
      ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${highlight ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${highlight ? '2.2' : '1.5'}" stroke-dasharray="5 4" marker-end="url(#${highlight ? 'arr-gold' : 'open-arr'})" />`
      : '';

    const polyArr = (pts, active, highlight) => active
      ? `<polyline points="${pts}" fill="none" stroke="${highlight ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${highlight ? '2.2' : '1.5'}" stroke-dasharray="5 4" marker-end="url(#${highlight ? 'arr-gold' : 'open-arr'})" />`
      : '';

    const hi = (from, to) => changedPkg === to && affectedPkgs && affectedPkgs.includes(from);

    const arrowsSvg = `
      ${arr(155, 100, 155, 141, depSet.viewToCtrl, hi('AddressBookView', 'AddressBookControl'))}
      ${arr(210, 144, 210, 103, depSet.ctrlToView, hi('AddressBookControl', 'AddressBookView'))}
      ${arr(183, 198, 183, 240, depSet.ctrlToModel, hi('AddressBookControl', 'AddressBookModel'))}
      ${polyArr('281,73 356,73 356,269 283,269', depSet.viewToModel, hi('AddressBookView', 'AddressBookModel'))}
    `;

    const labels = `
      <text x="380" y="88" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">A --→ B</text>
      <text x="380" y="106" font-family="Inter, sans-serif" font-size="11" fill="var(--text-soft)">A depends on functionality in B.</text>
      <text x="380" y="124" font-family="Inter, sans-serif" font-size="11" fill="var(--crimson-light)">Changing B may affect A!</text>
    `;

    return svgFrame(580, 314, pkgSvg + arrowsSvg + labels, 'Slide 8: Package Diagram & Subsystem Dependencies (AddressBook)');
  }

  /* Slide 10: Class Compartment Progression */
  function classProgression(highlightStage) {
    const stages = [
      { x: 14, w: 94, name: 'Rectangle', attrs: [], ops: [] },
      { x: 120, w: 98, name: 'Rectangle', attrs: [], ops: ['getArea()', 'resize()'] },
      { x: 230, w: 94, name: 'Rectangle', attrs: ['height', 'width'], ops: [] },
      { x: 336, w: 98, name: 'Rectangle', attrs: ['height', 'width'], ops: ['getArea()', 'resize()'] },
      { x: 446, w: 142, name: 'Rectangle', attrs: ['- height: int', '- width: int'], ops: ['+ getArea(): int', '+ resize(int,int)'] }
    ];

    const boxes = stages.map((st, idx) => {
      const active = highlightStage === idx + 1;
      const border = active ? 'var(--gold)' : 'var(--svg-stroke)';
      const bg = active ? 'rgba(212, 168, 83, 0.12)' : 'var(--svg-node)';
      let y = 28;
      let inner = `<rect x="${st.x}" y="${y}" width="${st.w}" height="28" fill="${bg}" stroke="${border}" stroke-width="${active ? 2.2 : 1.4}" />
                   <text x="${st.x + st.w / 2}" y="${y + 18}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">${st.name}</text>`;
      y += 28;
      if (st.attrs.length) {
        const ah = st.attrs.length * 17 + 10;
        inner += `<rect x="${st.x}" y="${y}" width="${st.w}" height="${ah}" fill="${bg}" stroke="${border}" stroke-width="${active ? 2.2 : 1.4}" />`;
        st.attrs.forEach((a, i) => {
          inner += `<text x="${st.x + 8}" y="${y + 16 + i * 17}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--text-soft)">${esc(a)}</text>`;
        });
        y += ah;
      }
      if (st.ops.length) {
        const oh = st.ops.length * 17 + 10;
        inner += `<rect x="${st.x}" y="${y}" width="${st.w}" height="${oh}" fill="${bg}" stroke="${border}" stroke-width="${active ? 2.2 : 1.4}" />`;
        st.ops.forEach((o, i) => {
          inner += `<text x="${st.x + 8}" y="${y + 16 + i * 17}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--crimson-light)">${esc(o)}</text>`;
        });
      }
      return inner;
    }).join('');

    const footer = `<text x="300" y="168" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">operationName(parameterName: parameterType ...): returnType</text>`;
    return svgFrame(602, 185, boxes + footer, 'Slide 10: Progression of UML Class Notation & Visibility (- private, + public)');
  }

  /* Slides 11–12: Associations, Multiplicity, Labels & Roles */
  function classAssociations(showLabels) {
    const rows = [
      { l: 'Employee', lw: 112, m1: '*', r: 'Company', rw: 112, label: 'worksFor', r1: '', r2: '' },
      { l: 'AdministrativeAssistant', lw: 175, m1: '*', r: 'Manager', rw: 105, label: '', r1: '', r2: 'supervisor' },
      { l: 'Company', lw: 112, m1: '1', r: 'BoardOfDirectors', rw: 145, label: '', r1: '', r2: '' },
      { l: 'Office', lw: 96, m1: '0..1', r: 'Employee', rw: 112, label: 'allocatedTo ▶', r1: '', r2: '' },
      { l: 'Person', lw: 96, m1: '0,3..8', r: 'BoardOfDirectors', rw: 145, label: '', r1: 'boardMember', r2: '' }
    ];
    const m2s = ['1', '1..*', '1', '*', '*'];

    const content = rows.map((row, i) => {
      const y = 20 + i * 52;
      const xStart = 24;
      const lineStart = xStart + row.lw;
      const lineEnd = 560 - row.rw;
      const mid = (lineStart + lineEnd) / 2;
      return `
        <rect x="${xStart}" y="${y}" width="${row.lw}" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="${xStart + row.lw / 2}" y="${y + 20}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--svg-stroke)">${row.l}</text>
        <line x1="${lineStart}" y1="${y + 16}" x2="${lineEnd}" y2="${y + 16}" stroke="var(--svg-stroke)" stroke-width="1.5" />
        <text x="${lineStart + 6}" y="${y + 11}" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--gold)">${row.m1}</text>
        <text x="${lineEnd - 6}" y="${y + 11}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--gold)">${m2s[i]}</text>
        ${showLabels && row.label ? `<text x="${mid}" y="${y + 11}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--crimson-light)">${row.label}</text>` : ''}
        ${showLabels && row.r1 ? `<text x="${lineStart + 6}" y="${y + 30}" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--green)">${row.r1}</text>` : ''}
        ${showLabels && row.r2 ? `<text x="${lineEnd - 6}" y="${y + 30}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--green)">${row.r2}</text>` : ''}
        <rect x="${lineEnd}" y="${y}" width="${row.rw}" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="${lineEnd + row.rw / 2}" y="${y + 20}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--svg-stroke)">${row.r}</text>
      `;
    }).join('');

    return svgFrame(585, 285, content, showLabels ? 'Slide 12: Association Names (Middle) & Role Names (Near Classes)' : 'Slide 11: Associations & Multiplicity Symbols');
  }

  /* Slides 13–20: Special Class Relationships (Reflexive, Direction, Aggregation, Composition, Generalization, Interfaces) */
  function classRelationshipShowcase(mode) {
    if (mode === 'reflexive') {
      const body = `
        <rect x="210" y="54" width="140" height="48" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.8" />
        <text x="280" y="83" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="var(--svg-stroke)">Course</text>
        <polyline points="210,72 150,72 150,132 252,132 252,102" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="108" y="65" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--green)">successor</text>
        <text x="195" y="88" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">*</text>
        <text x="239" y="118" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">*</text>
        <text x="200" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--green)">prerequisite</text>

        <polyline points="350,66 410,66 410,94 350,94" fill="none" stroke="var(--crimson-light)" stroke-width="1.6" />
        <text x="357" y="62" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">*</text>
        <text x="357" y="90" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">*</text>
        <text x="418" y="84" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--crimson-light)">isMutuallyExclusiveWith</text>
      `;
      return svgFrame(580, 175, body, 'Slide 13: Reflexive Associations Connecting Course to Itself');
    }

    if (mode === 'direction') {
      const body = `
        <rect x="120" y="45" width="110" height="40" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="175" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Day</text>
        <line x1="230" y1="65" x2="368" y2="65" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#open-arr)" />
        <text x="240" y="56" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">1</text>
        <text x="356" y="56" font-family="JetBrains Mono, monospace" font-size="12" fill="var(--gold)">*</text>
        <rect x="372" y="45" width="110" height="40" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="427" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Note</text>
      `;
      return svgFrame(580, 125, body, 'Slide 14: Unidirectional Navigability (Day objects refer to Note objects)');
    }

    if (mode === 'aggregation') {
      const body = `
        <rect x="105" y="30" width="110" height="38" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="160" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Order</text>
        <polygon points="215,49 229,40 243,49 229,58" fill="var(--svg-bg)" stroke="var(--gold)" stroke-width="1.7" />
        <line x1="243" y1="49" x2="375" y2="49" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="249" y="42" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">*</text>
        <text x="364" y="42" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">1</text>
        <rect x="375" y="30" width="110" height="38" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="430" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Address</text>

        <rect x="105" y="96" width="110" height="38" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="160" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Company</text>
        <polygon points="215,115 229,106 243,115 229,124" fill="var(--svg-bg)" stroke="var(--gold)" stroke-width="1.7" />
        <line x1="243" y1="115" x2="375" y2="115" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="249" y="108" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">*</text>
        <text x="364" y="108" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">1</text>
        <rect x="375" y="96" width="110" height="38" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="430" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Address</text>
      `;
      return svgFrame(580, 158, body, 'Slide 15: Aggregation (Hollow Diamond — Parts May Be Shared)');
    }

    if (mode === 'composition') {
      const body = `
        <rect x="115" y="42" width="116" height="40" fill="var(--svg-node)" stroke="var(--crimson-light)" stroke-width="1.8" />
        <text x="173" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Building</text>
        <polygon points="231,62 246,52 261,62 246,72" fill="var(--crimson-light)" stroke="var(--crimson-light)" stroke-width="1.4" />
        <line x1="261" y1="62" x2="380" y2="62" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="267" y="54" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">1</text>
        <text x="369" y="54" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">*</text>
        <rect x="380" y="42" width="116" height="40" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6" />
        <text x="438" y="67" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="var(--svg-stroke)">Room</text>
      `;
      return svgFrame(580, 120, body, 'Slide 17: Composition (Filled Diamond — Parts Cannot Be Shared)');
    }

    if (mode === 'generalization') {
      const body = `
        <!-- Habitat hierarchy -->
        <rect x="108" y="24" width="90" height="34" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="153" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--svg-stroke)">Animal</text>
        <line x1="153" y1="86" x2="153" y2="60" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#gen-tri)" />
        <text x="169" y="78" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">habitat</text>
        <polyline points="82,114 82,86 224,86 224,114" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5" />
        <rect x="24" y="114" width="116" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="82" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">AquaticAnimal</text>
        <rect x="166" y="114" width="116" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="224" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">LandAnimal</text>

        <!-- typeOfFood hierarchy -->
        <rect x="398" y="24" width="90" height="34" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="443" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--svg-stroke)">Animal</text>
        <line x1="443" y1="86" x2="443" y2="60" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#gen-tri)" />
        <text x="459" y="78" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--crimson-light)">typeOfFood</text>
        <polyline points="372,114 372,86 514,86 514,114" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5" />
        <rect x="314" y="114" width="116" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="372" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">Carnivore</text>
        <rect x="456" y="114" width="116" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="514" y="135" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">Herbivore</text>
      `;
      return svgFrame(600, 168, body, 'Slide 19: Generalization Sets & Discriminators (habitat, typeOfFood)');
    }

    if (mode === 'interfaces') {
      const body = `
        <!-- Left: Realization dashed arrow -->
        <rect x="24" y="26" width="84" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="66" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="var(--svg-stroke)">Person</text>
        <line x1="66" y1="120" x2="66" y2="60" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#gen-tri)" />
        <rect x="24" y="120" width="84" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="66" y="141" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="var(--svg-stroke)">Employee</text>

        <rect x="135" y="16" width="110" height="72" fill="rgba(212,168,83,0.12)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="190" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">«interface»</text>
        <text x="190" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="var(--svg-stroke)">Cashier</text>
        <line x1="135" y1="56" x2="245" y2="56" stroke="var(--gold)" stroke-width="1" />
        <text x="145" y="70" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">withdraw</text>
        <text x="145" y="82" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">deposit</text>

        <polyline points="108,137 268,137" fill="none" stroke="var(--crimson-light)" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="190" y1="137" x2="190" y2="90" stroke="var(--crimson-light)" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#gen-tri)" />

        <rect x="268" y="26" width="84" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="310" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="var(--svg-stroke)">Machine</text>
        <line x1="310" y1="120" x2="310" y2="60" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#gen-tri)" />
        <rect x="268" y="120" width="84" height="34" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="310" y="141" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="var(--svg-stroke)">ATM</text>

        <!-- Right: Lollipop shorthand -->
        <line x1="378" y1="20" x2="378" y2="162" stroke="var(--border)" stroke-dasharray="3 3" />
        <text x="488" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">LOLLIPOP SHORTHAND</text>
        <rect x="400" y="40" width="76" height="30" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="438" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">Person</text>
        <line x1="438" y1="120" x2="438" y2="72" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#gen-tri)" />
        <rect x="400" y="120" width="76" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="438" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">Employee</text>
        <line x1="464" y1="120" x2="464" y2="100" stroke="var(--gold)" stroke-width="1.5" />
        <circle cx="464" cy="92" r="8" fill="var(--svg-bg)" stroke="var(--gold)" stroke-width="1.7" />
        <text x="476" y="95" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">Cashier</text>

        <rect x="512" y="40" width="76" height="30" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="550" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">Machine</text>
        <line x1="550" y1="120" x2="550" y2="72" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#gen-tri)" />
        <rect x="512" y="120" width="76" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="550" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">ATM</text>
        <line x1="576" y1="120" x2="576" y2="100" stroke="var(--gold)" stroke-width="1.5" />
        <circle cx="576" cy="92" r="8" fill="var(--svg-bg)" stroke="var(--gold)" stroke-width="1.7" />
        <text x="588" y="95" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">Cashier</text>
      `;
      return svgFrame(630, 178, body, 'Slide 20: Interfaces («interface» Cashier & Lollipop Shorthand Notation)');
    }

    /* Slide 22 Course Registration Class Diagram */
    const body = `
      <rect x="16" y="24" width="118" height="62" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="75" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--gold)">Course</text>
      <line x1="16" y1="52" x2="134" y2="52" stroke="var(--border)" />
      <text x="23" y="72" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--text-soft)">getPrerequisite()</text>

      <line x1="134" y1="44" x2="176" y2="44" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="140" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">1</text>
      <text x="167" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">*</text>

      <rect x="176" y="24" width="150" height="72" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="251" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--gold)">CourseSection</text>
      <line x1="176" y1="52" x2="326" y2="52" stroke="var(--border)" />
      <text x="183" y="70" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">requestToRegister()</text>
      <text x="183" y="86" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">addToRegistrationList()</text>

      <line x1="326" y1="44" x2="366" y2="44" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="332" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">1</text>
      <text x="357" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">*</text>

      <rect x="366" y="28" width="90" height="32" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="411" y="49" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="var(--gold)">Registration</text>

      <line x1="456" y1="44" x2="496" y2="44" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="462" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">*</text>
      <text x="486" y="38" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">1</text>

      <rect x="496" y="24" width="126" height="72" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="559" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="var(--gold)">Student</text>
      <line x1="496" y1="52" x2="622" y2="52" stroke="var(--border)" />
      <text x="503" y="70" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">addToSchedule()</text>
      <text x="503" y="86" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">hasPassedCourse()</text>
    `;
    return svgFrame(636, 118, body, 'Slide 22: Course Registration Class Diagram (Static View)');
  }

  /* Heap Reference Visualizer for Aggregation (Slide 16) vs Composition (Slide 18) */
  function heapOwnership(kind) {
    if (kind === 'aggregation') {
      const body = `
        <rect x="35" y="24" width="150" height="46" rx="4" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="110" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">o1 : Order</text>
        <text x="110" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">addr ──▶ shared a</text>

        <rect x="35" y="96" width="150" height="46" rx="4" fill="var(--svg-node)" stroke="var(--gold)" stroke-width="1.6" />
        <text x="110" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--gold)">o2 : Order</text>
        <text x="110" y="132" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">addr ──▶ shared a</text>

        <line x1="185" y1="47" x2="310" y2="78" stroke="var(--green)" stroke-width="2" marker-end="url(#arr)" />
        <line x1="185" y1="119" x2="310" y2="90" stroke="var(--green)" stroke-width="2" marker-end="url(#arr)" />

        <rect x="314" y="54" width="210" height="60" rx="5" fill="var(--green-bg)" stroke="var(--green)" stroke-width="1.8" />
        <text x="419" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--green)">a : Address (Shared)</text>
        <text x="419" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="var(--text-soft)">Created in main(), survives Order</text>
      `;
      return svgFrame(560, 166, body, 'Slide 16 Heap Memory: Aggregation allows shared references (o1 & o2 share Address a)');
    }
    const body = `
      <rect x="35" y="24" width="175" height="50" rx="4" fill="var(--svg-node)" stroke="var(--crimson-light)" stroke-width="1.8" />
      <text x="122" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--crimson-light)">b1 : Building</text>
      <text x="122" y="61" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">private livingRoom (no getter)</text>

      <rect x="35" y="98" width="175" height="50" rx="4" fill="var(--svg-node)" stroke="var(--crimson-light)" stroke-width="1.8" />
      <text x="122" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--crimson-light)">b2 : Building</text>
      <text x="122" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text-soft)">private livingRoom (no getter)</text>

      <line x1="210" y1="49" x2="318" y2="49" stroke="var(--crimson-light)" stroke-width="2" marker-end="url(#arr-crimson)" />
      <line x1="210" y1="123" x2="318" y2="123" stroke="var(--crimson-light)" stroke-width="2" marker-end="url(#arr-crimson)" />

      <rect x="322" y="24" width="202" height="50" rx="4" fill="rgba(155,46,43,0.16)" stroke="var(--crimson-light)" stroke-width="1.6" />
      <text x="423" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">Room #1 (Owned by b1)</text>
      <text x="423" y="62" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-soft)">Created in Building() constructor</text>

      <rect x="322" y="98" width="202" height="50" rx="4" fill="rgba(155,46,43,0.16)" stroke="var(--crimson-light)" stroke-width="1.6" />
      <text x="423" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">Room #2 (Owned by b2)</text>
      <text x="423" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-soft)">Exclusive lifecycle — not shared</text>
    `;
    return svgFrame(560, 172, body, 'Slide 18 Heap Memory: Composition gives exclusive ownership (b1 and b2 never share a Room)');
  }

  /* Slides 23–24: Basic Sequence Diagram */
  function sequenceSlide23(activeStep, showErrors) {
    const s = (n) => activeStep === n;
    const col = (n) => (s(n) ? 'var(--gold)' : 'var(--svg-stroke)');
    const w = (n) => (s(n) ? 2.4 : 1.5);
    const body = `
      <!-- Lifelines -->
      ${[
        { x: 64, t: ':GUI', y: 20, ly: 52 },
        { x: 215, t: ':CourseSection', y: 20, ly: 52 },
        { x: 382, t: ':Registration', y: 84, ly: 116 },
        { x: 538, t: ':Student', y: 20, ly: 52 }
      ].map((o) => `
        <rect x="${o.x - 52}" y="${o.y}" width="104" height="30" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
        <text x="${o.x}" y="${o.y + 19}" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="var(--svg-stroke)">${o.t}</text>
        <line x1="${o.x}" y1="${o.ly}" x2="${o.x}" y2="255" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4" />
      `).join('')}

      <!-- Activation Bars -->
      <rect x="57" y="64" width="14" height="162" fill="var(--surface2)" stroke="var(--svg-stroke)" stroke-width="1.3" />
      <rect x="208" y="72" width="14" height="145" fill="var(--surface2)" stroke="var(--svg-stroke)" stroke-width="1.3" />
      <rect x="375" y="114" width="14" height="86" fill="var(--surface2)" stroke="var(--svg-stroke)" stroke-width="1.3" />
      <rect x="531" y="148" width="14" height="44" fill="var(--surface2)" stroke="var(--svg-stroke)" stroke-width="1.3" />

      <!-- Step 1: requestToRegister -->
      <line x1="71" y1="78" x2="206" y2="78" stroke="${col(1)}" stroke-width="${w(1)}" marker-end="url(#${s(1) ? 'arr-gold' : 'arr'})" />
      <text x="138" y="71" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${col(1)}">requestToRegister</text>

      <!-- Step 2: create -->
      <line x1="222" y1="100" x2="328" y2="100" stroke="${col(2)}" stroke-width="${w(2)}" stroke-dasharray="5 3" marker-end="url(#${s(2) ? 'arr-gold' : 'open-arr'})" />
      <text x="275" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${col(2)}">create</text>

      <!-- Step 3: addToSchedule -->
      <line x1="389" y1="154" x2="529" y2="154" stroke="${col(3)}" stroke-width="${w(3)}" marker-end="url(#${s(3) ? 'arr-gold' : 'arr'})" />
      <text x="459" y="147" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${col(3)}">addToSchedule</text>

      <!-- Step 4: addToRegistrationList -->
      <line x1="375" y1="186" x2="224" y2="186" stroke="${col(4)}" stroke-width="${w(4)}" marker-end="url(#${s(4) ? 'arr-gold' : 'arr'})" />
      <text x="299" y="179" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="${col(4)}">addToRegistrationList</text>

      ${showErrors ? `
        <rect x="138" y="216" width="380" height="34" rx="4" fill="rgba(155,46,43,0.2)" stroke="var(--crimson-light)" />
        <text x="328" y="237" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--crimson-light)">⚠ Slide 24 Check: Prerequisite check &amp; parameters missing vs Class Diagram!</text>
      ` : ''}
    `;
    return svgFrame(610, 266, body, 'Slides 23–24: Basic Sequence Diagram (Object Lifelines & Activation Boxes)');
  }

  /* Slide 25: Alternative/Optional Interactions (opt [hasPrerequisite]) */
  function sequenceSlide25(hasPrereq, activeStep) {
    const s = (n) => activeStep === n;
    const col = (n) => (s(n) ? 'var(--gold)' : 'var(--svg-stroke)');
    const optOpacity = hasPrereq === false ? '0.35' : '1';
    const body = `
      ${[
        { x: 56, t: ':GUI' },
        { x: 180, t: ':CourseSection' },
        { x: 386, t: 'aStudent: Student' },
        { x: 540, t: ':Course' }
      ].map((o) => `
        <rect x="${o.x - 52}" y="18" width="104" height="28" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="${o.x}" y="36" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--svg-stroke)">${o.t}</text>
        <line x1="${o.x}" y1="46" x2="${o.x}" y2="306" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="5 4" />
      `).join('')}

      <rect x="49" y="56" width="14" height="232" fill="var(--surface2)" stroke="var(--svg-stroke)" />
      <rect x="173" y="64" width="14" height="214" fill="var(--surface2)" stroke="var(--svg-stroke)" />
      <rect x="533" y="88" width="14" height="24" fill="var(--surface2)" stroke="var(--svg-stroke)" />
      <rect x="379" y="120" width="14" height="26" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="63" y1="68" x2="171" y2="68" stroke="${col(1)}" stroke-width="1.7" marker-end="url(#arr)" />
      <text x="117" y="62" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${col(1)}">requestToRegister(aStudent)</text>

      <line x1="187" y1="92" x2="531" y2="92" stroke="${col(2)}" stroke-width="1.7" marker-end="url(#arr)" />
      <text x="456" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${col(2)}">prereq := getPrerequisite</text>

      <line x1="187" y1="126" x2="377" y2="126" stroke="${col(3)}" stroke-width="1.7" marker-end="url(#arr)" />
      <text x="282" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${col(3)}">hasPrerequisite := hasPassedCourse(prereq)</text>

      <!-- opt fragment -->
      <g opacity="${optOpacity}">
        <rect x="115" y="154" width="320" height="114" fill="rgba(212,168,83,0.05)" stroke="${hasPrereq === false ? 'var(--crimson-light)' : 'var(--gold)'}" stroke-width="1.5" />
        <polygon points="115,154 156,154 156,168 148,175 115,175" fill="var(--surface2)" stroke="var(--gold)" />
        <text x="122" y="168" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="var(--gold)">opt</text>
        <text x="124" y="191" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--crimson-light)">[hasPrerequisite]</text>

        <rect x="292" y="180" width="90" height="26" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="337" y="197" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="11" fill="var(--svg-stroke)">:Registration</text>
        <rect x="331" y="206" width="12" height="52" fill="var(--surface2)" stroke="var(--svg-stroke)" />
        <rect x="379" y="220" width="12" height="22" fill="var(--surface2)" stroke="var(--svg-stroke)" />

        <line x1="187" y1="193" x2="290" y2="193" stroke="${col(4)}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#open-arr)" />
        <text x="239" y="187" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="${col(4)}">create</text>

        <line x1="343" y1="226" x2="377" y2="226" stroke="${col(5)}" stroke-width="1.6" marker-end="url(#arr)" />
        <text x="394" y="218" font-family="JetBrains Mono, monospace" font-size="9" fill="${col(5)}">addToSchedule</text>

        <line x1="331" y1="250" x2="189" y2="250" stroke="${col(6)}" stroke-width="1.6" marker-end="url(#arr)" />
        <text x="260" y="244" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${col(6)}">addToRegistrationList</text>
      </g>

      <line x1="173" y1="278" x2="65" y2="278" stroke="${col(7)}" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#open-arr)" />
    `;
    return svgFrame(610, 316, body, 'Slide 25: Optional Combined Fragment opt [hasPrerequisite]');
  }

  /* Slide 26: [alt] Combined Fragment */
  function sequenceSlide26(activeBranch) {
    const b = (name) => activeBranch === name;
    const body = `
      ${[
        { x: 96, t: 'sender' },
        { x: 265, t: 'receiver1' },
        { x: 430, t: 'receiver2' }
      ].map((o) => `
        <rect x="${o.x - 42}" y="16" width="84" height="26" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
        <text x="${o.x}" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="var(--svg-stroke)">${o.t}</text>
        <line x1="${o.x}" y1="42" x2="${o.x}" y2="262" stroke="var(--muted)" stroke-dasharray="5 4" />
      `).join('')}

      <rect x="89" y="50" width="14" height="202" fill="var(--surface2)" stroke="var(--svg-stroke)" />
      <rect x="28" y="64" width="466" height="176" fill="none" stroke="var(--gold)" stroke-width="1.5" />
      <polygon points="28,64 68,64 68,78 60,85 28,85" fill="var(--surface2)" stroke="var(--gold)" />
      <text x="36" y="78" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="var(--gold)">alt</text>

      <!-- condition1 -->
      <rect x="28" y="64" width="466" height="72" fill="${b('condition1') ? 'rgba(212,168,83,0.12)' : 'transparent'}" />
      <text x="34" y="99" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">[condition1]</text>
      <line x1="103" y1="86" x2="256" y2="86" stroke="${b('condition1') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="180" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--text)">message1(parameters)</text>
      <rect x="258" y="86" width="14" height="18" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="103" y1="115" x2="421" y2="115" stroke="${b('condition1') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="340" y="109" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--text)">message2(parameters)</text>
      <rect x="423" y="115" width="14" height="18" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="28" y1="138" x2="494" y2="138" stroke="var(--svg-stroke)" stroke-dasharray="5 4" />

      <!-- condition2 -->
      <rect x="28" y="138" width="466" height="50" fill="${b('condition2') ? 'rgba(212,168,83,0.12)' : 'transparent'}" />
      <text x="34" y="154" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">[condition2]</text>
      <line x1="103" y1="165" x2="256" y2="165" stroke="${b('condition2') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="180" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--text)">message3(parameters)</text>
      <rect x="258" y="165" width="14" height="18" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="28" y1="188" x2="494" y2="188" stroke="var(--svg-stroke)" stroke-dasharray="5 4" />

      <!-- else -->
      <rect x="28" y="188" width="466" height="52" fill="${b('else') ? 'rgba(212,168,83,0.12)' : 'transparent'}" />
      <text x="34" y="204" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">[else]</text>
      <line x1="103" y1="215" x2="421" y2="215" stroke="${b('else') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="340" y="209" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--text)">message4(parameters)</text>
      <rect x="423" y="215" width="14" height="18" fill="var(--surface2)" stroke="var(--svg-stroke)" />
    `;
    return svgFrame(540, 276, body, 'Slide 26: [alt] Construct for Mutually Exclusive Alternative Flows');
  }

  /* Slide 27: Iterative Sequence Diagram (loop 0..numPurchases) */
  function sequenceSlide27(numPurchases, activeStep) {
    const body = `
      ${actorSvg(64, 24, 'Actor', false)}
      <line x1="64" y1="74" x2="64" y2="246" stroke="var(--muted)" stroke-dasharray="5 4" />

      <rect x="148" y="24" width="84" height="28" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5" />
      <text x="190" y="42" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="var(--svg-stroke)">:Bill</text>
      <line x1="190" y1="52" x2="190" y2="246" stroke="var(--muted)" stroke-dasharray="5 4" />
      <rect x="183" y="64" width="14" height="162" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="68" y1="70" x2="181" y2="70" stroke="${activeStep === 1 ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.8" marker-end="url(#arr)" />
      <text x="125" y="63" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">computeTotal</text>

      <!-- Loop fragment -->
      <rect x="108" y="96" width="445" height="114" fill="rgba(155,46,43,0.08)" stroke="var(--crimson-light)" stroke-width="1.5" />
      <polygon points="108,96 154,96 154,110 146,118 108,118" fill="var(--surface2)" stroke="var(--crimson-light)" />
      <text x="115" y="110" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="var(--crimson-light)">loop</text>
      <text x="166" y="111" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">0..${esc(numPurchases ?? 'numPurchases')}</text>

      <rect x="298" y="122" width="94" height="26" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
      <text x="345" y="139" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">:Purchase</text>
      <line x1="345" y1="148" x2="345" y2="205" stroke="var(--muted)" stroke-dasharray="4 4" />
      <rect x="338" y="156" width="14" height="38" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <rect x="448" y="122" width="84" height="26" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.4" />
      <text x="490" y="139" text-anchor="middle" text-decoration="underline" font-family="Inter, sans-serif" font-size="11.5" fill="var(--svg-stroke)">:Item</text>
      <line x1="490" y1="148" x2="490" y2="205" stroke="var(--muted)" stroke-dasharray="4 4" />
      <rect x="483" y="172" width="14" height="24" fill="var(--surface2)" stroke="var(--svg-stroke)" />

      <line x1="197" y1="162" x2="336" y2="162" stroke="${activeStep >= 2 ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="266" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text)">getSubtotal</text>

      <line x1="352" y1="176" x2="481" y2="176" stroke="${activeStep >= 2 ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" marker-end="url(#arr)" />
      <text x="416" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--text)">getUnitPrice</text>
    `;
    return svgFrame(585, 258, body, 'Slide 27: Iterative Interactions (loop 0..numPurchases over Bill → Purchase → Item)');
  }

  /* Slide 40: Tic-Tac-Toe State Machine */
  function stateTicTacToe(activeState) {
    const st = (name, x, y, w) => {
      const act = activeState === name;
      return `<rect x="${x}" y="${y}" width="${w}" height="42" rx="14" fill="${act ? 'rgba(212,168,83,0.18)' : 'var(--svg-node)'}" stroke="${act ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${act ? 2.4 : 1.6}" />
              <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="${act ? 'var(--gold)' : 'var(--svg-stroke)'}">${name}</text>`;
    };
    const endSt = (name, cx, cy) => {
      const act = activeState === name;
      return `<text x="${cx}" y="${cy - 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="${act ? 'var(--gold)' : 'var(--text)'}">${name}</text>
              <circle cx="${cx}" cy="${cy}" r="14" fill="var(--svg-bg)" stroke="${act ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${act ? 2.4 : 1.6}" />
              <circle cx="${cx}" cy="${cy}" r="9" fill="${act ? 'var(--gold)' : 'var(--svg-stroke)'}" />`;
    };
    const body = `
      <circle cx="52" cy="58" r="13" fill="var(--svg-stroke)" />
      <line x1="65" y1="58" x2="146" y2="58" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      ${st('XTurn', 148, 37, 102)}
      ${st('OTurn', 148, 178, 102)}
      <line x1="178" y1="79" x2="178" y2="176" stroke="var(--crimson-light)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <line x1="220" y1="178" x2="220" y2="81" stroke="var(--gold)" stroke-width="1.6" marker-end="url(#open-arr)" />

      <line x1="250" y1="58" x2="452" y2="58" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      <line x1="250" y1="70" x2="454" y2="124" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      <line x1="250" y1="186" x2="454" y2="132" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      <line x1="250" y1="199" x2="452" y2="199" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />

      ${endSt('XWin', 470, 58)}
      ${endSt('Tie', 470, 128)}
      ${endSt('OWin', 470, 199)}
    `;
    return svgFrame(540, 240, body, 'Slide 40: Tic-Tac-Toe State Diagram (Start ●, States, End States ◎)');
  }

  /* Slide 43: entry/, exit/, doActivity */
  function stateEntryExitDo(activeState) {
    const hi = (n) => activeState === n;
    const body = `
      <!-- Waiting for User Input -->
      <rect x="20" y="34" width="166" height="94" rx="16" fill="${hi('Waiting') ? 'rgba(212,168,83,0.14)' : 'var(--svg-node)'}" stroke="${hi('Waiting') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${hi('Waiting') ? 2.2 : 1.6}" />
      <text x="103" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">Waiting for</text>
      <text x="103" y="71" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">User Input</text>
      <line x1="20" y1="80" x2="186" y2="80" stroke="var(--border-strong)" />
      <text x="32" y="98" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--green)">entry/ welcome</text>
      <text x="32" y="116" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--crimson-light)">exit/ thanks</text>

      <!-- ProposeSelection <-> MusicPlaying -->
      <rect x="218" y="64" width="128" height="36" rx="14" fill="${hi('ProposeSelection') ? 'rgba(212,168,83,0.16)' : 'var(--svg-node)'}" stroke="${hi('ProposeSelection') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${hi('ProposeSelection') ? 2.2 : 1.5}" />
      <text x="282" y="86" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="var(--svg-stroke)">ProposeSelection</text>

      <line x1="346" y1="74" x2="432" y2="74" stroke="var(--gold)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <text x="389" y="67" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">press button</text>
      <line x1="434" y1="90" x2="348" y2="90" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />

      <rect x="434" y="34" width="146" height="94" rx="16" fill="${hi('MusicPlaying') ? 'rgba(212,168,83,0.16)' : 'var(--svg-node)'}" stroke="${hi('MusicPlaying') ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${hi('MusicPlaying') ? 2.2 : 1.6}" />
      <text x="507" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="var(--svg-stroke)">MusicPlaying</text>
      <line x1="434" y1="68" x2="580" y2="68" stroke="var(--border-strong)" />
      <text x="448" y="88" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--gold)">do / play</text>
      <text x="466" y="103" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--text-soft)">chosen</text>
      <text x="466" y="118" font-family="JetBrains Mono, monospace" font-size="10.5" fill="var(--text-soft)">selection</text>
    `;
    return svgFrame(600, 152, body, 'Slide 43: entry/, exit/, and doActivity State Behaviors');
  }

  /* Slide 44: Traffic Light Control Logic (a) & (b) */
  function stateTrafficLight(variant, activeState) {
    const st = (id, label, x, y, w) => {
      const act = activeState === id;
      return `<rect x="${x}" y="${y}" width="${w}" height="32" rx="14" fill="${act ? 'rgba(212,168,83,0.2)' : 'var(--svg-node)'}" stroke="${act ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${act ? 2.4 : 1.5}" />
              <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="${act ? 'var(--gold)' : 'var(--svg-stroke)'}">${label}</text>`;
    };

    if (variant === 'a') {
      const body = `
        ${st('GreenLight', 'GreenLight', 140, 22, 114)}
        ${st('YellowLight', 'YellowLight', 140, 96, 114)}
        ${st('RedLight', 'RedLight', 140, 170, 114)}

        <circle cx="52" cy="186" r="12" fill="var(--svg-stroke)" />
        <line x1="64" y1="186" x2="138" y2="186" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />

        <line x1="197" y1="54" x2="197" y2="94" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
        <text x="206" y="78" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">after(25s)</text>

        <line x1="197" y1="128" x2="197" y2="168" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
        <text x="206" y="152" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--gold)">after(5s)</text>

        <polyline points="254,186 320,140 320,38 256,38" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
        <text x="328" y="106" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--crimson-light)">after(30s)</text>
      `;
      return svgFrame(440, 222, body, 'Slide 44(a): Fixed Time-Out Traffic Light State Machine');
    }

    const body = `
      ${st('GreenLightNoTrigger', 'GreenLightNoTrigger', 85, 18, 175)}
      ${st('GreenLightChangeTriggered', 'GreenLightChangeTriggered', 65, 86, 215)}
      ${st('YellowLight', 'YellowLight', 112, 160, 120)}
      ${st('RedLight', 'RedLight', 112, 226, 120)}

      <circle cx="42" cy="242" r="12" fill="var(--svg-stroke)" />
      <line x1="54" y1="242" x2="110" y2="242" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />

      <line x1="172" y1="50" x2="172" y2="84" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <text x="180" y="71" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--green)">vehicleWaitingToTurn</text>

      <line x1="172" y1="118" x2="172" y2="158" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <text x="180" y="136" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--gold)">after(25s since exit</text>
      <text x="180" y="147" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--gold)">from state RedLight)</text>

      <line x1="172" y1="192" x2="172" y2="224" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <text x="180" y="212" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--gold)">after(5s)</text>

      <polyline points="232,242 356,242 356,34 262,34" fill="none" stroke="var(--svg-stroke)" stroke-width="1.6" marker-end="url(#open-arr)" />
      <text x="364" y="142" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--crimson-light)">after(30s)</text>
    `;
    return svgFrame(465, 276, body, 'Slide 44(b): Sensor-Triggered Traffic Light Control Logic');
  }

  /* Slides 46 & 48: Activity Diagram (Classic & Swimlanes) */
  function activityCourseReg(swimlanes, activeNodes) {
    const active = new Set(activeNodes || []);
    const actBox = (id, l1, l2, x, y, w) => {
      const on = active.has(id);
      return `<rect x="${x}" y="${y}" width="${w}" height="42" rx="14" fill="${on ? 'rgba(212,168,83,0.2)' : 'var(--svg-node)'}" stroke="${on ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="${on ? 2.4 : 1.5}" />
              <text x="${x + w / 2}" y="${y + (l2 ? 17 : 25)}" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="${on ? 'var(--gold)' : 'var(--svg-stroke)'}">${l1}</text>
              ${l2 ? `<text x="${x + w / 2}" y="${y + 31}" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="${on ? 'var(--gold)' : 'var(--svg-stroke)'}">${l2}</text>` : ''}`;
    };
    const dm = (cx, cy, id) => {
      const on = active.has(id);
      return `<polygon points="${cx},${cy - 10} ${cx + 10},${cy} ${cx},${cy + 10} ${cx - 10},${cy}" fill="var(--svg-bg)" stroke="${on ? 'var(--gold)' : 'var(--svg-stroke)'}" stroke-width="1.6" />`;
    };
    const endC = (cx, cy, id) => {
      const on = active.has(id);
      return `<circle cx="${cx}" cy="${cy}" r="11" fill="var(--svg-bg)" stroke="${on ? 'var(--crimson-light)' : 'var(--svg-stroke)'}" stroke-width="1.6" />
              <circle cx="${cx}" cy="${cy}" r="6.5" fill="${on ? 'var(--crimson-light)' : 'var(--svg-stroke)'}" />`;
    };

    const lanes = swimlanes ? `
      <rect x="20" y="10" width="320" height="390" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
      <rect x="340" y="10" width="240" height="390" fill="none" stroke="var(--border-strong)" stroke-width="1.3" />
      <line x1="20" y1="36" x2="580" y2="36" stroke="var(--border-strong)" stroke-width="1.3" />
      <text x="180" y="28" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--gold)">Student</text>
      <text x="460" y="28" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--crimson-light)">CourseSection</text>
    ` : '';

    const body = `
      ${lanes}
      <circle cx="366" cy="64" r="10" fill="var(--svg-stroke)" />
      <line x1="376" y1="64" x2="394" y2="64" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      ${actBox('receive', 'Receive course', 'registration request', 396, 44, 152)}

      <line x1="472" y1="86" x2="472" y2="108" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      <!-- Fork Bar -->
      <rect x="200" y="110" width="305" height="5" fill="${active.has('fork') ? 'var(--gold)' : 'var(--svg-stroke)'}" />
      <line x1="230" y1="115" x2="230" y2="132" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      <line x1="472" y1="115" x2="472" y2="132" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />

      <!-- Left thread: Check prerequisites -->
      ${actBox('prereq', 'Check', 'prerequisites', 176, 134, 108)}
      <line x1="230" y1="176" x2="230" y2="193" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      ${dm(230, 204, 'd_prereq')}

      <polyline points="220,204 128,204 128,224" fill="none" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="128" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--crimson-light)">[doesNotHavePrereqs]</text>

      <polyline points="240,204 316,204 316,246" fill="none" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="278" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--green)">[hasPrereqs]</text>

      ${actBox('perm', 'Check special', 'permission', 72, 226, 112)}
      <line x1="184" y1="247" x2="218" y2="247" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      ${dm(230, 247, 'd_perm')}
      <line x1="240" y1="247" x2="304" y2="247" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="272" y="241" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--green)">[hasPermission]</text>

      <line x1="230" y1="257" x2="230" y2="282" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="242" y="274" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--crimson-light)">[noPermission]</text>
      ${endC(230, 294, 'end_perm')}

      ${dm(316, 247, 'm_left')}
      <line x1="316" y1="257" x2="316" y2="306" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />

      <!-- Right thread: Verify course not full -->
      ${actBox('full', 'Verify course', 'not full', 418, 134, 108)}
      <line x1="472" y1="176" x2="472" y2="205" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      ${dm(472, 216, 'd_full')}

      <polyline points="462,216 420,216 420,306" fill="none" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="438" y="210" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--green)">[notFull]</text>

      <polyline points="482,216 534,216 534,244" fill="none" stroke="var(--svg-stroke)" stroke-width="1.4" marker-end="url(#open-arr)" />
      <text x="518" y="210" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--crimson-light)">[full]</text>
      ${endC(534, 256, 'end_full')}

      <!-- Join Bar -->
      <rect x="296" y="308" width="160" height="5" fill="${active.has('join') ? 'var(--gold)' : 'var(--svg-stroke)'}" />
      <line x1="376" y1="313" x2="376" y2="328" stroke="var(--svg-stroke)" stroke-width="1.5" marker-end="url(#open-arr)" />
      ${actBox('complete', 'Complete', 'registration', 320, 330, 112)}
      <line x1="376" y1="372" x2="376" y2="383" stroke="var(--svg-stroke)" stroke-width="1.5" />
      ${endC(376, 391, 'end_ok')}
    `;
    return svgFrame(600, 412, body, swimlanes ? 'Slide 48: Course Registration Partitioned with Swimlanes (Student | CourseSection)' : 'Slide 46: Course Registration Activity Diagram with Fork & Join');
  }

  /* Slide 47: Fork, Join, Rendezvous Concurrency Bars */
  function activityConcurrency() {
    const body = `
      <!-- Fork -->
      <text x="100" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--gold)">FORK (1 → N)</text>
      <line x1="100" y1="38" x2="100" y2="66" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <rect x="52" y="68" width="96" height="5" fill="var(--crimson-light)" />
      <line x1="74" y1="73" x2="74" y2="106" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <line x1="126" y1="73" x2="126" y2="106" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <text x="100" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-soft)">Splits into concurrent threads</text>

      <!-- Join -->
      <text x="290" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--gold)">JOIN (N → 1)</text>
      <line x1="264" y1="38" x2="264" y2="66" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <line x1="316" y1="38" x2="316" y2="66" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <rect x="242" y="68" width="96" height="5" fill="var(--green)" />
      <line x1="290" y1="73" x2="290" y2="106" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <text x="290" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-soft)">Waits for all incoming threads</text>

      <!-- Rendezvous -->
      <text x="480" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--gold)">RENDEZVOUS (N → M)</text>
      <line x1="454" y1="38" x2="454" y2="66" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <line x1="506" y1="38" x2="506" y2="66" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <rect x="432" y="68" width="96" height="5" fill="var(--gold)" />
      <line x1="454" y1="73" x2="454" y2="106" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <line x1="506" y1="73" x2="506" y2="106" stroke="var(--svg-stroke)" stroke-width="1.7" marker-end="url(#open-arr)" />
      <text x="480" y="126" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="var(--text-soft)">Syncs all in, then fires all out</text>
    `;
    return svgFrame(580, 145, body, 'Slide 47: Concurrency Synchronization Constructs (Fork, Join, Rendezvous)');
  }

  window.UMLSvg = {
    svgFrame,
    esc,
    thingAntiPattern,
    useCaseMailOrder,
    useCaseAdvanced,
    useCaseCustom,
    packageAddressBook,
    classProgression,
    classAssociations,
    classRelationshipShowcase,
    heapOwnership,
    sequenceSlide23,
    sequenceSlide25,
    sequenceSlide26,
    sequenceSlide27,
    stateTicTacToe,
    stateEntryExitDo,
    stateTrafficLight,
    activityCourseReg,
    activityConcurrency
  };
})();
