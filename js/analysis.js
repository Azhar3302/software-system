/* ==========================================================================
   Model Analysis Diagnostics + Graded Knowledge Checks for All 6 Modules
   ========================================================================== */

(function () {
  const S = window.UMLSvg;
  const C = window.UMLContent;

  /* ---------- Interactive Diagnostic Analyzers per Module ---------- */
  function renderAnalyzer(id) {
    if (id === 'usecase') {
      const scenarios = C.MODULES.usecase.analysisScenarios;
      return `
        <div class="card">
          <div class="card-title">🔍 USE CASE RELATIONSHIP &amp; FLOW DIAGNOSTIC</div>
          <div class="field-group">
            <label class="field-label" for="anUcSel">Select Requirement Scenario to Classify</label>
            <select class="select-control" id="anUcSel">
              ${scenarios.map((s) => `<option value="${s.id}">${s.label}</option>`).join('')}
            </select>
          </div>
          <button class="btn-primary" id="anUcRunBtn" type="button">Classify UML Relationship 🔍</button>
          <div id="anUcOut" class="status-line status-ok" style="margin-top:0.85rem;"></div>
          <div id="anUcRule" class="formula"></div>
        </div>`;
    }

    if (id === 'package') {
      return `
        <div class="card">
          <div class="card-title">🔍 ARCHITECTURAL COUPLING &amp; INSTABILITY METRICS (SLIDE 8)</div>
          <p style="font-size:0.84rem;color:var(--text-soft);margin-bottom:0.7rem;">
            Efferent coupling (<code>Ce</code> = outgoing dependencies) vs. Afferent coupling (<code>Ca</code> = incoming dependents) across the 3 AddressBook subsystems:
          </p>
          <div class="bar-list">
            <div class="bar-row"><span class="bar-label">AddressBookView</span><div class="bar-track"><div class="bar-fill" style="width:67%"></div></div><span class="bar-val">Ce=2 Ca=1</span></div>
            <div class="bar-row"><span class="bar-label">AddressBookControl</span><div class="bar-track"><div class="bar-fill" style="width:67%"></div></div><span class="bar-val">Ce=2 Ca=1</span></div>
            <div class="bar-row"><span class="bar-label">AddressBookModel</span><div class="bar-track"><div class="bar-fill bar-gold" style="width:0%"></div></div><span class="bar-val">Ce=0 Ca=2</span></div>
          </div>
          <div class="status-line status-warn" style="margin-top:0.85rem;">
            ⚠ Cycle Alert: AddressBookView ↔ AddressBookControl (Instability I = 0.67). AddressBookModel has Instability I = 0.00 (Maximally Stable Core).
          </div>
        </div>`;
    }

    if (id === 'class') {
      return `
        <div class="card">
          <div class="card-title">🔍 AGGREGATION VS COMPOSITION CODE AUDITOR (SLIDES 16–18)</div>
          <div class="field-group">
            <label class="field-label" for="anClsSel">Select Java Ownership Implementation</label>
            <select class="select-control" id="anClsSel">
              <option value="order">Pattern A: public Order(Address a) { this.addr = a; }</option>
              <option value="building">Pattern B: public Building() { livingRoom = new Room(); } (No getter)</option>
              <option value="leak">Pattern C: public Building() { r = new Room(); } + public Room getRoom()</option>
            </select>
          </div>
          <button class="btn-primary" id="anClsBtn" type="button">Audit Part-Whole Strength 🔍</button>
          <div id="anClsStatus" class="status-line status-ok" style="margin-top:0.8rem;"></div>
        </div>`;
    }

    if (id === 'sequence') {
      return `
        <div class="card">
          <div class="card-title">🔍 SLIDE 24 CONSISTENCY CHECKER: "IS IT CORRECT WITH RESPECT TO THE CLASS DIAGRAM???"</div>
          <div class="btn-row">
            <button class="btn-secondary active-toggle" id="anSeq23Btn" type="button">Audit Slide 23/24 Sequence</button>
            <button class="btn-secondary" id="anSeq25Btn" type="button">Audit Slide 25 Fixed Sequence</button>
          </div>
          <div id="anSeqBody"></div>
        </div>`;
    }

    if (id === 'state') {
      return `
        <div class="card">
          <div class="card-title">🔍 TRANSITION SYNTAX PARSER: [trigger] [guard] / [action] (SLIDE 42)</div>
          <div class="field-group">
            <label class="field-label" for="anStInput">Enter UML Transition Label</label>
            <input class="input-control" id="anStInput" value="vehicleWaitingToTurn [roadClear] / startCountdown()" />
          </div>
          <div class="btn-row">
            <button class="btn-primary" id="anStParseBtn" type="button">Parse Transition 🔍</button>
            <button class="btn-secondary btn-compact" data-st-preset="press button" type="button">press button</button>
            <button class="btn-secondary btn-compact" data-st-preset="after(25s since exit from state RedLight)" type="button">after(25s...)</button>
          </div>
          <div id="anStOut" class="formula"></div>
        </div>`;
    }

    return `
      <div class="card">
        <div class="card-title">🔍 CONCURRENT PATH &amp; JOIN-SYNCHRONIZATION MATRIX (SLIDES 46–48)</div>
        <div class="cell-grid">
          <div class="uml-cell active-cell">[hasPrereqs] + [notFull] → Join Fires → Complete ✓</div>
          <div class="uml-cell active-cell">[doesNotHavePrereqs] + [hasPermission] + [notFull] → Join Fires → Complete ✓</div>
          <div class="uml-cell crimson-cell">[noPermission] + [notFull] → Thread B waits forever at Join (Early End)</div>
          <div class="uml-cell crimson-cell">[hasPrereqs] + [full] → Thread A waits at Join while Thread B terminates</div>
        </div>
        <div class="status-line status-ok">Slide 47 Rule: A Join requires ALL incoming concurrent threads to arrive before firing its single outgoing transition.</div>
      </div>`;
  }

  function bindAnalyzer(id, root) {
    if (id === 'usecase') {
      const sel = root.querySelector('#anUcSel');
      const out = root.querySelector('#anUcOut');
      const rule = root.querySelector('#anUcRule');
      function update() {
        const sc = C.MODULES.usecase.analysisScenarios.find((s) => s.id === sel.value);
        out.textContent = `Classification: ${sc.kind}  |  Notation: ${sc.arrow}`;
        rule.textContent = sc.rule;
      }
      sel.addEventListener('change', update);
      root.querySelector('#anUcRunBtn').addEventListener('click', update);
      update();
    } else if (id === 'class') {
      const sel = root.querySelector('#anClsSel');
      const st = root.querySelector('#anClsStatus');
      function audit() {
        if (sel.value === 'order') {
          st.className = 'status-line status-ok';
          st.textContent = 'Result: AGGREGATION (◇). Address is created externally and injected; multiple Orders can share it (Slide 16).';
        } else if (sel.value === 'building') {
          st.className = 'status-line status-ok';
          st.textContent = 'Result: COMPOSITION (◆). Room is created inside Building() and no getter leaks references (Slide 18).';
        } else {
          st.className = 'status-line status-warn';
          st.textContent = 'Result: BROKEN COMPOSITION / AGGREGATION! Even though Building creates Room, exposing getRoom() allows callers to share the reference (violates Slide 17 rule 2).';
        }
      }
      sel.addEventListener('change', audit);
      root.querySelector('#anClsBtn').addEventListener('click', audit);
      audit();
    } else if (id === 'sequence') {
      const b23 = root.querySelector('#anSeq23Btn');
      const b25 = root.querySelector('#anSeq25Btn');
      const body = root.querySelector('#anSeqBody');
      function show(which) {
        b23.classList.toggle('active-toggle', which === 23);
        b25.classList.toggle('active-toggle', which === 25);
        if (which === 23) {
          body.innerHTML = `
            <div class="status-line status-warn">VERDICT (Slide 24): INCOMPLETE / MISSING CONSTRAINTS vs. Class Diagram!</div>
            <div class="step-log">
              <div class="step-entry step-highlight"><span class="step-idx">1</span>requestToRegister() omits parameter <code>aStudent</code> — Registration needs a Student link (*──1).</div>
              <div class="step-entry step-highlight"><span class="step-idx">2</span>Course.getPrerequisite() and Student.hasPassedCourse() exist in Slide 22 Class Diagram but are NEVER called!</div>
              <div class="step-entry step-ok"><span class="step-idx">3</span>addToSchedule() and addToRegistrationList() match Student and CourseSection operations.</div>
            </div>`;
        } else {
          body.innerHTML = `
            <div class="status-line status-ok">VERDICT (Slide 25): CONSISTENT WITH CLASS DIAGRAM!</div>
            <div class="step-log">
              <div class="step-entry step-ok"><span class="step-idx">1</span>requestToRegister(aStudent) passes the Student object reference.</div>
              <div class="step-entry step-ok"><span class="step-idx">2</span>CourseSection queries Course via 1──* association: prereq := getPrerequisite().</div>
              <div class="step-entry step-ok"><span class="step-idx">3</span>CourseSection checks aStudent.hasPassedCourse(prereq) and guards creation in opt [hasPrerequisite].</div>
            </div>`;
        }
      }
      b23.addEventListener('click', () => show(23));
      b25.addEventListener('click', () => show(25));
      show(23);
    } else if (id === 'state') {
      const inp = root.querySelector('#anStInput');
      const out = root.querySelector('#anStOut');
      function parse() {
        const raw = inp.value.trim();
        const slashIdx = raw.indexOf('/');
        const left = slashIdx >= 0 ? raw.slice(0, slashIdx).trim() : raw;
        const action = slashIdx >= 0 ? raw.slice(slashIdx + 1).trim() : '(none)';
        const guardMatch = left.match(/\[([^\]]+)\]/);
        const guard = guardMatch ? `[${guardMatch[1]}]` : '(none — unconditional)';
        const trigger = left.replace(/\[[^\]]+\]/g, '').trim() || '(completion / none)';
        out.textContent = `TRIGGER : ${trigger}\nGUARD   : ${guard}\nACTION  : ${action}`;
      }
      inp.addEventListener('input', parse);
      root.querySelector('#anStParseBtn').addEventListener('click', parse);
      root.querySelectorAll('[data-st-preset]').forEach((b) => {
        b.addEventListener('click', () => { inp.value = b.dataset.stPreset; parse(); });
      });
      parse();
    }
  }

  /* ---------- Knowledge Check Renderer (UML Academy Style) ---------- */
  function renderQuiz(mod) {
    return `
      <div class="card">
        <div class="card-title">✅ KNOWLEDGE CHECK · ${S.esc(mod.title.toUpperCase())}</div>
        <div id="quizWrap">
          ${mod.quiz.map((q, qi) => `
            <div class="check-card" data-qi="${qi}">
              <div class="check-q">${qi + 1}. ${S.esc(q.q)}</div>
              <div class="check-options">
                ${q.opts.map((opt, oi) => `<button class="check-opt" type="button" data-qi="${qi}" data-oi="${oi}">${S.esc(opt)}</button>`).join('')}
              </div>
              <div class="check-feedback hidden" id="qfb-${qi}"></div>
            </div>
          `).join('')}
        </div>
        <div class="btn-row">
          <button class="btn-primary" id="quizCheckBtn" type="button">Check Answers ✓</button>
          <button class="btn-secondary" id="quizResetBtn" type="button">Try Again ↺</button>
        </div>
        <div class="status-line status-ok" id="quizScoreLine" style="display:none;"></div>
      </div>
    `;
  }

  function bindQuiz(mod, root) {
    const picked = {};
    const scoreLine = root.querySelector('#quizScoreLine');

    root.querySelectorAll('.check-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        picked[qi] = oi;
        root.querySelectorAll(`.check-opt[data-qi="${qi}"]`).forEach((b) => b.classList.remove('selected', 'opt-correct', 'opt-wrong'));
        btn.classList.add('selected');
      });
    });

    root.querySelector('#quizCheckBtn').addEventListener('click', () => {
      let correct = 0;
      mod.quiz.forEach((q, qi) => {
        const chosen = picked[qi];
        const fb = root.querySelector(`#qfb-${qi}`);
        fb.classList.remove('hidden');
        root.querySelectorAll(`.check-opt[data-qi="${qi}"]`).forEach((b) => {
          const oi = Number(b.dataset.oi);
          b.classList.remove('selected', 'opt-correct', 'opt-wrong');
          if (oi === q.ans) b.classList.add('opt-correct');
          else if (oi === chosen) b.classList.add('opt-wrong');
        });
        if (chosen === q.ans) {
          correct += 1;
          fb.innerHTML = `<strong style="color:var(--green);">Correct!</strong> ${S.esc(q.exp)}`;
        } else {
          fb.innerHTML = `<strong style="color:var(--crimson-light);">Review:</strong> ${S.esc(q.exp)}`;
        }
      });
      scoreLine.style.display = 'block';
      scoreLine.className = correct === mod.quiz.length ? 'status-line status-ok' : 'status-line status-warn';
      scoreLine.textContent = `Result: ${correct} out of ${mod.quiz.length} correct.${correct === mod.quiz.length ? ' Excellent mastery!' : ' Review the feedback above and try again.'}`;
    });

    root.querySelector('#quizResetBtn').addEventListener('click', () => {
      Object.keys(picked).forEach((k) => delete picked[k]);
      root.querySelectorAll('.check-opt').forEach((b) => b.classList.remove('selected', 'opt-correct', 'opt-wrong'));
      root.querySelectorAll('.check-feedback').forEach((f) => { f.classList.add('hidden'); f.innerHTML = ''; });
      scoreLine.style.display = 'none';
    });
  }

  window.UMLAnalysis = {
    render(mod) {
      return renderAnalyzer(mod.id) + renderQuiz(mod);
    },
    bind(mod, root) {
      bindAnalyzer(mod.id, root);
      bindQuiz(mod, root);
    }
  };
})();
