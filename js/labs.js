/* ==========================================================================
   Interactive Labs for All 6 UML Diagram Modules
   ========================================================================== */

(function () {
  const S = window.UMLSvg;

  function stepLogHtml(entries) {
    if (!entries || !entries.length) {
      return '<div class="step-entry">Run or step through the simulation to inspect live UML execution events.</div>';
    }
    return entries.map((e, i) => {
      const cls = e.kind === 'ok' ? 'step-ok' : e.kind === 'hi' ? 'step-highlight' : '';
      return `<div class="step-entry ${cls}"><span class="step-idx">[${i + 1}]</span>${e.html}</div>`;
    }).join('');
  }

  function outputBoxHtml(id, text) {
    return `<div class="output-box" id="${id}"><button class="copy-btn" type="button" data-copy-target="${id}">copy</button><span class="out-text">${S.esc(text)}</span></div>`;
  }

  /* -------------------- 01. USE CASE LAB -------------------- */
  const UC_SCENARIOS = {
    uc1: {
      name: 'UC1: PayVAT (Figure 4.8)',
      svg: 'mail',
      node: 'PlaceOrder',
      spec: 'Use Case: PayVAT (UC1)\nActors: Company, Government\nPreconditions: End of business quarter.\nPostconditions: Government receives exact VAT.',
      steps: [
        'Precondition verified: It is the end of a business quarter.',
        'Company initiates PayVAT use case.',
        'System determines exact Value Added Tax (VAT) owed to Government.',
        'System sends electronic payment to Government.',
        'Postcondition met: Government receives correct VAT amount.'
      ]
    },
    uc10: {
      name: 'UC10: ManageBasket (Normal Branching)',
      svg: 'mail',
      node: 'CancelOrder',
      spec: 'Use Case: ManageBasket (UC10)\nActors: Customer\nBranch Mode: Normal inline If-branches (Delete item / Update quantity).',
      steps: [
        'Precondition verified: Shopping basket contents are visible.',
        'Customer selects an item inside the shopping basket.',
        'Branch 1 [delete item]: System removes selected item from basket.',
        'Branch 2 [new quantity]: System updates item quantity.',
        'Postcondition met: Basket contents have been updated.'
      ]
    },
    uc11: {
      name: 'UC11: DisplayBasket (Alternative Flows)',
      svg: 'mail',
      node: 'CheckOrder',
      spec: 'Use Case: DisplayBasket (UC11)\nActors: Customer\nAlternative Flows: Anytime leave basket screen (Alt 1) or exit system (Alt 2).',
      steps: [
        'Precondition verified: Customer is logged into the system.',
        'Customer selects "display basket".',
        'Condition check: If basket has 0 items -> inform Customer & terminate.',
        'Normal path: Display product ID, name, and item price for each item.',
        'Alternative Flow trigger available anytime: Customer leaves basket or system (No internal state change).'
      ]
    },
    uc12_13: {
      name: 'UC12 & UC13: FindProduct (For) & ShowCompanyDetails (While)',
      svg: 'mail',
      node: 'SendCatalog',
      spec: 'UC12: FindProduct (For each matching product -> sketch, summary, price)\nUC13: ShowCompanyDetails (While browsing -> music & banner ad)',
      steps: [
        'UC12 Precondition: System is up and running; Customer enters search criteria.',
        'UC12 Step 5.1 [For loop]: For each matching product display thumbnail, summary, and price (else inform none found).',
        'UC13 Step 1-2: Customer selects "show company details"; web page displayed.',
        'UC13 Step 3 [While loop]: While Customer browses -> play background music & show banner offers.',
        'Postcondition (UC12 & UC13): No change in internal state of the system.'
      ]
    },
    uc2_3: {
      name: 'UC2 + UC3: Open File by Typing («extend»)',
      svg: 'adv',
      node: 'UC3',
      spec: 'Base: UC2 Open file by typing name (specializes UC1 Open file)\nExtension: UC3 Attempt to open file that does not exist (--«extend»--> UC2)',
      steps: [
        'UC2 Step 1-2: Ordinary User chooses "Open"; file dialog appears.',
        'UC2 Step 3 (Refines UC1 abstract step 3): User selects text field & types filename.',
        'Exception Raised -> «extend» UC3 triggered!',
        'UC3 Step 1-3: FileNotFound handled; user corrects file name in text field.',
        'UC3 Postcondition: Main flow of UC2 resumes at Step 4 (confirm selection & close dialog).'
      ]
    },
    uc4_5: {
      name: 'UC4 + UC5: Open File by Browsing («include»)',
      svg: 'adv',
      node: 'UC5',
      spec: 'Base: UC4 Open file by browsing (specializes UC1 Open file)\nIncluded: UC5 Browse for file (UC4 --«include»--> UC5)',
      steps: [
        'UC4 Step 1-2: Ordinary User chooses "Open"; file dialog appears.',
        'UC4 Step 3.1 invokes «include» UC5 (Browse for file).',
        'UC5 While loop: While desired file not visible -> select directory -> refresh list.',
        'UC5 Step 3: User selects desired file; UC4 resumes at Step 4.',
        'UC4 Step 4-5: Selection confirmed; file contents available for processing.'
      ]
    }
  };

  function renderUseCaseLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 USE CASE FLOW SIMULATOR &amp; CUSTOM DIAGRAM BUILDER</div>
        <div class="btn-row">
          <button class="btn-secondary active-toggle" id="ucModeSimBtn" type="button">PDF Scenarios Simulator</button>
          <button class="btn-secondary" id="ucModeBuildBtn" type="button">Custom Diagram Builder</button>
        </div>

        <div id="ucSimPane" class="interact-grid">
          <div>
            <div class="field-group">
              <label class="field-label" for="ucScenarioSel">Select PDF Use Case Scenario</label>
              <select class="select-control" id="ucScenarioSel">
                ${Object.entries(UC_SCENARIOS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}
              </select>
            </div>
            <div class="btn-row">
              <button class="btn-primary" id="ucRunAllBtn" type="button">Simulate Flow ▶</button>
              <button class="btn-secondary" id="ucStepBtn" type="button">Step Next ⏭</button>
              <button class="btn-gold" id="ucResetBtn" type="button">Reset ↺</button>
            </div>
            <div class="field-label">Generated Specification</div>
            ${outputBoxHtml('ucOutBox', UC_SCENARIOS.uc1.spec)}
            <div class="field-label">Execution Trace Log</div>
            <div class="step-log" id="ucStepLog">${stepLogHtml([])}</div>
          </div>
          <div id="ucDiagramMount">${S.useCaseMailOrder('PlaceOrder')}</div>
        </div>

        <div id="ucBuildPane" class="interact-grid" style="display:none;">
          <div>
            <div class="field-group">
              <label class="field-label" for="ucCustSystem">System Boundary Name</label>
              <input class="input-control" id="ucCustSystem" value="Mail Order System" />
            </div>
            <div class="field-group">
              <label class="field-label" for="ucCustActor">Primary Actor</label>
              <input class="input-control" id="ucCustActor" value="Customer" />
            </div>
            <div class="field-group">
              <label class="field-label" for="ucCustPrimary">Base Use Case</label>
              <input class="input-control" id="ucCustPrimary" value="PlaceOrder" />
            </div>
            <div class="field-group">
              <label class="field-label" for="ucCustSecondary">Related Use Case</label>
              <input class="input-control" id="ucCustSecondary" value="ValidatePayment" />
            </div>
            <div class="field-group">
              <label class="field-label" for="ucCustRel">Relationship Type</label>
              <select class="select-control" id="ucCustRel">
                <option value="include">«include» (Base ──▶ Included)</option>
                <option value="extend">«extend» (Extension ──▶ Base)</option>
                <option value="gen">Generalization (Child ──▷ Parent)</option>
              </select>
            </div>
            ${outputBoxHtml('ucBuildOutBox', '')}
          </div>
          <div id="ucCustomMount"></div>
        </div>
      </div>
    `;
  }

  function bindUseCaseLab(root) {
    let curStep = 0;
    const simPane = root.querySelector('#ucSimPane');
    const buildPane = root.querySelector('#ucBuildPane');
    const simBtn = root.querySelector('#ucModeSimBtn');
    const buildBtn = root.querySelector('#ucModeBuildBtn');
    const sel = root.querySelector('#ucScenarioSel');
    const mount = root.querySelector('#ucDiagramMount');
    const out = root.querySelector('#ucOutBox .out-text');
    const log = root.querySelector('#ucStepLog');

    function renderSim(count) {
      const sc = UC_SCENARIOS[sel.value];
      out.textContent = sc.spec;
      mount.innerHTML = sc.svg === 'adv' ? S.useCaseAdvanced(sc.node) : S.useCaseMailOrder(sc.node);
      const shown = sc.steps.slice(0, count).map((txt, idx) => ({
        kind: idx === count - 1 ? 'hi' : 'ok',
        html: S.esc(txt)
      }));
      log.innerHTML = stepLogHtml(shown);
    }

    sel.addEventListener('change', () => { curStep = 1; renderSim(curStep); });
    root.querySelector('#ucRunAllBtn').addEventListener('click', () => {
      curStep = UC_SCENARIOS[sel.value].steps.length;
      renderSim(curStep);
    });
    root.querySelector('#ucStepBtn').addEventListener('click', () => {
      const max = UC_SCENARIOS[sel.value].steps.length;
      curStep = Math.min(max, curStep + 1);
      renderSim(curStep);
    });
    root.querySelector('#ucResetBtn').addEventListener('click', () => { curStep = 0; renderSim(0); });

    function updateCustom() {
      const cfg = {
        system: root.querySelector('#ucCustSystem').value,
        actor: root.querySelector('#ucCustActor').value,
        primary: root.querySelector('#ucCustPrimary').value,
        secondary: root.querySelector('#ucCustSecondary').value,
        relation: root.querySelector('#ucCustRel').value
      };
      root.querySelector('#ucCustomMount').innerHTML = S.useCaseCustom(cfg);
      const arrowTxt = cfg.relation === 'include'
        ? `${cfg.primary} --«include»--> ${cfg.secondary}`
        : cfg.relation === 'extend'
          ? `${cfg.secondary} --«extend»--> ${cfg.primary}`
          : `${cfg.secondary} ──▷ ${cfg.primary} (Specialization)`;
      root.querySelector('#ucBuildOutBox .out-text').textContent =
        `System: ${cfg.system}\nActor: ${cfg.actor}\nRelation: ${arrowTxt}`;
    }

    ['ucCustSystem', 'ucCustActor', 'ucCustPrimary', 'ucCustSecondary', 'ucCustRel'].forEach((id) => {
      root.querySelector('#' + id).addEventListener('input', updateCustom);
    });

    simBtn.addEventListener('click', () => {
      simBtn.classList.add('active-toggle');
      buildBtn.classList.remove('active-toggle');
      simPane.style.display = 'grid';
      buildPane.style.display = 'none';
    });
    buildBtn.addEventListener('click', () => {
      buildBtn.classList.add('active-toggle');
      simBtn.classList.remove('active-toggle');
      simPane.style.display = 'none';
      buildPane.style.display = 'grid';
      updateCustom();
    });

    renderSim(2);
  }

  /* -------------------- 02. PACKAGE LAB -------------------- */
  function renderPackageLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 PACKAGE DEPENDENCY &amp; CHANGE-IMPACT SIMULATOR (SLIDE 8)</div>
        <div class="interact-grid">
          <div>
            <div class="field-group">
              <label class="field-label" for="pkgChangedSel">Subsystem Being Modified</label>
              <select class="select-control" id="pkgChangedSel">
                <option value="AddressBookModel">AddressBookModel (Domain Core)</option>
                <option value="AddressBookControl">AddressBookControl (Controller)</option>
                <option value="AddressBookView">AddressBookView (UI Layer)</option>
              </select>
            </div>
            <div class="field-group">
              <span class="field-label">Active Dependency Edges</span>
              <div class="btn-row">
                <button class="btn-secondary btn-compact active-toggle" data-edge="viewToCtrl" type="button">View --→ Control</button>
                <button class="btn-secondary btn-compact active-toggle" data-edge="ctrlToView" type="button">Control --→ View</button>
                <button class="btn-secondary btn-compact active-toggle" data-edge="ctrlToModel" type="button">Control --→ Model</button>
                <button class="btn-secondary btn-compact active-toggle" data-edge="viewToModel" type="button">View --→ Model</button>
              </div>
            </div>
            <div class="btn-row">
              <button class="btn-primary" id="pkgSimBtn" type="button">Simulate Change Impact ▶</button>
              <button class="btn-gold" id="pkgDecoupleBtn" type="button">Remove View↔Control Cycle</button>
            </div>
            <div class="field-label">Ripple Impact Summary</div>
            ${outputBoxHtml('pkgOutBox', '')}
            <div class="field-label">Dependency Propagation Trace</div>
            <div class="step-log" id="pkgStepLog"></div>
          </div>
          <div id="pkgSvgMount"></div>
        </div>
      </div>
    `;
  }

  function bindPackageLab(root) {
    const deps = { viewToCtrl: true, ctrlToView: true, ctrlToModel: true, viewToModel: true };
    const sel = root.querySelector('#pkgChangedSel');
    const out = root.querySelector('#pkgOutBox .out-text');
    const log = root.querySelector('#pkgStepLog');
    const mount = root.querySelector('#pkgSvgMount');

    function syncEdgeButtons() {
      root.querySelectorAll('[data-edge]').forEach((b) => {
        b.classList.toggle('active-toggle', deps[b.dataset.edge]);
      });
    }

    function runImpact() {
      const target = sel.value;
      // Reverse dependency graph: if A -> B, changing B affects A
      const rev = { AddressBookView: [], AddressBookControl: [], AddressBookModel: [] };
      if (deps.viewToCtrl) rev.AddressBookControl.push('AddressBookView');
      if (deps.ctrlToView) rev.AddressBookView.push('AddressBookControl');
      if (deps.ctrlToModel) rev.AddressBookModel.push('AddressBookControl');
      if (deps.viewToModel) rev.AddressBookModel.push('AddressBookView');

      const visited = new Set([target]);
      const affected = [];
      const trace = [{ kind: 'hi', html: `Modified package: <strong>${target}</strong>` }];
      const queue = [target];
      while (queue.length) {
        const cur = queue.shift();
        for (const dep of rev[cur]) {
          trace.push({
            kind: 'ok',
            html: `${dep} <span class="step-arrow">--→</span> ${cur} : <strong>${dep}</strong> may break!`
          });
          if (!visited.has(dep)) {
            visited.add(dep);
            affected.push(dep);
            queue.push(dep);
          }
        }
      }
      if (!affected.length) {
        trace.push({ kind: 'ok', html: 'Zero incoming dependencies: change is completely isolated!' });
      }
      const hasCycle = deps.viewToCtrl && deps.ctrlToView;
      if (hasCycle) {
        trace.push({ kind: 'hi', html: '⚠ Circular dependency detected: AddressBookView ↔ AddressBookControl!' });
      }
      out.textContent =
        `Changed Subsystem: ${target}\nAffected Dependents: ${affected.length ? affected.join(', ') : 'None (Isolated)'}\nCircular Coupling: ${hasCycle ? 'YES (View ↔ Control)' : 'None (Acyclic)'}`;
      log.innerHTML = stepLogHtml(trace);
      mount.innerHTML = S.packageAddressBook(target, affected, deps);
    }

    root.querySelectorAll('[data-edge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deps[btn.dataset.edge] = !deps[btn.dataset.edge];
        syncEdgeButtons();
        runImpact();
      });
    });

    sel.addEventListener('change', runImpact);
    root.querySelector('#pkgSimBtn').addEventListener('click', runImpact);
    root.querySelector('#pkgDecoupleBtn').addEventListener('click', () => {
      deps.ctrlToView = false;
      syncEdgeButtons();
      runImpact();
    });

    runImpact();
  }

  /* -------------------- 03. CLASS LAB -------------------- */
  function renderClassLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 CLASS NOTATION &amp; AGGREGATION VS COMPOSITION WORKBENCH</div>
        <div class="interact-grid">
          <div>
            <div class="field-group">
              <label class="field-label" for="clsStageRange">Slide 10 Class Detail Level (<span id="clsStageVal">5</span> / 5)</label>
              <input type="range" id="clsStageRange" min="1" max="5" value="5" style="width:100%; accent-color: var(--crimson-light);" />
            </div>
            <div class="field-group">
              <label class="field-label" for="clsRelMode">Explore Class Diagram Concept (Slides 13–20)</label>
              <select class="select-control" id="clsRelMode">
                <option value="aggregation">Aggregation (Order ◇── Address · Slide 15–16)</option>
                <option value="composition">Composition (Building ◆── Room · Slide 17–18)</option>
                <option value="reflexive">Reflexive Association (Course · Slide 13)</option>
                <option value="direction">Directionality (Day ──▶ Note · Slide 14)</option>
                <option value="generalization">Generalization &amp; Discriminators (Animal · Slide 19)</option>
                <option value="interfaces">Interfaces &amp; Lollipop (Cashier · Slide 20)</option>
              </select>
            </div>
            <div class="btn-row">
              <button class="btn-primary" id="clsSwapAggBtn" type="button">Compare Aggregation ◇</button>
              <button class="btn-gold" id="clsSwapCompBtn" type="button">Compare Composition ◆</button>
            </div>
            <div class="field-label">UML &amp; Java Ownership Specification</div>
            ${outputBoxHtml('clsOutBox', '')}
            <div class="field-label">Heap &amp; Relationship Inspection Log</div>
            <div class="step-log" id="clsStepLog"></div>
          </div>
          <div>
            <div id="clsProgMount">${S.classProgression(5)}</div>
            <div id="clsRelMount"></div>
            <div id="clsHeapMount"></div>
          </div>
        </div>
      </div>
    `;
  }

  function bindClassLab(root) {
    const range = root.querySelector('#clsStageRange');
    const stageVal = root.querySelector('#clsStageVal');
    const relSel = root.querySelector('#clsRelMode');
    const out = root.querySelector('#clsOutBox .out-text');
    const log = root.querySelector('#clsStepLog');

    const STAGE_DESC = [
      'Stage 1: Class Name only (Rectangle)',
      'Stage 2: Name + Operations (getArea(), resize())',
      'Stage 3: Name + Attributes (height, width)',
      'Stage 4: Attributes + Operations',
      'Stage 5: Full UML Visibility (- height, - width, + getArea(): int, + resize(int,int))'
    ];

    const REL_INFO = {
      aggregation: {
        heap: 'aggregation',
        text: 'Aggregation (Order ◇*──1 Address):\n• Whole passes or shares existing Address reference.\n• Order o1 = new Order(a); Order o2 = new Order(a);',
        steps: [
          'Address a = new Address() allocated independently in main().',
          'Order o1 receives reference to a via constructor.',
          'Order o2 receives the SAME reference a (shared part!).'
        ]
      },
      composition: {
        heap: 'composition',
        text: 'Composition (Building ◆1──* Room):\n• Whole creates Room inside constructor.\n• No getter exposes Room reference -> cannot be shared.',
        steps: [
          'Building b1 = new Building() executes livingRoom = new Room().',
          'Building b2 = new Building() executes its own private new Room().',
          'No getLivingRoom() method exists — parts die with their whole.'
        ]
      },
      reflexive: {
        heap: 'aggregation',
        text: 'Reflexive Association (Course — Course):\n• Role 1: * successor — * prerequisite\n• Role 2: * — * isMutuallyExclusiveWith',
        steps: [
          'A single class associates with distinct instances of itself.',
          'Role names at each association end disambiguate direction.'
        ]
      },
      direction: {
        heap: 'aggregation',
        text: 'Unidirectional Navigability (Day 1 ───▶ * Note):\n• Day holds references to Note objects.\n• Note holds no reference back to Day.',
        steps: [
          'Default UML associations are bidirectional.',
          'Adding an open arrowhead restricts runtime object references.'
        ]
      },
      generalization: {
        heap: 'composition',
        text: 'Generalization Sets (Animal):\n• Discriminator "habitat": AquaticAnimal, LandAnimal\n• Discriminator "typeOfFood": Carnivore, Herbivore',
        steps: [
          'Implemented in Java via class Subclass extends Superclass.',
          'Discriminator labels explain why the hierarchy splits.'
        ]
      },
      interfaces: {
        heap: 'aggregation',
        text: 'Interfaces («interface» Cashier):\n• Realized by Employee (extends Person) and ATM (extends Machine).\n• Contract: withdraw(), deposit().',
        steps: [
          'Employee and ATM share no common superclass.',
          'Both realize Cashier (dashed triangle or lollipop circle).'
        ]
      }
    };

    function syncClassLab() {
      const st = Number(range.value);
      const mode = relSel.value;
      stageVal.textContent = String(st);
      root.querySelector('#clsProgMount').innerHTML = S.classProgression(st);
      root.querySelector('#clsRelMount').innerHTML = S.classRelationshipShowcase(mode);
      const info = REL_INFO[mode];
      root.querySelector('#clsHeapMount').innerHTML = S.heapOwnership(info.heap);
      out.textContent = `${STAGE_DESC[st - 1]}\n\n${info.text}`;
      log.innerHTML = stepLogHtml(info.steps.map((s, idx) => ({ kind: idx === info.steps.length - 1 ? 'hi' : 'ok', html: S.esc(s) })));
    }

    range.addEventListener('input', syncClassLab);
    relSel.addEventListener('change', syncClassLab);
    root.querySelector('#clsSwapAggBtn').addEventListener('click', () => { relSel.value = 'aggregation'; syncClassLab(); });
    root.querySelector('#clsSwapCompBtn').addEventListener('click', () => { relSel.value = 'composition'; syncClassLab(); });
    syncClassLab();
  }

  /* -------------------- 04. SEQUENCE LAB -------------------- */
  function renderSequenceLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 STEP-BY-STEP SEQUENCE MESSAGE ANIMATOR (SLIDES 23–27)</div>
        <div class="interact-grid">
          <div>
            <div class="field-group">
              <label class="field-label" for="seqScenSel">Select Sequence Scenario</label>
              <select class="select-control" id="seqScenSel">
                <option value="s23">Basic Interactions (Slides 23–24)</option>
                <option value="s25">Optional Fragment opt [hasPrerequisite] (Slide 25)</option>
                <option value="s26">Alternative Fragment [alt] (Slide 26)</option>
                <option value="s27">Iterative Loop [0..numPurchases] (Slide 27)</option>
              </select>
            </div>

            <div class="field-group" id="seqOptWrap" style="display:none;">
              <label class="field-label" for="seqHasPrereqSel">Guard Condition [hasPrerequisite]</label>
              <select class="select-control" id="seqHasPrereqSel">
                <option value="true">true — Student passed prerequisite (Execute opt block)</option>
                <option value="false">false — Prerequisite missing (Skip opt block)</option>
              </select>
            </div>

            <div class="field-group" id="seqAltWrap" style="display:none;">
              <label class="field-label" for="seqAltSel">Select Active [alt] Guard</label>
              <select class="select-control" id="seqAltSel">
                <option value="condition1">[condition1] — Send message1 &amp; message2</option>
                <option value="condition2">[condition2] — Send message3</option>
                <option value="else">[else] — Send message4</option>
              </select>
            </div>

            <div class="field-group" id="seqLoopWrap" style="display:none;">
              <label class="field-label" for="seqLoopInput">numPurchases Iterations (0..4)</label>
              <input type="number" class="input-control" id="seqLoopInput" min="0" max="4" value="2" />
            </div>

            <div class="btn-row">
              <button class="btn-primary" id="seqRunBtn" type="button">Run Trace ▶</button>
              <button class="btn-secondary" id="seqStepBtn" type="button">Step Next ⏭</button>
              <button class="btn-gold" id="seqResetBtn" type="button">Reset ↺</button>
            </div>

            <div class="field-label">Active Interaction Summary</div>
            ${outputBoxHtml('seqOutBox', '')}
            <div class="field-label">Chronological Message Execution Log</div>
            <div class="step-log" id="seqStepLog"></div>
          </div>
          <div id="seqSvgMount"></div>
        </div>
      </div>
    `;
  }

  function bindSequenceLab(root) {
    let step = 1;
    const scenSel = root.querySelector('#seqScenSel');
    const optWrap = root.querySelector('#seqOptWrap');
    const altWrap = root.querySelector('#seqAltWrap');
    const loopWrap = root.querySelector('#seqLoopWrap');
    const optSel = root.querySelector('#seqHasPrereqSel');
    const altSel = root.querySelector('#seqAltSel');
    const loopInp = root.querySelector('#seqLoopInput');
    const out = root.querySelector('#seqOutBox .out-text');
    const log = root.querySelector('#seqStepLog');
    const mount = root.querySelector('#seqSvgMount');

    function getScenarioData() {
      const s = scenSel.value;
      if (s === 's23') {
        return {
          svg: S.sequenceSlide23(step, true),
          steps: [
            ':GUI ──▶ :CourseSection : requestToRegister()',
            ':CourseSection --▶ :Registration : «create»',
            ':Registration ──▶ :Student : addToSchedule()',
            ':Registration ──▶ :CourseSection : addToRegistrationList()'
          ]
        };
      }
      if (s === 's25') {
        const ok = optSel.value === 'true';
        const steps = [
          ':GUI ──▶ :CourseSection : requestToRegister(aStudent)',
          ':CourseSection ──▶ :Course : prereq := getPrerequisite()',
          ':CourseSection ──▶ aStudent:Student : hasPrerequisite := hasPassedCourse(prereq)'
        ];
        if (ok) {
          steps.push(
            '[opt TRUE] :CourseSection --▶ :Registration : «create»',
            '[opt TRUE] :Registration ──▶ aStudent:Student : addToSchedule()',
            '[opt TRUE] :Registration ──▶ :CourseSection : addToRegistrationList()'
          );
        } else {
          steps.push('[opt FALSE] Guard failed — registration creation skipped!');
        }
        steps.push(':CourseSection --▶ :GUI : return');
        return { svg: S.sequenceSlide25(ok, step), steps };
      }
      if (s === 's26') {
        const br = altSel.value;
        const steps =
          br === 'condition1'
            ? ['Evaluate [condition1] == true', 'sender ──▶ receiver1 : message1(parameters)', 'sender ──▶ receiver2 : message2(parameters)']
            : br === 'condition2'
              ? ['[condition1] false; evaluate [condition2] == true', 'sender ──▶ receiver1 : message3(parameters)']
              : ['Both conditions false; enter [else]', 'sender ──▶ receiver2 : message4(parameters)'];
        return { svg: S.sequenceSlide26(br), steps };
      }
      const n = Math.max(0, Math.min(4, Number(loopInp.value) || 0));
      const steps = ['Actor ──▶ :Bill : computeTotal()'];
      for (let i = 1; i <= n; i++) {
        steps.push(`[loop iter ${i}/${n}] :Bill ──▶ :Purchase[${i}] : getSubtotal()`);
        steps.push(`[loop iter ${i}/${n}] :Purchase[${i}] ──▶ :Item : getUnitPrice()`);
      }
      if (n === 0) steps.push('[loop 0..0] Zero purchases — loop body skipped.');
      return { svg: S.sequenceSlide27(n, step), steps };
    }

    function renderSeq() {
      const s = scenSel.value;
      optWrap.style.display = s === 's25' ? 'block' : 'none';
      altWrap.style.display = s === 's26' ? 'block' : 'none';
      loopWrap.style.display = s === 's27' ? 'block' : 'none';
      const data = getScenarioData();
      mount.innerHTML = data.svg;
      const clamped = Math.min(step, data.steps.length);
      out.textContent = clamped ? data.steps[clamped - 1] : 'Ready to run sequence trace.';
      log.innerHTML = stepLogHtml(
        data.steps.slice(0, clamped).map((txt, i) => ({
          kind: i === clamped - 1 ? 'hi' : 'ok',
          html: S.esc(txt)
        }))
      );
    }

    scenSel.addEventListener('change', () => { step = 1; renderSeq(); });
    [optSel, altSel, loopInp].forEach((el) => el.addEventListener('change', () => { step = 99; renderSeq(); }));
    root.querySelector('#seqRunBtn').addEventListener('click', () => { step = 99; renderSeq(); });
    root.querySelector('#seqStepBtn').addEventListener('click', () => { step += 1; renderSeq(); });
    root.querySelector('#seqResetBtn').addEventListener('click', () => { step = 0; renderSeq(); });
    renderSeq();
  }

  /* -------------------- 05. STATE LAB -------------------- */
  function renderStateLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 FINITE STATE AUTOMATON SIMULATOR (SLIDES 40, 43 &amp; 44)</div>
        <div class="btn-row">
          <button class="btn-secondary active-toggle" data-st-mode="ttt" type="button">Tic-Tac-Toe (Slide 40)</button>
          <button class="btn-secondary" data-st-mode="music" type="button">entry/exit/do (Slide 43)</button>
          <button class="btn-secondary" data-st-mode="traffic" type="button">Traffic Light (Slide 44 a &amp; b)</button>
        </div>

        <div class="interact-grid">
          <div id="stControlsPane"></div>
          <div id="stSvgPane"></div>
        </div>
      </div>
    `;
  }

  function bindStateLab(root) {
    let mode = 'ttt';
    let tttBoard = Array(9).fill('');
    let tttState = 'XTurn';
    let musicState = 'Waiting';
    let tlVariant = 'b';
    let tlState = 'RedLight';
    let tlTriggered = false;
    let tlTimer = null;
    let stLogs = [];

    const ctrl = root.querySelector('#stControlsPane');
    const svgPane = root.querySelector('#stSvgPane');

    function checkWin(b) {
      const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      for (const [a, c, d] of lines) {
        if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
      }
      return b.every(Boolean) ? 'TIE' : null;
    }

    function renderStateMode() {
      if (mode === 'ttt') {
        ctrl.innerHTML = `
          <div class="field-label">Play 3×3 Board (Synced Live with UML State Diagram)</div>
          <div class="ttt-board">
            ${tttBoard.map((v, i) => `<button class="ttt-sq ${v === 'X' ? 'sq-x' : v === 'O' ? 'sq-o' : ''}" data-sq="${i}" ${v || tttState.endsWith('Win') || tttState === 'Tie' ? 'disabled' : ''} type="button">${v || '·'}</button>`).join('')}
          </div>
          <div class="btn-row"><button class="btn-gold" id="tttResetBtn" type="button">Reset Game ↺</button></div>
          ${outputBoxHtml('stOutBox', `Current Automaton State: ${tttState}`)}
          <div class="step-log" id="stStepLog">${stepLogHtml(stLogs)}</div>
        `;
        svgPane.innerHTML = S.stateTicTacToe(tttState);
        ctrl.querySelectorAll('[data-sq]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.sq);
            const mark = tttState === 'XTurn' ? 'X' : 'O';
            tttBoard[idx] = mark;
            const res = checkWin(tttBoard);
            const prev = tttState;
            tttState = res === 'X' ? 'XWin' : res === 'O' ? 'OWin' : res === 'TIE' ? 'Tie' : mark === 'X' ? 'OTurn' : 'XTurn';
            stLogs.push({ kind: res ? 'ok' : 'hi', html: `${prev} <span class="step-arrow">──[${mark} @ cell ${idx + 1}]──▶</span> ${tttState}` });
            renderStateMode();
          });
        });
        ctrl.querySelector('#tttResetBtn').addEventListener('click', () => {
          tttBoard = Array(9).fill('');
          tttState = 'XTurn';
          stLogs = [{ kind: 'hi', html: '● Start ──▶ XTurn' }];
          renderStateMode();
        });
      } else if (mode === 'music') {
        ctrl.innerHTML = `
          <div class="field-label">Trigger Slide 43 Lifecycle Events</div>
          <div class="btn-row">
            <button class="btn-secondary" id="mWaitBtn" type="button">Enter Waiting</button>
            <button class="btn-secondary" id="mPropBtn" type="button">Move to ProposeSelection</button>
            <button class="btn-primary" id="mPressBtn" type="button">press button ▶ MusicPlaying</button>
            <button class="btn-gold" id="mDoneBtn" type="button">Complete / Exit Music</button>
          </div>
          ${outputBoxHtml('stOutBox', `Active State: ${musicState}`)}
          <div class="step-log">${stepLogHtml(stLogs)}</div>
        `;
        svgPane.innerHTML = S.stateEntryExitDo(musicState);
        ctrl.querySelector('#mWaitBtn').addEventListener('click', () => {
          musicState = 'Waiting';
          stLogs.push({ kind: 'ok', html: 'Entered Waiting for User Input -> <strong>entry/ welcome</strong> executed.' });
          renderStateMode();
        });
        ctrl.querySelector('#mPropBtn').addEventListener('click', () => {
          if (musicState === 'Waiting') stLogs.push({ kind: 'hi', html: 'Exited Waiting -> <strong>exit/ thanks</strong> executed first!' });
          musicState = 'ProposeSelection';
          stLogs.push({ kind: 'ok', html: 'Now in ProposeSelection.' });
          renderStateMode();
        });
        ctrl.querySelector('#mPressBtn').addEventListener('click', () => {
          musicState = 'MusicPlaying';
          stLogs.push({ kind: 'hi', html: 'ProposeSelection ──[press button]──▶ MusicPlaying -> <strong>do / play chosen selection</strong> started.' });
          renderStateMode();
        });
        ctrl.querySelector('#mDoneBtn').addEventListener('click', () => {
          musicState = 'ProposeSelection';
          stLogs.push({ kind: 'ok', html: 'doActivity completed/aborted -> returned to ProposeSelection.' });
          renderStateMode();
        });
      } else {
        const bulb = tlState.startsWith('Red') ? 'red' : tlState.startsWith('Yellow') ? 'yellow' : 'green';
        ctrl.innerHTML = `
          <div class="field-group">
            <label class="field-label" for="tlVarSel">Traffic Light Model Variant</label>
            <select class="select-control" id="tlVarSel">
              <option value="a" ${tlVariant === 'a' ? 'selected' : ''}>Model (a): Fixed Cyclic Timers</option>
              <option value="b" ${tlVariant === 'b' ? 'selected' : ''}>Model (b): Vehicle Sensor Triggered</option>
            </select>
          </div>
          <div style="display:flex; gap:1rem; align-items:center; margin-bottom:0.85rem;">
            <div class="traffic-housing">
              <div class="tl-bulb red ${bulb === 'red' ? 'lit' : ''}"></div>
              <div class="tl-bulb yellow ${bulb === 'yellow' ? 'lit' : ''}"></div>
              <div class="tl-bulb green ${bulb === 'green' ? 'lit' : ''}"></div>
            </div>
            <div class="btn-row" style="margin-bottom:0;">
              <button class="btn-primary" id="tlNextBtn" type="button">Fire Next Transition ▶</button>
              ${tlVariant === 'b' && tlState === 'GreenLightNoTrigger' ? '<button class="btn-gold" id="tlVehBtn" type="button">Trigger vehicleWaitingToTurn</button>' : ''}
              <button class="btn-secondary" id="tlAutoBtn" type="button">${tlTimer ? 'Stop Auto ⏸' : 'Auto-Cycle ⏱'}</button>
            </div>
          </div>
          ${outputBoxHtml('stOutBox', `Model (${tlVariant}) · Active State: ${tlState}`)}
          <div class="step-log">${stepLogHtml(stLogs)}</div>
        `;
        svgPane.innerHTML = S.stateTrafficLight(tlVariant, tlState);

        function advanceTraffic(viaSensor) {
          const prev = tlState;
          if (tlVariant === 'a') {
            if (tlState === 'RedLight') { tlState = 'GreenLight'; stLogs.push({ kind: 'hi', html: `${prev} ──[after(30s)]──▶ GreenLight` }); }
            else if (tlState === 'GreenLight') { tlState = 'YellowLight'; stLogs.push({ kind: 'hi', html: `${prev} ──[after(25s)]──▶ YellowLight` }); }
            else { tlState = 'RedLight'; stLogs.push({ kind: 'ok', html: `${prev} ──[after(5s)]──▶ RedLight` }); }
          } else {
            if (tlState === 'RedLight') { tlState = 'GreenLightNoTrigger'; tlTriggered = false; stLogs.push({ kind: 'hi', html: `${prev} ──[after(30s)]──▶ GreenLightNoTrigger` }); }
            else if (tlState === 'GreenLightNoTrigger') {
              if (viaSensor || tlTimer) { tlState = 'GreenLightChangeTriggered'; tlTriggered = true; stLogs.push({ kind: 'ok', html: `${prev} ──[vehicleWaitingToTurn]──▶ GreenLightChangeTriggered` }); }
              else { stLogs.push({ kind: 'hi', html: 'Waiting in GreenLightNoTrigger until vehicleWaitingToTurn fires!' }); }
            } else if (tlState === 'GreenLightChangeTriggered') {
              tlState = 'YellowLight';
              stLogs.push({ kind: 'hi', html: `${prev} ──[after(25s since RedLight exit)]──▶ YellowLight` });
            } else {
              tlState = 'RedLight';
              stLogs.push({ kind: 'ok', html: `${prev} ──[after(5s)]──▶ RedLight` });
            }
          }
          renderStateMode();
        }

        ctrl.querySelector('#tlVarSel').addEventListener('change', (e) => {
          tlVariant = e.target.value;
          tlState = 'RedLight';
          stLogs = [{ kind: 'hi', html: `Switched to Traffic Light Model (${tlVariant}) in RedLight.` }];
          renderStateMode();
        });
        ctrl.querySelector('#tlNextBtn').addEventListener('click', () => advanceTraffic(false));
        const vb = ctrl.querySelector('#tlVehBtn');
        if (vb) vb.addEventListener('click', () => advanceTraffic(true));
        ctrl.querySelector('#tlAutoBtn').addEventListener('click', () => {
          if (tlTimer) { clearInterval(tlTimer); tlTimer = null; renderStateMode(); }
          else { tlTimer = setInterval(() => { if (mode === 'traffic' && document.body.contains(ctrl)) advanceTraffic(true); else { clearInterval(tlTimer); tlTimer = null; } }, 1300); renderStateMode(); }
        });
      }
    }

    root.querySelectorAll('[data-st-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        if (tlTimer) { clearInterval(tlTimer); tlTimer = null; }
        root.querySelectorAll('[data-st-mode]').forEach((x) => x.classList.remove('active-toggle'));
        b.classList.add('active-toggle');
        mode = b.dataset.stMode;
        stLogs = [];
        renderStateMode();
      });
    });

    stLogs = [{ kind: 'hi', html: '● Start ──▶ XTurn (Click a square to fire transitions)' }];
    renderStateMode();
  }

  /* -------------------- 06. ACTIVITY LAB -------------------- */
  function renderActivityLab() {
    return `
      <div class="card">
        <div class="card-title">🔬 CONCURRENT ACTIVITY &amp; SWIMLANE SIMULATOR (SLIDES 46–48)</div>
        <div class="interact-grid">
          <div>
            <div class="btn-row">
              <button class="btn-secondary active-toggle" id="actSwimToggle" type="button">Swimlanes ON (Slide 48)</button>
            </div>
            <div class="field-group">
              <label class="field-label" for="actPrereqSel">Thread A (Student): Prerequisites Guard</label>
              <select class="select-control" id="actPrereqSel">
                <option value="has">[hasPrereqs] — Prerequisites satisfied</option>
                <option value="perm">[doesNotHavePrereqs] + [hasPermission]</option>
                <option value="noperm">[doesNotHavePrereqs] + [noPermission] (Early End)</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="actFullSel">Thread B (CourseSection): Capacity Guard</label>
              <select class="select-control" id="actFullSel">
                <option value="notfull">[notFull] — Seat available</option>
                <option value="full">[full] — Course full (Early End)</option>
              </select>
            </div>
            <div class="btn-row">
              <button class="btn-primary" id="actRunBtn" type="button">Simulate Concurrency ▶</button>
              <button class="btn-secondary" id="actStepBtn" type="button">Step Phase ⏭</button>
              <button class="btn-gold" id="actResetBtn" type="button">Reset ↺</button>
            </div>
            <div class="field-label">Synchronization Status</div>
            ${outputBoxHtml('actOutBox', '')}
            <div class="field-label">Parallel Thread &amp; Join Barrier Trace</div>
            <div class="step-log" id="actStepLog"></div>
          </div>
          <div id="actSvgMount"></div>
        </div>
      </div>
    `;
  }

  function bindActivityLab(root) {
    let swim = true;
    let phase = 1;
    const swimBtn = root.querySelector('#actSwimToggle');
    const preSel = root.querySelector('#actPrereqSel');
    const fullSel = root.querySelector('#actFullSel');
    const out = root.querySelector('#actOutBox .out-text');
    const log = root.querySelector('#actStepLog');
    const mount = root.querySelector('#actSvgMount');

    function buildTrace() {
      const p = preSel.value;
      const f = fullSel.value;
      const frames = [
        { nodes: ['receive'], log: '[CourseSection] Receive course registration request.' },
        { nodes: ['fork', 'prereq', 'full'], log: '[FORK 1→2] Split into Thread A (Student: Check prerequisites) & Thread B (CourseSection: Verify course not full).' }
      ];
      if (p === 'perm') {
        frames.push({ nodes: ['d_prereq', 'perm', 'd_full'], log: '[Thread A] [doesNotHavePrereqs] -> Check special permission | [Thread B] checking capacity...' });
      }
      const leftOk = p !== 'noperm';
      const rightOk = f === 'notfull';
      if (leftOk && rightOk) {
        frames.push({ nodes: ['m_left', 'd_full', 'join'], log: '[JOIN N→1] Both Thread A ([hasPrereqs/hasPermission]) and Thread B ([notFull]) reached Join barrier!' });
        frames.push({ nodes: ['complete', 'end_ok'], log: '[CourseSection] Complete registration -> Terminated cleanly at ◎!' });
      } else {
        const endNodes = [];
        if (!leftOk) endNodes.push('end_perm');
        if (!rightOk) endNodes.push('end_full');
        frames.push({
          nodes: endNodes.concat(['join']),
          log: `[JOIN WAIT / EARLY EXIT] ${!leftOk ? 'Thread A ended at [noPermission]' : 'Thread A waiting at Join'}; ${!rightOk ? 'Thread B ended at [full]' : 'Thread B waiting at Join'}. Complete registration NEVER fires!`
        });
      }
      return frames;
    }

    function renderAct() {
      const frames = buildTrace();
      const idx = Math.min(phase, frames.length);
      const cur = idx > 0 ? frames[idx - 1] : { nodes: [], log: 'Ready.' };
      mount.innerHTML = S.activityCourseReg(swim, cur.nodes);
      out.textContent = cur.log;
      log.innerHTML = stepLogHtml(frames.slice(0, idx).map((fr, i) => ({
        kind: i === idx - 1 ? 'hi' : 'ok',
        html: S.esc(fr.log)
      })));
    }

    swimBtn.addEventListener('click', () => {
      swim = !swim;
      swimBtn.classList.toggle('active-toggle', swim);
      swimBtn.textContent = swim ? 'Swimlanes ON (Slide 48)' : 'Swimlanes OFF (Slide 46)';
      renderAct();
    });
    [preSel, fullSel].forEach((el) => el.addEventListener('change', () => { phase = 99; renderAct(); }));
    root.querySelector('#actRunBtn').addEventListener('click', () => { phase = 99; renderAct(); });
    root.querySelector('#actStepBtn').addEventListener('click', () => { phase += 1; renderAct(); });
    root.querySelector('#actResetBtn').addEventListener('click', () => { phase = 0; renderAct(); });
    renderAct();
  }

  window.UMLLabs = {
    render(id) {
      if (id === 'usecase') return renderUseCaseLab();
      if (id === 'package') return renderPackageLab();
      if (id === 'class') return renderClassLab();
      if (id === 'sequence') return renderSequenceLab();
      if (id === 'state') return renderStateLab();
      return renderActivityLab();
    },
    bind(id, root) {
      if (id === 'usecase') bindUseCaseLab(root);
      else if (id === 'package') bindPackageLab(root);
      else if (id === 'class') bindClassLab(root);
      else if (id === 'sequence') bindSequenceLab(root);
      else if (id === 'state') bindStateLab(root);
      else bindActivityLab(root);
    }
  };
})();
