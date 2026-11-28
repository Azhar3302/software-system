/* ==========================================================================
   Complete 48-Slide UML Modeling Curriculum, Glossary & Quiz Data
   Source: Lethbridge & Laganière (2005) — Software Modeling – UML
   ========================================================================== */

(function () {
  const S = window.UMLSvg;

  const MODULES = {
    usecase: {
      id: 'usecase',
      num: '01',
      title: 'Use Case Diagrams',
      watermark: 'UC1',
      eyebrow: 'MODULE 01 · BEHAVIORAL MODELING · SLIDES 2–6 & 29–38',
      desc: 'Model system functionality from the external user perspective — capturing actors, system boundaries, structured flow specifications, branching, loops, specializations, «include», and «extend».',
      pills: [
        { cls: 'pill-gold', text: 'Type: Requirements / Behavioral' },
        { cls: 'pill-crimson', text: 'Notation: Actors · Ovals · «include» / «extend»' },
        { cls: 'pill-green', text: 'PDF Slides: 2–6, 29–38' }
      ],
      goals: [
        'Identify external Actors, Use Cases, System Boundaries, and Communication Relationships (Mail Order System, Fig. 4.6).',
        'Write complete Use Case text specifications including ID, Actors, Preconditions, Flow of Events, and Postconditions (PayVAT, Fig. 4.8).',
        'Distinguish normal inline branching (ManageBasket UC10) from exceptional Alternative Flows (DisplayBasket UC11) and For/While loops (UC12–UC13).',
        'Apply advanced relationships cleanly: Actor/Use Case Generalization, «include», and «extend» (Open File UC1–UC5).'
      ],
      accordions: [
        {
          id: 'uc-basics',
          slide: 'Slides 2–3',
          title: 'Actors, Use Cases & System Boundary (Mail Order System)',
          body: () => `
            <h4>Core Building Blocks</h4>
            <p>A <strong>Use Case Diagram</strong> shows what services a system offers to external entities without exposing internal implementation details.</p>
            <ul>
              <li><strong>Actor:</strong> A role played by a person, organization, or external system interacting with our software (drawn as a stick figure outside the box). Example: <code>Customer</code>, <code>Shipping Company</code>, <code>Dispatcher</code>.</li>
              <li><strong>Use Case:</strong> A discrete goal-oriented service inside an oval (e.g., <code>PlaceOrder</code>, <code>CancelOrder</code>, <code>CheckOrder Status</code>, <code>Send Catalog</code>, <code>ShipProduct</code>).</li>
              <li><strong>System Boundary:</strong> A labeled rectangle enclosing all use cases inside the system (e.g., <code>Mail order system</code>).</li>
              <li><strong>Communication Relationship:</strong> Solid line connecting an actor to a use case it participates in.</li>
            </ul>
            ${S.useCaseMailOrder('')}
            <div class="remember-strip"><strong>Remember:</strong> Actors are <em>roles</em>, not individual people, and always stay <em>outside</em> the system boundary rectangle.</div>
          `
        },
        {
          id: 'uc-spec',
          slide: 'Slide 4',
          title: 'Tabular Use Case Specification (Figure 4.8: PayVAT)',
          body: () => `
            <h4>Anatomy of a Use Case Description</h4>
            <p>Ovals on a diagram only name what the system does. Every use case requires a structured specification detailing exact state before, during, and after execution:</p>
            <div class="formula">Use Case Name   → Unique identifier (e.g. UC1)
Actors          → External roles involved in the use case
Preconditions   → System state required before the use case can begin
Flow of Events  → Numbered sequence of interactions between actor &amp; system
Postconditions  → System state guaranteed once the use case completes</div>
            <table class="uc-table">
              <thead><tr><th colspan="2">Use case: PayVAT (Figure 4.8)</th></tr></thead>
              <tbody>
                <tr><td><strong>ID:</strong></td><td>UC1</td></tr>
                <tr><td><strong>Actors:</strong></td><td>Company, Government</td></tr>
                <tr><td><strong>Preconditions:</strong></td><td>1. It is the end of a business quarter.</td></tr>
                <tr><td><strong>Flow of events:</strong></td><td>1. Starts by the company at the end of a business quarter.<br>2. The system determines the amount of Value Added Tax (VAT) owed to the Government.<br>3. The system sends an electronic payment to the Government.</td></tr>
                <tr><td><strong>Postconditions:</strong></td><td>1. The Government receives the correct amount of VAT.</td></tr>
              </tbody>
            </table>
          `
        },
        {
          id: 'uc-branch',
          slide: 'Slides 5–6',
          title: 'Branching in Two Ways & Rare Loops (For / While)',
          body: () => `
            <h4>Two Ways to Model Branching (Slide 5)</h4>
            <p>Use cases support two distinct branching patterns depending on whether the decision is part of the standard task or an interruption that can occur anytime:</p>
            <div class="uc-spec-grid">
              <table class="uc-table">
                <thead><tr><th>UC10: ManageBasket (Branch in Normal Process)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Actors:</strong> Customer</td></tr>
                  <tr><td><strong>Preconditions:</strong> 1. The shopping basket contents are visible.</td></tr>
                  <tr><td><strong>Flow of events:</strong><br>1. Starts when Customer selects an item.<div class="uc-branch-highlight">2. If Customer selects "delete item"<br>&nbsp;&nbsp;2.1 System removes item.<br>3. If Customer types a new quantity<br>&nbsp;&nbsp;3.1 System updates quantity.</div></td></tr>
                  <tr><td><strong>Postconditions:</strong> 1. The basket contents have been updated.</td></tr>
                </tbody>
              </table>
              <table class="uc-table">
                <thead><tr><th>UC11: DisplayBasket (Alternative Flows)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Actors:</strong> Customer | <strong>Pre:</strong> Logged on.</td></tr>
                  <tr><td><strong>Flow:</strong> 1. Customer selects "display basket".<div class="uc-branch-highlight">2. If no items in basket → 2.1 Inform user → 2.2 Terminate.</div>3. Display product ID, name, price.</td></tr>
                  <tr><td><div class="uc-alt-highlight"><strong>Alternative flow 1:</strong> At any time Customer may leave basket screen.<br><strong>Alternative flow 2:</strong> At any time Customer may leave system.</div><strong>Post:</strong> No change in internal state.</td></tr>
                </tbody>
              </table>
            </div>
            <h4>For &amp; While Loops Within Use Cases — Rarely Used (Slide 6)</h4>
            <div class="uc-spec-grid">
              <table class="uc-table">
                <thead><tr><th>UC12: FindProduct (For / If-Else)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Preconditions:</strong> System is up and running.</td></tr>
                  <tr><td><strong>Flow:</strong> 1–4 Search criteria entered &amp; matched.<br>5. If matching products found → <strong>5.1 For each product found:</strong> display thumbnail (5.1.1), summary (5.1.2), price (5.1.3).<br>6. <strong>Else:</strong> 6.1 inform no matching products.</td></tr>
                  <tr><td><strong>Alternative flow:</strong> Customer may move to different page.<br><strong>Post:</strong> No change in internal state.</td></tr>
                </tbody>
              </table>
              <table class="uc-table">
                <thead><tr><th>UC13: ShowCompanyDetails (While)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Preconditions:</strong> System is up and running.</td></tr>
                  <tr><td><strong>Flow:</strong> 1. Selects "show company details".<br>2. System displays web page.<br><div class="uc-branch-highlight">3. <strong>While</strong> Customer is browsing details:<br>&nbsp;&nbsp;3.1 Play background music.<br>&nbsp;&nbsp;3.2 Display special offers in banner ad.</div></td></tr>
                  <tr><td><strong>Postconditions:</strong> No change in system state.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: 'uc-advanced',
          slide: 'Slides 29–38',
          title: 'Generalization, «include» & «extend» (Open File UC1–UC5)',
          body: () => `
            <h4>Advanced Use Case &amp; Actor Relationships</h4>
            <ul>
              <li><strong>Actor Generalization:</strong> <code>System Administrator</code> inherits all use cases of <code>Ordinary User</code> via a hollow-triangle arrow.</li>
              <li><strong>Use Case Specialization:</strong> <code>Open file by typing name</code> (UC2) and <code>Open file by browsing</code> (UC4) refine abstract step 3 ("The user specifies a file name") of <code>Open file</code> (UC1).</li>
              <li><strong>«extend» (Arrow from Extension → Base):</strong> <code>Attempt to open file that does not exist</code> (UC3) extends UC2 on a complex/exceptional branching flow (FileNotFound exception, continues at step 4 of UC2).</li>
              <li><strong>«include» (Arrow from Base → Included):</strong> <code>Open file by browsing</code> (UC4) includes <code>Browse for file</code> (UC5) — a reusable part of the normal flow (uses a <code>While</code> directory loop, returns to step 4 of UC4).</li>
            </ul>
            ${S.useCaseAdvanced('')}
            <div class="formula">RULE OF THUMB (SLIDE 34):
• Use «include» for a PART OF THE NORMAL FLOW that is complex OR reused in &gt;1 use case.
• Use «extend»  for a BRANCHING/OPTIONAL FLOW that is complex OR reused in &gt;1 use case.</div>
          `
        }
      ],
      analysisScenarios: [
        {
          id: 'uc-an-1',
          label: 'UC4 → UC5: "Browse for file" inside Open File by Browsing',
          kind: '«include»',
          arrow: 'Open file by browsing --«include»--> Browse for file',
          rule: 'Part of the normal flow (step 3.1) extracted because directory traversal is complex or reused across multiple use cases.'
        },
        {
          id: 'uc-an-2',
          label: 'UC3 → UC2: "Attempt to open file that does not exist"',
          kind: '«extend»',
          arrow: 'Attempt to open file that does not exist --«extend»--> Open file by typing name',
          rule: 'Exceptional / branching flow triggered only when a FileNotFound condition occurs; arrow points FROM extension TO base.'
        },
        {
          id: 'uc-an-3',
          label: 'UC2 & UC4 → UC1: Refining abstract step 3 of "Open file"',
          kind: 'Generalization (Specialization)',
          arrow: 'Open file by typing name ──▷ Open file',
          rule: 'Sub-use cases refine an abstract step of a parent use case via a solid line with a hollow triangle.'
        },
        {
          id: 'uc-an-4',
          label: 'UC10 ManageBasket: Delete item vs Update quantity',
          kind: 'Inline Branch (Normal Flow)',
          arrow: 'Step 2 (If delete) / Step 3 (If new quantity) inside UC10',
          rule: 'Simple inline conditional choices in the standard workflow stay inside the main Flow of Events rather than spinning off a new use case.'
        },
        {
          id: 'uc-an-5',
          label: 'UC11 DisplayBasket: Leaving screen or logging out anytime',
          kind: 'Alternative Flow',
          arrow: 'Alternative Flow 1 / 2 section in UC11',
          rule: 'User-initiated interruptions that can happen at any point during execution are documented in Alternative Flows.'
        }
      ],
      quiz: [
        {
          q: 'In Slide 34 (Open File), which direction does the «extend» dashed arrow point?',
          opts: [
            'From the base use case (Open file by typing name) to the extension (UC3)',
            'From the extension (Attempt to open file that does not exist) to the base use case (UC2)',
            'Bidirectionally with solid lines',
            'Only from an Actor to a Use Case'
          ],
          ans: 1,
          exp: '«extend» points FROM the extension use case TO the base use case being extended, whereas «include» points FROM the base use case TO the included sub-use case.'
        },
        {
          q: 'Which statement best distinguishes «include» from «extend» according to Slide 34?',
          opts: [
            '«include» models a reusable/complex part of the normal flow; «extend» models a reusable/complex branching or exceptional flow.',
            '«include» is optional, while «extend» is mandatory on every execution.',
            '«include» uses hollow triangles; «extend» uses filled diamonds.',
            'They are identical synonyms in UML.'
          ],
          ans: 0,
          exp: 'Slide 34 states: «include» describes a part of the normal flow, whereas «extend» describes a branching flow that is complex or shared.'
        },
        {
          q: 'In UC10 (ManageBasket) vs UC11 (DisplayBasket), what characterizes an Alternative Flow?',
          opts: [
            'It always executes before Preconditions are checked.',
            'It is a branch that can happen sometime during the normal process (e.g., exceptional or user-exit cases).',
            'It requires a Java constructor.',
            'It replaces the System Boundary rectangle.'
          ],
          ans: 1,
          exp: 'Slide 5 contrasts normal-process inline "If" branches (UC10) against Alternative Flows that can occur anytime during normal execution (UC11).'
        }
      ]
    },

    package: {
      id: 'package',
      num: '02',
      title: 'Package Diagrams',
      watermark: '«pkg»',
      eyebrow: 'MODULE 02 · STRUCTURAL ARCHITECTURE · SLIDES 7–8',
      desc: 'Organize classes and subsystems into logical namespaces and analyze architectural dependencies to predict change propagation across your codebase.',
      pills: [
        { cls: 'pill-gold', text: 'Type: Architectural / Structural' },
        { cls: 'pill-crimson', text: 'Notation: Folder Tab · «subsystem» · Dependency --→' },
        { cls: 'pill-green', text: 'PDF Slides: 7–8' }
      ],
      goals: [
        'Explain how UML packages logically group model elements such as classes and sub-packages.',
        'Read and draw «subsystem» package stereotypes (AddressBookView, AddressBookControl, AddressBookModel).',
        'Interpret dashed dependency arrows (A --→ B): A relies on B, so changing B may break or affect A.',
        'Detect circular dependencies (e.g., View ↔ Control) and evaluate architectural ripple effects.'
      ],
      accordions: [
        {
          id: 'pkg-core',
          slide: 'Slides 7–8',
          title: 'Logical Grouping & Subsystem Dependencies (AddressBook MVC)',
          body: () => `
            <h4>What Packages Represent</h4>
            <p><strong>Packages</strong> logically group other UML elements (packages, classes, interfaces, use cases) into clean architectural layers, shown as tabbed folders.</p>
            <div class="formula">A ────────▶ B   (Dashed Dependency Arrow)
1. Package A is based on functionality provided by Package B.
2. Therefore, changing Package B may affect Package A!</div>
            ${S.packageAddressBook('', [], null)}
            <h4>Analyzing the AddressBook Architecture (Slide 8)</h4>
            <ul>
              <li><code>«subsystem» AddressBookView</code> depends on both <code>AddressBookControl</code> and <code>AddressBookModel</code>.</li>
              <li><code>«subsystem» AddressBookControl</code> depends on <code>AddressBookModel</code> AND also back on <code>AddressBookView</code> (creating a mutual/cyclic dependency between View and Control!).</li>
              <li><code>«subsystem» AddressBookModel</code> has <strong>zero outgoing dependencies</strong> — it is the stable core domain layer, though changing it can ripple into both Control and View.</li>
            </ul>
            <div class="remember-strip"><strong>Remember:</strong> Follow dependency arrows <em>backward</em> from a changed module to find every client package that might break!</div>
          `
        },
        {
          id: 'pkg-coupling',
          slide: 'Slide 8',
          title: 'Change Propagation & Acyclic Architectural Principles',
          body: () => `
            <h4>Why Dependency Direction Matters in Java &amp; OOSE</h4>
            <p>In Java, a package dependency corresponds directly to <code>import</code> statements and class references across package boundaries.</p>
            <div class="callout-warn">
              <strong>Cyclic Dependency Alert:</strong> Notice in Slide 8 that <code>AddressBookView --→ AddressBookControl</code> AND <code>AddressBookControl --→ AddressBookView</code>. When two packages depend on each other, neither can be compiled, tested, or modified independently!
            </div>
            <div class="callout-good">
              <strong>Model Stability:</strong> Because <code>AddressBookModel</code> depends on neither View nor Control, it is maximally reusable—for instance, you could attach a CLI, REST API, or mobile UI without touching the Model layer.
            </div>
          `
        }
      ],
      quiz: [
        {
          q: 'If Package A has a dashed dependency arrow pointing to Package B (A --→ B), what does Slide 8 say happens when B changes?',
          opts: [
            'Changing A breaks B, while B never affects A.',
            'A is based on B’s functionality, so changing B may affect A.',
            'B automatically inherits all private methods of A.',
            'Both packages become compositions.'
          ],
          ans: 1,
          exp: 'Slide 8 explicitly states: "A dependency from A to B means that A is based on functionality provided by B. It also means that changing B may affect A."'
        },
        {
          q: 'In the Slide 8 AddressBook diagram, which subsystem is completely free of outgoing dependencies?',
          opts: [
            'AddressBookView',
            'AddressBookControl',
            'AddressBookModel',
            'All three have outgoing dependencies'
          ],
          ans: 2,
          exp: 'Both View and Control depend on AddressBookModel, whereas AddressBookModel has no outgoing dashed dependency arrows.'
        }
      ]
    },

    class: {
      id: 'class',
      num: '03',
      title: 'Class Diagrams',
      watermark: '1..*',
      eyebrow: 'MODULE 03 · STATIC STRUCTURE · SLIDES 9–20',
      desc: 'Define the static blueprint of an object-oriented system: class compartments, visibility, associations, multiplicity, roles, reflexive links, aggregation vs. composition in Java, generalization, and interfaces.',
      pills: [
        { cls: 'pill-gold', text: 'Type: Static Structural' },
        { cls: 'pill-crimson', text: 'Notation: Classes · ◇ Aggregation · ◆ Composition · ▷' },
        { cls: 'pill-green', text: 'PDF Slides: 1, 9–20' }
      ],
      goals: [
        'Format UML class compartments with visibility (- private, + public) and method signatures.',
        'Specify association multiplicity (*, 1, 1..*, 0..1, 0,3..8), association names, roles, directionality, and reflexive associations.',
        'Differentiate Aggregation (hollow diamond, shared parts — Order/Address) from Composition (filled diamond, exclusive lifetime — Building/Room) directly in Java code.',
        'Model Generalization sets with discriminators (Animal) and Interfaces with dashed realization or lollipop notation (Cashier).'
      ],
      accordions: [
        {
          id: 'cls-intro',
          slide: 'Slide 1 & 10',
          title: 'From "Thing" Anti-Pattern to Proper UML Class Notation',
          body: () => `
            <h4>Why Specificity Beats the "Thing" Anti-Pattern (Slide 1)</h4>
            <p>Slide 1 opens with a Geek &amp; Poke comic illustrating the worst possible class diagram: a single class <code>Thing</code> connected to itself (<code>*</code> to <code>*</code>) labeled <em>"has something to do with"</em>. Good modeling replaces vague blobs with well-typed classes, attributes, operations, and exact multiplicities.</p>
            ${S.thingAntiPattern()}
            <h4>5 Progressive Forms of a Class Box (Slide 10)</h4>
            <p>Depending on modeling detail, a UML class box can suppress or display compartments, visibility symbols (<code>-</code> private, <code>+</code> public), types, and parameters:</p>
            <div class="formula">operationName(parameterName: parameterType ...): returnType</div>
            ${S.classProgression(5)}
          `
        },
        {
          id: 'cls-assoc',
          slide: 'Slides 11–14',
          title: 'Associations, Multiplicity, Labels, Reflexive & Directionality',
          body: () => `
            <h4>Associations &amp; Multiplicity (Slide 11)</h4>
            <p>An <strong>association</strong> shows how instances (objects) of two classes relate or collaborate (implemented via fields, created objects, or method parameters). Multiplicity ranges appear at each end: <code>1</code> (exactly one), <code>*</code> (0 or more), <code>1..*</code> (1 or more), <code>0..1</code> (optional), or specific bounds like <code>0,3..8</code>.</p>
            <h4>Labelling Associations &amp; Roles (Slide 12)</h4>
            <p>Association names sit in the <strong>middle</strong> (e.g., <code>worksFor</code>, <code>allocatedTo ▶</code>), while <strong>role names</strong> sit near the class ends (e.g., <code>supervisor</code> near <code>Manager</code>, <code>boardMember</code> near <code>Person</code>).</p>
            ${S.classAssociations(true)}
            <h4>Reflexive Associations (Slide 13) &amp; Directionality (Slide 14)</h4>
            <p>A class can associate with itself using distinct roles (<code>Course</code> with <code>successor</code>/<code>prerequisite</code> and <code>isMutuallyExclusiveWith</code>). By default associations are <em>bi-directional</em>; adding an arrowhead limits navigation (<code>Day 1 ───▶ * Note</code>).</p>
            ${S.classRelationshipShowcase('reflexive')}
            ${S.classRelationshipShowcase('direction')}
          `
        },
        {
          id: 'cls-agg-comp',
          slide: 'Slides 15–18',
          title: 'Aggregation vs. Composition (with Java Implementations)',
          body: () => `
            <h4>Aggregation — Hollow Diamond ◇ (Slides 15–16)</h4>
            <p>Represents a <strong>part-whole</strong> (<code>isPartOf</code>) relationship where the whole is the <em>assembly/aggregate</em> and <strong>parts may be shared</strong> among different wholes (e.g., <code>Order ◇*──1 Address</code> and <code>Company ◇*──1 Address</code>).</p>
            ${S.classRelationshipShowcase('aggregation')}
            <div class="code-well"><span class="code-kw">class</span> Order {
    <span class="code-kw">private</span> Address addr;
    <span class="code-kw">public</span> Order(Address a) { addr = a; }
}
main() {
    Address a = <span class="code-kw">new</span> Address();
    <span class="code-comment">// two orders with a shared address</span>
    Order o1 = <span class="code-kw">new</span> Order(a);
    Order o2 = <span class="code-kw">new</span> Order(a);
}</div>
            <h4>Composition — Filled Diamond ◆ (Slides 17–18)</h4>
            <p>A <strong>strong aggregation</strong> where <strong>parts CANNOT be shared</strong> among different assemblies (<code>Building ◆1──* Room</code>).</p>
            <div class="formula">HOW CAN WE TELL IF NOT SHARED? (SLIDE 17)
1. The "parts" objects are CREATED by the "whole" (inside its constructor/methods).
2. The "whole" DOES NOT provide ways (e.g. getters) for leaking references to the "parts".</div>
            ${S.classRelationshipShowcase('composition')}
            <div class="code-well"><span class="code-kw">class</span> Building {
    <span class="code-kw">private</span> Room livingRoom;
    <span class="code-kw">public</span> Building() {
        <span class="code-comment">// creates its own rooms</span>
        livingRoom = <span class="code-kw">new</span> Room();
    }
    <span class="code-comment">// buildings cant share references to the same rooms via getters/setters</span>
}
main() {
    <span class="code-comment">// Buildings can not have common rooms</span>
    Building b1 = <span class="code-kw">new</span> Building();
    Building b2 = <span class="code-kw">new</span> Building();
}</div>
          `
        },
        {
          id: 'cls-gen-iface',
          slide: 'Slides 19–20',
          title: 'Generalization Sets (Discriminators) & Interfaces',
          body: () => `
            <h4>Generalization &amp; Discriminators (Slide 19)</h4>
            <p>Specializing a superclass into subclasses (implemented in Java via <code>extends</code> / inheritance). A <strong>generalization set</strong> groups subclasses under one criterion called the <strong>discriminator</strong> (e.g., <code>Animal</code> partitioned by <code>habitat</code> into <code>AquaticAnimal</code>/<code>LandAnimal</code>, and by <code>typeOfFood</code> into <code>Carnivore</code>/<code>Herbivore</code>).</p>
            ${S.classRelationshipShowcase('generalization')}
            <h4>Interfaces &amp; Lollipop Notation (Slide 20)</h4>
            <p>An <strong>interface</strong> specifies a portion of the visible behavior (a contract) across unrelated classes. Conceptually <code>Employee</code> (a <code>Person</code>) and <code>ATM</code> (a <code>Machine</code>) belong to completely separate hierarchies, yet both realize <code>«interface» Cashier</code> (<code>withdraw</code>, <code>deposit</code>).</p>
            ${S.classRelationshipShowcase('interfaces')}
          `
        }
      ],
      quiz: [
        {
          q: 'According to Slide 17, how do you verify in Java that a part-whole relation is Composition rather than Aggregation?',
          opts: [
            'The whole receives the part via constructor injection and exposes a public getter.',
            'The whole creates the part instances itself and provides no getters/setters to expose references to them.',
            'The part class uses static variables only.',
            'Composition always uses 0..1 multiplicity on both ends.'
          ],
          ans: 1,
          exp: 'Slide 17 states: the "parts" objects are created by the "whole", and the "whole" does not provide ways (e.g. getters) for getting references to the "parts".'
        },
        {
          q: 'In Slide 19, what does the label next to the inheritance triangle (such as "habitat" or "typeOfFood") represent?',
          opts: [
            'Multiplicity',
            'Stereotype',
            'Discriminator (the criterion used in the specialization)',
            'Navigation direction'
          ],
          ans: 2,
          exp: 'A generalization set is labeled with a discriminator describing the criterion used to specialize the superclass.'
        },
        {
          q: 'Why do Employee and ATM both implement the Cashier interface in Slide 20?',
          opts: [
            'Because ATM inherits from Person.',
            'Because conceptually unrelated classes (machines vs. people) can fulfill the same behavioral contract (withdraw, deposit).',
            'Because interfaces store private database fields.',
            'Because Java forbids single inheritance.'
          ],
          ans: 1,
          exp: 'Interfaces express shared visible contracts across otherwise unrelated class hierarchies.'
        }
      ]
    },

    sequence: {
      id: 'sequence',
      num: '04',
      title: 'Sequence Diagrams',
      watermark: 'opt[]',
      eyebrow: 'MODULE 04 · INTERACTION & COLLABORATION · SLIDES 21–27',
      desc: 'Trace time-ordered message exchanges among collaborating objects — lifelines, activation boxes, object creation, class-consistency checks, and [opt], [alt], and [loop] combined fragments.',
      pills: [
        { cls: 'pill-gold', text: 'Type: Interaction / Behavioral' },
        { cls: 'pill-crimson', text: 'Notation: Lifelines · Activation · [opt] · [alt] · [loop]' },
        { cls: 'pill-green', text: 'PDF Slides: 21–27' }
      ],
      goals: [
        'Understand why static Class Diagrams require Sequence Diagrams to show how objects collaborate over time (Slide 22).',
        'Read object lifelines, activation rectangles (method execution), synchronous calls, and dashed «create» arrows (Slide 23).',
        'Answer Slide 24’s challenge: audit a Sequence Diagram for consistency with its Class Diagram.',
        'Construct conditional and iterative flows using opt, alt, and loop combined fragments (Slides 25–27).'
      ],
      accordions: [
        {
          id: 'seq-basic',
          slide: 'Slides 22–24',
          title: 'From Class Collaboration to Basic Interactions & Slide 24 Challenge',
          body: () => `
            <h4>Why Sequence Diagrams Are Needed (Slide 22)</h4>
            <p><em>"A class diagram does not tell us how do the class objects collaborate to realize a particular functionality / use case."</em></p>
            ${S.classRelationshipShowcase('courseReg')}
            <h4>Basic Interactions &amp; Activation Rectangles (Slide 23)</h4>
            <ul>
              <li><strong>Vertical Dashed Line (Lifeline):</strong> Existence of an object instance (e.g., <code>:GUI</code>, <code>:CourseSection</code>, <code>:Registration</code>, <code>:Student</code>) over downward-flowing time.</li>
              <li><strong>Rectangle (Activation Box):</strong> Represents active execution of a method (e.g., <code>create</code>, <code>addToSchedule</code>, and <code>addToRegistrationList</code> all happen <em>during</em> execution of <code>requestToRegister()</code>).</li>
            </ul>
            ${S.sequenceSlide23(0, true)}
            <div class="callout-warn">
              <strong>Slide 24 Challenge ("Is it correct with respect to the class diagram???"):</strong><br>
              Look closely at Slide 22 vs. Slide 23: (1) <code>requestToRegister()</code> never passes <code>aStudent</code> or checks prerequisites via <code>Course.getPrerequisite()</code> / <code>Student.hasPassedCourse()</code>! (2) Notice <code>Registration</code> acts as the association bridge between <code>CourseSection</code> and <code>Student</code>. Slide 25 fixes this!
            </div>
          `
        },
        {
          id: 'seq-opt-alt',
          slide: 'Slides 25–26',
          title: 'Combined Fragments: [opt] Optional & [alt] Alternative Branches',
          body: () => `
            <h4>Optional Interaction: opt [hasPrerequisite] (Slide 25)</h4>
            <p>First, <code>:CourseSection</code> fetches <code>prereq := getPrerequisite</code> from <code>:Course</code>, then checks <code>hasPrerequisite := hasPassedCourse(prereq)</code> on <code>aStudent: Student</code>. Only inside the <code>opt [hasPrerequisite]</code> frame does it create <code>:Registration</code> and update schedule &amp; list!</p>
            ${S.sequenceSlide25(true, 0)}
            <h4>Mutually Exclusive Alternatives: [alt] Construct (Slide 26)</h4>
            <p>Use an <code>[alt]</code> frame divided by horizontal dashed lines to show multi-way <code>if / else if / else</code> message flows (<code>[condition1]</code>, <code>[condition2]</code>, <code>[else]</code>).</p>
            ${S.sequenceSlide26('condition1')}
          `
        },
        {
          id: 'seq-loop',
          slide: 'Slide 27',
          title: 'Iterative Interactions: loop 0..numPurchases (Bill → Purchase → Item)',
          body: () => `
            <h4>Repeating Message Sequences (Slide 27)</h4>
            <p>When an object has multiplicity <code>1..*</code> or <code>*</code> (<code>Bill 1──* Purchase *──1 Item</code>), a <code>loop [guard]</code> frame wraps the repeated interaction. On <code>computeTotal</code>, <code>:Bill</code> loops <code>0..numPurchases</code> calling <code>getSubtotal</code> on each <code>:Purchase</code>, which retrieves <code>getUnitPrice</code> from its <code>:Item</code>.</p>
            ${S.sequenceSlide27('numPurchases', 0)}
          `
        }
      ],
      quiz: [
        {
          q: 'What does the thin vertical rectangle drawn over an object’s lifeline represent in Slide 23?',
          opts: [
            'A package boundary',
            'The duration of method execution (activation) on that object',
            'A private static attribute',
            'Garbage collection of the object'
          ],
          ans: 1,
          exp: 'Slide 23 explicitly annotates the vertical box on the lifeline: "Rectangle represents the method execution".'
        },
        {
          q: 'In Slide 25, what happens when hasPrerequisite evaluates to false?',
          opts: [
            'The Registration object is still created first, then deleted.',
            'The entire opt [hasPrerequisite] block is skipped — no Registration, addToSchedule, or addToRegistrationList occurs.',
            'It enters an infinite loop.',
            'Course calls GUI directly.'
          ],
          ans: 1,
          exp: 'An opt (optional) combined fragment executes its inner messages if and only if its guard condition [hasPrerequisite] is true.'
        },
        {
          q: 'Which combined fragment represents multi-branch if / else if / else behavior across lifelines?',
          opts: ['opt', 'loop', 'alt', 'fork'],
          ans: 2,
          exp: 'Slide 26 demonstrates the [alt] construct with dashed compartments for [condition1], [condition2], and [else].'
        }
      ]
    },

    state: {
      id: 'state',
      num: '05',
      title: 'State Diagrams',
      watermark: '●→◎',
      eyebrow: 'MODULE 05 · FINITE AUTOMATA & LIFECYCLE · SLIDES 39–44',
      desc: 'Model event-driven object lifecycles and requirements-level automata using states, start/end markers, guarded transitions, entry/exit/do activities, and time-out triggers.',
      pills: [
        { cls: 'pill-gold', text: 'Type: Behavioral Automaton' },
        { cls: 'pill-crimson', text: 'Syntax: [trigger] [guard] / [action]' },
        { cls: 'pill-green', text: 'PDF Slides: 39–44' }
      ],
      goals: [
        'Model requirements-level and class-level automata with states (rounded rectangles), start circles (●), and end states (◎).',
        'Parse and write UML transition labels using [trigger] [guard] / [action].',
        'Distinguish entry/ (on arrival), exit/ (on departure), and doActivity / do / (continuous while in state).',
        'Contrast fixed time-out transitions (Traffic Light a) with event-plus-relative-timer logic (Traffic Light b).'
      ],
      accordions: [
        {
          id: 'st-basics',
          slide: 'Slides 40–41',
          title: 'States, Start/End Nodes & Tic-Tac-Toe Automaton',
          body: () => `
            <h4>States &amp; Special States (Slide 41)</h4>
            <ul>
              <li>At any given point in time, the system/object is in <strong>one</strong> active state.</li>
              <li><strong>State:</strong> Rounded rectangle containing the state name (e.g., <code>XTurn</code>, <code>OTurn</code>).</li>
              <li><strong>Start State ●:</strong> Solid black circle pointing to the initial state (<code>● → XTurn</code>).</li>
              <li><strong>End State ◎:</strong> Black circle surrounded by a ring (<code>XWin</code>, <code>Tie</code>, <code>OWin</code>).</li>
            </ul>
            ${S.stateTicTacToe('XTurn')}
          `
        },
        {
          id: 'st-trans',
          slide: 'Slides 42–43',
          title: 'Transitions, Guards, Actions & entry/exit/doActivity',
          body: () => `
            <h4>Transition Syntax (Slide 42)</h4>
            <p>A transition is an <em>instantaneous</em> change of state in response to an event:</p>
            <div class="formula">[trigger] [guard] / [action]
• trigger : Signal, event, condition change, or passage of time causing transition
• guard   : Boolean condition [in brackets] that must be true to fire
• action  : Operation invoked directly on the object as a result of transition</div>
            <h4>State Behaviors: entry/, exit/, and doActivity (Slide 43)</h4>
            <ul>
              <li><code>entry/</code> — Executed whenever the state is entered.</li>
              <li><code>exit/</code> — Executed whenever the state is exited.</li>
              <li><code>do /</code> (<code>doActivity</code>) — Starts executing <em>after</em> <code>entry/</code> finishes, and runs until completion or until the state is exited.</li>
            </ul>
            ${S.stateEntryExitDo('MusicPlaying')}
          `
        },
        {
          id: 'st-timers',
          slide: 'Slide 44',
          title: 'Time-Outs & Conditions: Traffic Light Control (a) & (b)',
          body: () => `
            <h4>Fixed Cycle (a) vs. Sensor-Triggered Cycle (b)</h4>
            <p>In <strong>Model (a)</strong>, transitions depend purely on elapsed time (<code>after(30s)</code>, <code>after(25s)</code>, <code>after(5s)</code>). In <strong>Model (b)</strong>, green stays in <code>GreenLightNoTrigger</code> indefinitely until <code>vehicleWaitingToTurn</code> fires, then waits <code>after(25s since exit from state RedLight)</code> so minimum green duration is always respected!</p>
            ${S.stateTrafficLight('a', 'GreenLight')}
            ${S.stateTrafficLight('b', 'GreenLightChangeTriggered')}
          `
        }
      ],
      quiz: [
        {
          q: 'In Slide 43, if a state defines both entry/ and do/ behaviors, in what order do they run?',
          opts: [
            'do/ completes before entry/ runs.',
            'entry/ runs first upon entering the state; do/ commences only after entry/ finishes.',
            'exit/ runs before entry/ when entering.',
            'They never appear in the same state.'
          ],
          ans: 1,
          exp: 'Slide 43 specifies that doActivity commences execution when the state is entered, "but only after the state entry behavior has completed".'
        },
        {
          q: 'What are the three components of a UML transition label in Slide 42?',
          opts: [
            '[actor] [precondition] / [postcondition]',
            '[trigger] [guard] / [action]',
            '[class] [multiplicity] / [package]',
            '[fork] [join] / [swimlane]'
          ],
          ans: 1,
          exp: 'Transitions follow [trigger] [guard] / [action].'
        },
        {
          q: 'Why does Traffic Light (b) write "after(25s since exit from state RedLight)" instead of "after(25s)"?',
          opts: [
            'To guarantee Green stays lit at least 25s total even if vehicleWaitingToTurn arrives immediately after Red exits.',
            'Because YellowLight cannot have an after(5s) transition.',
            'To bypass the start circle.',
            'Because UML forbids plain after(25s) labels.'
          ],
          ans: 0,
          exp: 'Measuring from exit of RedLight enforces a minimum 25-second green phase regardless of when the waiting vehicle sensor triggers.'
        }
      ]
    },

    activity: {
      id: 'activity',
      num: '06',
      title: 'Activity Diagrams',
      watermark: '⑂',
      eyebrow: 'MODULE 06 · WORKFLOW & CONCURRENCY · SLIDES 45–48',
      desc: 'Model algorithmic workflows, decision branches, parallel execution threads (fork, join, rendezvous), and multi-class responsibility partitions using Swimlanes.',
      pills: [
        { cls: 'pill-gold', text: 'Type: Behavioral / Workflow' },
        { cls: 'pill-crimson', text: 'Notation: Fork · Join · Rendezvous · Swimlanes' },
        { cls: 'pill-green', text: 'PDF Slides: 45–48' }
      ],
      goals: [
        'Distinguish Activity Diagrams (process/algorithm & concurrency focus) from State Diagrams (object event lifecycle).',
        'Trace decision diamonds, guard labels, merge diamonds, and alternative early terminal nodes (Slide 46).',
        'Differentiate Fork (1→N), Join (N→1 synchronization wait), and Rendezvous (N→M) concurrency bars (Slide 47).',
        'Partition responsibilities across collaborating classes using Swimlanes (Student | CourseSection, Slide 48).'
      ],
      accordions: [
        {
          id: 'act-flow',
          slide: 'Slides 45–46',
          title: 'Process Modeling & Course Registration Concurrency',
          body: () => `
            <h4>Strength in Concurrent Activities (Slide 46)</h4>
            <p>An activity diagram models step-by-step processes and excels at <strong>concurrent activities</strong>. After <code>Receive course registration request</code>, execution forks into two parallel branches: checking prerequisites (with optional special permission fallback) and verifying the course isn’t full.</p>
            ${S.activityCourseReg(false, [])}
          `
        },
        {
          id: 'act-sync',
          slide: 'Slide 47',
          title: 'Representing Concurrency: Fork, Join & Rendezvous',
          body: () => `
            <h4>Synchronization Semantics (Slide 47)</h4>
            <ul>
              <li><strong>Fork:</strong> <em>One</em> incoming transition and <em>multiple</em> outgoing transitions — splits execution into concurrent threads.</li>
              <li><strong>Join:</strong> <em>Multiple</em> incoming transitions and <em>one</em> outgoing transition — fires only when ALL incoming threads arrive. If one finishes early, a <strong>wait condition</strong> occurs at the join!</li>
              <li><strong>Rendezvous:</strong> <em>Multiple</em> incoming and <em>multiple</em> outgoing transitions — waits for all incoming threads, then all outgoing transitions may proceed.</li>
            </ul>
            ${S.activityConcurrency()}
          `
        },
        {
          id: 'act-swimlanes',
          slide: 'Slide 48',
          title: 'Swimlanes: Partitioning Activities Across Classes',
          body: () => `
            <h4>Class-Partitioned Workflows (Slide 48)</h4>
            <p>Activity diagrams often involve objects of several classes. Vertical columns called <strong>swimlanes</strong> explicitly assign each activity to its responsible class: <code>Student</code> owns <code>Check prerequisites</code> and <code>Check special permission</code>, while <code>CourseSection</code> owns <code>Receive course registration request</code>, <code>Verify course not full</code>, and <code>Complete registration</code>.</p>
            ${S.activityCourseReg(true, [])}
          `
        }
      ],
      quiz: [
        {
          q: 'In Slide 47, what happens at a Join bar if one incoming thread arrives before the other?',
          opts: [
            'The outgoing transition fires immediately twice.',
            'A wait condition occurs at the join until all incoming transitions have occurred.',
            'The early thread cancels the other thread.',
            'The diagram converts into a Package diagram.'
          ],
          ans: 1,
          exp: 'Slide 47 explicitly notes: "If one incoming transition occurs, a wait condition occurs at the join until the other transitions occur."'
        },
        {
          q: 'How does a Rendezvous differ from a Join in Slide 47?',
          opts: [
            'A Join has 1 outgoing transition, whereas a Rendezvous has multiple incoming AND multiple outgoing transitions.',
            'A Rendezvous has no synchronization barrier.',
            'A Join splits 1 thread into 2 threads.',
            'Rendezvous is only used in Class diagrams.'
          ],
          ans: 0,
          exp: 'Fork is 1→N, Join is N→1, and Rendezvous is N→M (multiple incoming and multiple outgoing).'
        },
        {
          q: 'In Slide 48 (Swimlanes), which class is responsible for "Verify course not full" and "Complete registration"?',
          opts: [
            'Student',
            'CourseSection',
            'Registration',
            'Administrator'
          ],
          ans: 1,
          exp: 'In Slide 48, Receive request, Verify course not full, and Complete registration lie in the CourseSection swimlane; prerequisite/permission checks lie in Student.'
        }
      ]
    }
  };

  const GLOSSARY = [
    { term: 'Actor', mod: 'Use Case', def: 'An external role (person, organization, device, or external system) that interacts with the system outside the system boundary (Slide 3).' },
    { term: 'Use Case', mod: 'Use Case', def: 'A goal-oriented unit of functionality the system delivers to actors, depicted as an oval inside the system boundary (Slide 3).' },
    { term: 'System Boundary', mod: 'Use Case', def: 'A labeled rectangle separating internal system use cases from external actors (Slide 3).' },
    { term: 'Preconditions & Postconditions', mod: 'Use Case', def: 'System states required before a use case can begin and guaranteed once it completes (Slide 4).' },
    { term: 'Alternative Flow', mod: 'Use Case', def: 'A branch that can happen at any time or for exceptional cases during a use case without cluttering the normal flow (Slide 5).' },
    { term: 'Generalization (Use Case & Actor)', mod: 'Use Case', def: 'Inheritance where a specialized actor or use case refines abstract steps of its parent (Slides 30–33).' },
    { term: '«include»', mod: 'Use Case', def: 'Dashed arrow from base use case to an extracted reusable/complex part of the normal flow (Slides 34, 37–38).' },
    { term: '«extend»', mod: 'Use Case', def: 'Dashed arrow from an extension use case to a base use case modeling an optional or exceptional branch (Slides 34–36).' },
    { term: 'Package / «subsystem»', mod: 'Package', def: 'A tabbed folder container logically grouping classes, packages, or subsystems (Slide 8).' },
    { term: 'Dependency (A --→ B)', mod: 'Package', def: 'Dashed arrow meaning A relies on functionality provided by B; changing B may impact A (Slide 8).' },
    { term: 'Class Compartments', mod: 'Class', def: 'Three-part box showing Class Name, Attributes (- private, + public), and Operations (Slide 10).' },
    { term: 'Association & Multiplicity', mod: 'Class', def: 'Structural link showing how instances collaborate, annotated at each end with counts like 1, *, 1..*, 0..1, or 0,3..8 (Slide 11).' },
    { term: 'Role Name', mod: 'Class', def: 'Label near the end of an association clarifying the part a class plays (e.g., supervisor, boardMember) (Slide 12).' },
    { term: 'Reflexive Association', mod: 'Class', def: 'An association connecting a class to itself with distinct roles such as prerequisite and successor on Course (Slide 13).' },
    { term: 'Directionality (Navigability)', mod: 'Class', def: 'Arrowhead restricting an association to one-way navigation (e.g., Day 1 ───▶ * Note) (Slide 14).' },
    { term: 'Aggregation (◇)', mod: 'Class', def: 'Hollow-diamond part-whole association ("isPartOf") where parts may be shared among wholes (Slides 15–16).' },
    { term: 'Composition (◆)', mod: 'Class', def: 'Filled-diamond strong aggregation where parts are created by the whole and cannot be shared or exposed via getters (Slides 17–18).' },
    { term: 'Discriminator', mod: 'Class', def: 'Label on a generalization set indicating the specialization criterion, such as habitat or typeOfFood (Slide 19).' },
    { term: 'Interface & Lollipop', mod: 'Class', def: 'A visible behavioral contract realized across unrelated classes (e.g. Employee and ATM implementing Cashier) (Slide 20).' },
    { term: 'Lifeline & Activation Box', mod: 'Sequence', def: 'Vertical dashed time line for an object instance, with a narrow rectangle indicating active method execution (Slide 23).' },
    { term: 'Combined Fragment (opt / alt / loop)', mod: 'Sequence', def: 'Framed region controlling optional [opt], mutually exclusive [alt], or iterative [loop] message sequences (Slides 25–27).' },
    { term: 'Start (●) & End (◎) States', mod: 'State', def: 'Solid circle marking initial entry and ringed bullseye marking completion of a state machine (Slide 41).' },
    { term: 'Transition [trigger] [guard] / [action]', mod: 'State', def: 'Instantaneous state change triggered by an event when a guard is true, executing an action (Slide 42).' },
    { term: 'entry / exit / doActivity', mod: 'State', def: 'Behaviors executed upon entering a state (entry/), exiting (exit/), or continuously while inside (do/) (Slide 43).' },
    { term: 'Time-Out Transition (after)', mod: 'State', def: 'Time-triggered transition such as after(25s) or after(25s since exit from state RedLight) (Slide 44).' },
    { term: 'Fork & Join', mod: 'Activity', def: 'Synchronization bars: Fork splits 1 flow into N concurrent threads; Join waits for all N threads before continuing (Slides 46–47).' },
    { term: 'Rendezvous', mod: 'Activity', def: 'Synchronization bar with multiple incoming AND multiple outgoing transitions (Slide 47).' },
    { term: 'Swimlane', mod: 'Activity', def: 'Vertical column partitioning activities explicitly by the class or object responsible for them (Slide 48).' }
  ];

  const PLAYGROUND_PRESETS = {
    usecase: {
      name: 'Use Case (Mail Order & Open File)',
      code: `usecase
system: Mail Order System
actor: Customer
actorRight: Dispatcher
use: PlaceOrder
use: CancelOrder
use: CheckOrder Status
use: ShipProduct
Customer -> PlaceOrder
Customer -> CancelOrder
Customer -> CheckOrder Status
Dispatcher -> ShipProduct
PlaceOrder ..> ShipProduct : <<include>>`
    },
    package: {
      name: 'Package (AddressBook MVC)',
      code: `package
pkg: AddressBookView <<subsystem>>
pkg: AddressBookControl <<subsystem>>
pkg: AddressBookModel <<subsystem>>
AddressBookView ..> AddressBookControl
AddressBookControl ..> AddressBookView
AddressBookControl ..> AddressBookModel
AddressBookView ..> AddressBookModel`
    },
    class: {
      name: 'Class (Composition & Aggregation)',
      code: `class
class: Building { -livingRoom: Room | +Building() }
class: Room { -area: int }
class: Order { -addr: Address | +Order(a: Address) }
class: Address { -street: String }
Building *-- Room : 1 .. * (owns)
Order o-- Address : * .. 1 (shares)`
    },
    sequence: {
      name: 'Sequence (Registration opt)',
      code: `sequence
obj: :GUI
obj: :CourseSection
obj: :Course
obj: aStudent:Student
:GUI -> :CourseSection : requestToRegister(aStudent)
:CourseSection -> :Course : prereq := getPrerequisite()
:CourseSection -> aStudent:Student : hasPassedCourse(prereq)
opt [hasPrerequisite] : create :Registration & addToSchedule`
    },
    state: {
      name: 'State (Traffic Light Logic)',
      code: `state
start -> RedLight
RedLight -> GreenLightNoTrigger : after(30s)
GreenLightNoTrigger -> GreenLightChangeTriggered : vehicleWaitingToTurn
GreenLightChangeTriggered -> YellowLight : after(25s since Red exit)
YellowLight -> RedLight : after(5s)`
    },
    activity: {
      name: 'Activity (Concurrent Registration)',
      code: `activity
start -> Receive Registration Request -> fork
fork -> Check Prerequisites | Verify Course Not Full
Check Prerequisites -> [hasPrereqs] Join
Verify Course Not Full -> [notFull] Join
Join -> Complete Registration -> end`
    }
  };

  window.UMLContent = {
    MODULES,
    MODULE_ORDER: ['usecase', 'package', 'class', 'sequence', 'state', 'activity'],
    GLOSSARY,
    PLAYGROUND_PRESETS
  };
})();
