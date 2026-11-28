# Software Modeling & UML Architecture

A practical guide to understanding core UML software modeling diagrams, choosing the right modeling view, and practicing interactively through the accompanying web visualizer.

**Live Website:** [https://azhar3302.github.io/software-system/](https://azhar3302.github.io/software-system/) · *(Also available at [https://azhar3302.github.io/swe1/](https://azhar3302.github.io/swe1/))*

---

## Table of Contents

- [1. Introduction](#1-introduction)
- [2. UML Diagrams at a Glance](#2-uml-diagrams-at-a-glance)
- [3. Use Case Diagrams](#3-use-case-diagrams)
- [4. Package Diagrams](#4-package-diagrams)
- [5. Class Diagrams](#5-class-diagrams)
- [6. Sequence Diagrams](#6-sequence-diagrams)
- [7. State Diagrams](#7-state-diagrams)
- [8. Activity Diagrams](#8-activity-diagrams)
- [9. How These Diagrams Relate](#9-how-these-diagrams-relate)
- [10. How to Choose a UML Diagram](#10-how-to-choose-a-uml-diagram)
- [11. Comparison Table](#11-comparison-table)
- [12. Interactive Website & Architecture](#12-interactive-website--architecture)
- [13. A Practical Recommendation](#13-a-practical-recommendation)
- [14. Author & Repository Info](#14-author--repository-info)
- [15. Further Reading](#15-further-reading)

---

## 1. Introduction

Before writing code for a software system, engineers must understand what external actors expect, how modules depend on one another, what domain classes exist, how objects collaborate at runtime, and how states or concurrent workflows evolve. These design decisions form **software modeling**, and the **Unified Modeling Language (UML)** provides a standard visual notation for expressing them.

Software modeling directly affects:

- How clearly requirements are captured before implementation begins.
- How well static structures avoid vague abstractions (such as the Slide 1 `Thing *──* Thing` *"has something to do with"* anti-pattern).
- How cleanly subsystems and packages isolate dependencies and change propagation.
- How accurately runtime object interactions match static class contracts.
- How reliably object lifecycles, guards, timers, and concurrent execution paths are verified.
- How effectively teams communicate design trade-offs across codebases.

The six core UML diagrams covered in this guide and interactive visualizer (based on the 48-slide OOSE curriculum) are:

- **Use Case Diagrams**
- **Package Diagrams**
- **Class Diagrams**
- **Sequence Diagrams**
- **State Diagrams**
- **Activity Diagrams**

**Important:** These diagrams are not competing alternatives. Some describe **static structure** (what exists and how it is organized), while others describe **dynamic behavior** (how actors, objects, states, and threads behave over time). A complete software system model combines several of them.

---

## 2. UML Diagrams at a Glance

| Diagram Type | Main Concern | PDF Slides |
| :--- | :--- | :--- |
| **Use Case** | System services from the external user's perspective, flows, and branching | 2–6, 29–38 |
| **Package** | Logical grouping into subsystems and dependency impact analysis | 7–8 |
| **Class** | Static blueprint: classes, visibility, associations, multiplicity, ownership, inheritance, interfaces | 1, 9–20 |
| **Sequence** | Time-ordered collaboration messages across collaborating object lifelines | 21–27 |
| **State** | Event-driven finite state automata, guards, `entry`/`exit`/`do`, and time-outs | 39–44 |
| **Activity** | Algorithmic workflows, parallel forks/joins, rendezvous, and class swimlanes | 45–48 |

---

## 3. Use Case Diagrams

A **Use Case Diagram** captures the high-level functional services a system offers to external entities without exposing internal code structure. Each diagram is paired with structured textual specifications (such as Figure 4.8 `PayVAT` `UC1`, `ManageBasket` `UC10`, `DisplayBasket` `UC11`, `FindProduct` `UC12`, `ShowCompanyDetails` `UC13`, and `Open file` `UC1`–`UC5`).

### Typical structure

```text
               +-------------------------------------+
               |          Mail order system          |
               |                                     |
  (Customer) --+--> ( PlaceOrder )                   |
               |                                     |
               +--> ( CancelOrder )                  |
               |                                     |
               +--> ( CheckOrder Status )            |
               |                                     |
               |                  ( ShipProduct ) <--+--- (Shipping Company)
               |                         ^           |
               +-------------------------+-----------+--- (Dispatcher)
               +-------------------------------------+

  Advanced relationships (Slides 30 & 34):
    [Open file by typing name]  <--- «extend» ---  [Attempt to open file that does not exist]
    [Open file by browsing]     --- «include» -->  [Browse for file]
```

### Key characteristics

- **Actors outside the boundary:** Represent external roles (human users, organizations, or external systems) rather than specific individuals.
- **System boundary:** A labeled rectangle separating internal capabilities (ovals) from external roles.
- **Structured specification:** Each use case documents `ID`, `Actors`, `Preconditions`, `Flow of events`, and `Postconditions`.
- **Two branching modes (Slide 5):** Normal inline `If` choices (`UC10 ManageBasket`) vs. `Alternative flows` for exceptional or anytime exits (`UC11 DisplayBasket`).
- **Advanced reuse (Slides 30–38):** Actor/use case specialization (`Ordinary User` ← `System Administrator`; `Open file` ← typing/browsing), `«include»` (reusable normal flow, arrow Base → Included), and `«extend»` (optional/exceptional branch, arrow Extension → Base).

### Advantages

- **Stakeholder clarity:** Easy for non-technical clients and domain experts to validate early.
- **Scope boundary:** Explicitly defines what sits inside vs. outside the software system.
- **Testable scenarios:** Preconditions, flows, and postconditions translate directly into acceptance tests.
- **Modular reuse:** `«include»` and `«extend»` avoid duplicating shared workflows across specifications.

### Disadvantages

- **No internal architecture:** Does not show classes, data models, or subsystem layering.
- **Limited control-flow precision:** `For` and `While` loops inside text specs (Slide 6) are awkward and discouraged for complex logic.
- **Misused arrows:** Teams frequently reverse the arrow direction between `«include»` and `«extend»`.

### Suitable for

- Requirements elicitation and functional scoping.
- Defining user-facing features, roles, and boundary contracts.
- Planning end-to-end acceptance test cases.

---

## 4. Package Diagrams

A **Package Diagram** organizes classes, interfaces, and sub-packages into logical namespaces (often labeled `«subsystem»`) and visualizes **dependencies** (`A --→ B`) between architectural layers.

### Typical structure

```text
  +-------------------------+
  | <<subsystem>>           |
  | AddressBookView         |-----\
  +-------------------------+     |
         |         ^              |
         v         |              |  (dashed dependency arrows)
  +-------------------------+     |
  | <<subsystem>>           |     |
  | AddressBookControl      |     |
  +-------------------------+     |
         |                        |
         v                        v
  +-------------------------+
  | <<subsystem>>           |
  | AddressBookModel        |
  +-------------------------+
```

### Key characteristics

- **Logical grouping:** Collapses large sets of classes into manageable architectural units.
- **Dependency direction (`A --→ B`):** Means package `A` is based on functionality provided by `B`.
- **Change propagation rule (Slide 8):** Changing `B` may affect or break `A`.
- **Coupling diagnostics:** Reveals circular dependencies (e.g., `AddressBookView ↔ AddressBookControl`) vs. stable core layers (`AddressBookModel` with zero outgoing dependencies).

### Advantages

- **Architectural overview:** Communicates high-level layering (View / Control / Model) at a glance.
- **Impact analysis:** Tracing incoming dependency arrows backward immediately identifies which packages are affected by a change.
- **Build & module planning:** Highlights cyclic coupling before code becomes tangled.

### Disadvantages

- **Coarse granularity:** Hides class-level methods, fields, and multiplicity constraints.
- **Static snapshot:** Does not show runtime call frequency or concurrency.

### Suitable for

- Organizing medium and large codebases into clean subsystems.
- Auditing module boundaries, coupling, and ripple effects before refactoring.
- Enforcing layered or MVC architectural rules.

---

## 5. Class Diagrams

A **Class Diagram** defines the static object-oriented structure of a system: classes, attribute/operation visibility (`-` private, `+` public), method signatures, associations, multiplicities, roles, reflexive links, aggregation vs. composition, generalization hierarchies with discriminators, and interfaces.

### Typical structure

```text
  +-------------------------------+
  |           Rectangle           |
  +-------------------------------+
  | - height: int                 |
  | - width: int                  |
  +-------------------------------+
  | + getArea(): int              |
  | + resize(int, int): void      |
  +-------------------------------+

  Part-Whole Ownership (Slides 15–18):
    Order    <>------ 1   Address   (Aggregation: shared reference in main)
    Building <◆> 1 -- *   Room      (Composition: exclusive private creation, no getters)

  Contracts & Generalization (Slides 19–20):
    Person <|--- Employee --..|> <<interface>> Cashier <|..-- ATM ---|> Machine
```

### Key characteristics

- **Signature syntax (Slide 10):** `operationName(parameterName: parameterType ...): returnType`.
- **Associations & Multiplicity (Slides 11–14):** Annotates cardinality (`1`, `*`, `1..*`, `0..1`, `0,3..8`), association names (`worksFor`, `allocatedTo ▶`), role names (`supervisor`, `boardMember`), reflexive self-links (`Course` `successor`/`prerequisite` & `isMutuallyExclusiveWith`), and navigability (`Day 1 ───▶ * Note`).
- **Aggregation `◇` vs. Composition `◆` (Slides 15–18):**
  - *Aggregation (`Order ◇── Address`):* Parts may be shared across multiple wholes (`new Order(a)` sharing one `Address`).
  - *Composition (`Building ◆── Room`):* Parts are created inside the whole (`livingRoom = new Room()`) and **no getters/setters** leak references outside.
- **Generalization & Discriminators (Slide 19):** Groups subclasses under explicit criteria (`Animal` partitioned by `habitat` and `typeOfFood`).
- **Interfaces (Slide 20):** Declares shared behavioral contracts across unrelated hierarchies (`Employee` and `ATM` implementing `Cashier`), shown via dashed realization or shorthand lollipop notation.

### Advantages

- **Direct code mapping:** Translates cleanly to Java/C++/TypeScript classes, fields, inheritance, and interfaces.
- **Explicit invariants:** Multiplicity and ownership rules eliminate ambiguous domain models.
- **Contract clarity:** Interfaces separate *what* role an object plays from *how* its hierarchy is implemented.

### Disadvantages

- **No runtime ordering (Slide 22):** *"A class diagram does not tell us how do the class objects collaborate to realize a particular functionality / use case."*
- **Visual density:** Large diagrams become unreadable unless filtered by subsystem or use case.

### Suitable for

- Designing domain models, databases, and object-oriented APIs.
- Verifying ownership lifecycles (shared references vs. exclusive composition).
- Serving as the structural reference to validate Sequence Diagrams against.

---

## 6. Sequence Diagrams

A **Sequence Diagram** models how collaborating object instances exchange messages over time to realize a specific use case or method call, complementing the static view of Class Diagrams.

### Typical structure

```text
   :GUI          :CourseSection        aStudent:Student         :Course
    |                  |                       |                   |
    |--requestToReg--->|                       |                   |
    |                 | |---getPrerequisite----------------------->|
    |                 | |---hasPassedCourse(prereq)--->|           |
    |                 | |                              |           |
    |   +---[opt: hasPrerequisite]----------------------------+    |
    |   |             | |---<<create>>---> :Registration      |    |
    |   |             | |<--addToRegList---|                  |    |
    |   |             | |                  |--addToSchedule-->|    |
    |   +-----------------------------------------------------+    |
    |<--return---------|                                           |
```

### Key characteristics

- **Lifelines & Activation boxes (Slide 23):** Vertical dashed timelines with narrow rectangles showing active method execution durations.
- **Object creation:** Dashed `create` arrows instantiating participants mid-flow (e.g., `:Registration`).
- **Combined fragments (Slides 25–27):**
  - `opt [condition]` — Optional execution (`opt [hasPrerequisite]`).
  - `alt [cond1] / [cond2] / [else]` — Mutually exclusive conditional paths.
  - `loop [0..numPurchases]` — Iterative interactions (e.g., `:Bill` → `:Purchase` → `:Item`).
- **Class consistency verification (Slide 24):** Every message sent between two objects must correspond to valid navigation paths and declared operations on the Class Diagram.

### Advantages

- **Pinpoints control flow:** Makes exact call order, parameters, return values, and creation timing explicit.
- **Catches design bugs early:** Comparing Slide 23 against Slide 22 immediately reveals missing prerequisite checks and missing parameters (fixed in Slide 25).
- **Documents branching & loops:** `opt`, `alt`, and `loop` capture non-trivial runtime logic cleanly.

### Disadvantages

- **Scales poorly for broad workflows:** Rapidly grows wide when many objects participate.
- **Weak at true parallelism:** Less expressive than Activity Diagrams for multi-threaded fork/join synchronization.

### Suitable for

- Tracing complex use cases across UI, controller, and domain classes.
- Auditing whether runtime calls respect Class Diagram associations and method signatures.
- Documenting API request/response interactions and conditional edge cases.

---

## 7. State Diagrams

A **State Diagram** models an object or system as a finite state automaton—showing valid states, instantaneous transitions triggered by events, guard conditions, state actions, and time-out logic.

### Typical structure

```text
  Fixed-cycle vs. Triggered Traffic Light (Slide 44):

    (●) ---> [ RedLight ] --- after(30s) ---> [ GreenLightNoTrigger ]
                 ^                                      |
                 |                            vehicleWaitingToTurn
              after(5s)                                 v
                 |                        [ GreenLightChangeTriggered ]
           [ YellowLight ] <---- after(25s since exit from RedLight) ---+
```

### Key characteristics

- **Single active state (Slide 41):** At any given instant, the modeled object resides in one state (rounded rectangle), starting from `●` and optionally terminating at ringed end state `◎` (e.g., Tic-Tac-Toe: `XTurn`, `OTurn`, `XWin`, `Tie`, `OWin`).
- **Transition label syntax (Slide 42):** `[trigger] [guard] / [action]`.
- **Internal state behaviors (Slide 43):**
  - `entry/` — Executes whenever the state is entered.
  - `exit/` — Executes whenever the state is exited.
  - `do /` (`doActivity`) — Runs after `entry/` completes until done or interrupted by exit.
- **Time-out triggers (Slide 44):** `after(25s)` vs. relative timing (`after(25s since exit from state RedLight)`).

### Advantages

- **Eliminates illegal state transitions:** Prevents missed edge cases in protocols, UI widgets, games, and controllers.
- **Clear lifecycle ordering:** Explicitly sequences `exit/` → transition `action` → `entry/` → `doActivity`.
- **Precise real-time modeling:** Captures timer constraints and hardware/sensor triggers cleanly.

### Disadvantages

- **State explosion:** Classes with many independent state variables become huge without hierarchical substates.
- **Single-object scope:** Not meant for multi-class workflows (use Sequence or Activity diagrams instead).

### Suitable for

- Stateful domain objects (orders, connections, media players, traffic controllers, turn-based games).
- Requirements automata and embedded control logic.

---

## 8. Activity Diagrams

An **Activity Diagram** models step-by-step algorithms, business processes, decision branches, and **concurrent activities**, optionally partitioned across collaborating classes using **Swimlanes**.

### Typical structure

```text
  +--------------------------+----------------------------------+
  |         Student          |          CourseSection           |
  +--------------------------+----------------------------------+
  |                          |  (●) -> [Receive reg request]    |
  |                          |                 |                |
  |       +==================+=================+======+         |  <-- FORK (1 -> N)
  |       v                                           v         |
  | [Check prerequisites]                   [Verify not full]   |
  |       |                                           |         |
  |      < >--[doesNotHave]--> [Check perm]          < >-[full]-> (◎)
  |       | [hasPrereqs]          | [noPerm]->(◎)     |         |
  |       +---------> < > <-------+                   |         |
  |                    | [hasPerm]                    | [notFull]
  |                    +----------+      +------------+         |
  |                               v      v                      |
  |                           +==============+                  |  <-- JOIN (N -> 1)
  |                           |       |                         |
  |                           |  [Complete registration] -> (◎) |
  +---------------------------+---------------------------------+
```

### Key characteristics

- **Process & concurrency focus (Slide 46):** Excels at showing parallel branches executing simultaneously.
- **Synchronization bars (Slide 47):**
  - **Fork (`1 → N`):** Splits one incoming flow into concurrent threads.
  - **Join (`N → 1`):** Fires its single outgoing transition only after *all* incoming threads arrive (inducing a **wait condition** if one thread finishes first or stalls on an early exit).
  - **Rendezvous (`N → M`):** Waits for all incoming transitions, then enables all outgoing transitions.
- **Swimlanes (Slide 48):** Vertical partitions explicitly assigning each action to the responsible class (`Student` vs. `CourseSection`).

### Advantages

- **Concurrency clarity:** Exposes synchronization barriers, wait conditions, and early-termination traps before writing multithreaded code.
- **Cross-class ownership:** Swimlanes make responsibility handoffs unmistakable.
- **Readable logic:** Combines flowchart intuition with formal UML synchronization semantics.

### Disadvantages

- **Less detail on object links:** Does not specify method parameters, return values, or class multiplicities.
- **Deadlock risk visualization:** Requires careful checking when branches have asymmetric early exits (`[noPermission]`, `[full]`) before a `Join`.

### Suitable for

- Business workflows, registration/checkout pipelines, and complex algorithms.
- Multithreaded or parallel processes requiring `Fork`/`Join`/`Rendezvous` coordination.

---

## 9. How These Diagrams Relate

| Modeling Dimension | Diagrams | What They Describe |
| :--- | :--- | :--- |
| **External Functional Scope** | Use Case | What services the system provides and which external actors interact |
| **Static Architecture & Code** | Package, Class | How classes/subsystems are structured, related, and depend on one another |
| **Object Collaboration** | Sequence | Exact time-ordered messages between instances to implement a use case |
| **Lifecycle & State** | State | How one object reacts to events, guards, and timers across its lifetime |
| **Workflow & Concurrency** | Activity | Multi-step processes, parallel threads, synchronization, and class swimlanes |

These diagrams cross-check one another:

- A **Use Case** (`PlaceOrder` or `RequestToRegister`) is realized dynamically by a **Sequence Diagram** or **Activity Diagram**.
- A **Sequence Diagram** must only call operations and navigate links defined in its **Class Diagram** (as demonstrated in Slides 22–25).
- Classes grouped inside **Package Diagrams** expose dependencies that constrain which modules can collaborate without circular coupling.
- Activities in **Swimlanes** directly reference classes defined in the **Class Diagram**.

---

## 10. How to Choose a UML Diagram

Evaluate what question you are trying to answer before drawing a diagram:

### Questions to ask

- **Who uses the system and what features do they need?** → Start with a **Use Case Diagram** + text specifications.
- **How is the codebase organized into layers or modules?** → Draw a **Package Diagram** and audit dependency direction.
- **What entities, fields, relationships, and Java ownership rules exist?** → Draw a **Class Diagram**.
- **How do objects message each other step-by-step for one scenario?** → Draw a **Sequence Diagram**.
- **How does a single object behave across events and timers?** → Draw a **State Diagram**.
- **How do parallel steps, decisions, and class responsibilities flow?** → Draw an **Activity Diagram** (with Swimlanes).

### A practical decision process

```text
                 Start with your modeling goal
                               |
          +--------------------+--------------------+
          |                                         |
  Static structure / scope?               Dynamic behavior over time?
          |                                         |
   +------+------+                         +--------+--------+
   |             |                         |                 |
External      Code structure         Object-to-object    Lifecycle or
services?     & ownership?           message order?      parallel workflow?
   |             |                         |                 |
   v             v                         v                 v
Use Case     Class / Package           Sequence       State (1 object events)
Diagram         Diagram                Diagram        Activity (threads/lanes)
```

---

## 11. Comparison Table

| Diagram | Perspective | Complexity | Concurrency Support | Primary Audience | Best Starting Point |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Use Case** | Behavioral (External) | Low | No | Clients, Analysts, Devs | Project kickoff & requirements |
| **Package** | Structural (Macro) | Low | No | Architects, Developers | Layering & dependency audits |
| **Class** | Structural (Static) | Moderate | No | Developers, DB Architects | Domain & Java OOP design |
| **Sequence** | Interaction (Time) | Moderate | Fragile (`par` rare) | Developers, Testers | Verifying use case realization |
| **State** | Behavioral (Automaton) | Moderate | Orthogonal regions | Embedded, Game, UI Devs | Event/timer-driven components |
| **Activity** | Behavioral (Flow) | Low–Moderate | Strong (`Fork`/`Join`) | Analysts, Backend Devs | Business workflows & parallel jobs |

### Important comparison notes

- **Class vs. Sequence (Slide 22–25):** Never treat a Class Diagram as sufficient on its own for behavior; always pair key use cases with Sequence Diagrams to catch missing method parameters and guard checks.
- **Aggregation vs. Composition (Slide 15–18):** Always inspect object creation and getter exposure in code—having a field reference alone is not Composition if references can be shared.
- **State vs. Activity:** State Diagrams pause waiting for external triggers; Activity Diagrams flow continuously from action to action until completion or synchronization wait.

---

## 12. Interactive Website & Architecture

This repository also ships the complete **Software Modeling – UML Visualizer (`SWE1`)** web application, built with **zero runtime dependencies** (pure HTML5, CSS3, Vanilla JavaScript, and theme-aware inline SVG) so it runs seamlessly offline (`file://`) or on GitHub Pages.

### Website Features

- **Ocean Blue & Warm Brownish Visual System:** Deep abyssal ocean dark mode (`#07131D`, `#0D1E2C`, `#1A759F`, `#4EA8DE`, `#C99768`) plus a **Light Coastal Sand & Ocean** toggle (`☀` / `🌙`) persisted in `localStorage`.
- **Flexible Workspace:** Desktop & mobile collapsible sidebar (`☰`), responsive `auto-fit` CSS grids, `/` global search across modules/lessons/glossary, and completion tracking (`0%`–`100%` + `✓` badges).
- **6 Module Workspaces (`📖 Tutorial` | `🔬 Interactive Lab` | `🔍 Model Analysis & Quiz`):**
  1. **Use Case:** Scenario simulator (`UC1`, `UC10`, `UC11`, `UC12/13`, `UC2+UC3`, `UC4+UC5`), Custom Diagram Builder, Relationship Classifier, 3-question quiz.
  2. **Package:** `AddressBook` change-impact ripple simulator, edge toggles, cycle decoupling, `Ca`/`Ce` coupling bars, 2-question quiz.
  3. **Class:** Slide 10 detail slider (1–5), Relationship Explorer, Java Heap Ownership Visualizer, Aggregation vs. Composition Code Auditor, 3-question quiz.
  4. **Sequence:** Step-by-step message animator (`Slides 23–27`) with `[hasPrerequisite]`, `[alt]`, and `loop 0..numPurchases` controls + Slide 24 Consistency Checker, 3-question quiz.
  5. **State:** Playable 3×3 Tic-Tac-Toe synced with live UML State Diagram, `entry/exit/do` Music Player trigger, Traffic Light `(a & b)` simulator, `[trigger] [guard] / [action]` parser, 3-question quiz.
  6. **Activity:** Concurrent Course Registration simulator with Swimlanes toggle, guard selectors, Join-wait detection, 6-path matrix, 3-question quiz.
- **Offline UML Playground (`#playground`):** Edit text specs across 6 diagram presets, preview live vector SVGs, and export `.svg` files directly.
- **Searchable UML Glossary (`#glossary`):** 28 terms mapped to exact PDF slides.

### Running Locally or Deploying

- **Offline:** Double-click `index.html` in any browser.
- **Local HTTP Server:**
  ```bash
  python -m http.server 8080
  ```
- **GitHub Pages:** Enable **Settings → Pages → Branch: `main` / `(root)`** to serve live at `https://azhar3302.github.io/software-system/`.

---

## 13. A Practical Recommendation

When modeling a new software system from scratch, follow a disciplined progression rather than drawing every UML diagram upfront:

1. **Define system scope** with a **Use Case Diagram** and concise `Precondition` / `Flow` / `Postcondition` tables for critical features.
2. **Design the core domain** with a **Class Diagram**, explicitly distinguishing shared **Aggregation** (`◇`) from exclusive **Composition** (`◆`) and using **Interfaces** where unrelated classes share behavior.
3. **Organize packages** cleanly (`View`, `Control`, `Model`) and verify dependencies stay acyclic whenever possible.
4. **Trace key use cases** with **Sequence Diagrams** and cross-check every message against your Class Diagram (avoiding Slide 24 gaps).
5. **Add State or Activity Diagrams** selectively where complex event lifecycles, time-outs, or concurrent Fork/Join workflows require formal precision.

Repository layout:

```text
software-system/
├── index.html             # Application shell (Collapsible Sidebar, Topbar, Main Workspace, Footer)
├── README.md              # Architecture & UML modeling reference guide (this document)
├── css/
│   └── styles.css         # Ocean Blue & Warm Brownish dark/light theme + responsive grids
└── js/
    ├── svg-diagrams.js    # 18 theme-aware vector UML diagram & heap-memory SVG renderers
    ├── content-data.js    # 48-slide curriculum, UC1–UC13 specs, Java code, 28 glossary terms, quizzes
    ├── labs.js            # 6 interactive simulators across all UML diagram modules
    ├── analysis.js        # 6 diagnostic model analyzers + graded Knowledge Checks
    ├── playground.js      # Offline UML DSL parser, live SVG previewer, and .svg exporter
    └── app.js             # Hash router, localStorage persistence, / search, theme & particle engine
```

**The central principle:** Model only as much detail as needed to clarify boundaries, ownership, interactions, and concurrency—keep every diagram aligned with your actual code.

---

## 14. Author & Repository Info

- **Author:** Azharul Islam
- **Student ID:** `IT24031`
- **Department:** Dept. of ICT
- **University:** Mawlana Bhashani Science and Technology University (MBSTU)
- **Live Website:** [https://azhar3302.github.io/software-system/](https://azhar3302.github.io/software-system/)
- **Repository:** [https://github.com/Azhar3302/software-system](https://github.com/Azhar3302/software-system)

---

## 15. Further Reading

- **Timothy C. Lethbridge & Robert Laganière (2005):** *Object-Oriented Software Engineering: Practical Software Development using UML and Java* — Primary textbook source for the 48-slide UML deck.
- **Course Slides Reference:** `http://www.cs.uoi.gr/~zarras/se.htm` — Software Modeling – UML slide deck source.
- **OMG UML Specification:** https://www.omg.org/spec/UML/ — Official Unified Modeling Language standard.
- **Martin Fowler:** *UML Distilled* — Concise practical guide to essential UML notation and agile modeling.
