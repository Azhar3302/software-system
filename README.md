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





# Question answers

# ICT-3107: Software Engineering and Project Management — Final Exam Solutions (2026)

---

### Question 1(a) [2 Marks]
**Question:** Define software design. Distinguish between architectural design and detailed design with an example.

**Answer:**
* **Software Design:** The software engineering phase that translates functional and non-functional requirements into an actionable structural and behavioral blueprint (architecture, components, interfaces, data models, and algorithms) to guide implementation.

| Basis | Architectural Design | Detailed Design |
| :--- | :--- | :--- |
| **Scope & Focus** | High-level system structure: decomposes the system into major subsystems/modules, defines their responsibilities, and specifies inter-module communication. | Low-level internals: specifies internal logic, data structures, class attributes/methods, and step-by-step algorithms within a module. |
| **Example** | Separating an e-commerce system into an API Gateway, User Service, Order Service, and MySQL database. | Designing the `calculateDiscount()` algorithm and exact table column constraints inside `OrderService`. |

---

### Question 1(b) [2 Marks]
**Question:** List the types of coupling from highest to lowest. Explain why high cohesion and low coupling are desirable.

**Answer:**
* **Types of Coupling (Highest/Worst to Lowest/Best):**
  1. Content Coupling
  2. Common Coupling
  3. External Coupling
  4. Control Coupling
  5. Stamp (Data-Structured) Coupling
  6. Data Coupling
  7. Message Coupling

* **Why High Cohesion and Low Coupling are Desirable:**
  * **Easy Maintenance:** High cohesion keeps a module focused on a single responsibility, while low coupling minimizes external dependencies, isolating bug fixes and requirement changes.
  * **Reusability & Testability:** Self-contained, loosely coupled modules can be unit-tested independently and reused across projects without dragging along unrelated dependencies.

---

### Question 1(c) [2 Marks]
**Question:** Define abstraction and information hiding. How does information hiding reduce the ripple effect of changes?

**Answer:**
* **Abstraction:** Focusing on the essential external characteristics and behavior of an entity while suppressing irrelevant implementation details (e.g., an interface declaring `sort()` without exposing the underlying sorting algorithm).
* **Information Hiding:** Encapsulating volatile design decisions and internal data behind a stable public interface so external modules cannot access or depend on them directly (e.g., declaring fields `private`).
* **Reducing the Ripple Effect:** Because external callers depend only on public method signatures, changing internal data structures or algorithms does not break callers, preventing errors from propagating across dependent modules.

---

### Question 2 [8 Marks]
**Question:** Explain any FOUR of the following architectural styles: Layered, Client-Server, Model-View-Controller (MVC), Pipes and Filters, Event-driven, Blackboard/Repository. For each, describe its main components, how they interact, and give one suitable application example.

**Answer:**

#### 1. Layered Architecture
* **Main Components:** Horizontal tiers arranged hierarchically—typically Presentation (UI), Business Logic, Persistence (Data Access), and Database layers.
* **Interaction:** Strictly top-down between adjacent layers via defined interfaces; each layer provides services to the layer directly above it and consumes services from the layer directly below it.
* **Application Example:** Enterprise web applications (e.g., a university student portal).

#### 2. Client-Server Architecture
* **Main Components:** Centralized **Servers** (hosting shared data, resources, or services) and distributed **Clients** (user-facing nodes requesting services).
* **Interaction:** Follows a request-response model over a network protocol; clients initiate requests, and servers process business rules and return responses.
* **Application Example:** Email systems (SMTP/IMAP mail servers with desktop/mobile mail clients).

#### 3. Model-View-Controller (MVC)
* **Main Components:** **Model** (application data and business state), **View** (UI presentation), and **Controller** (user input handler).
* **Interaction:** User input goes to the Controller, which updates the Model; the View renders the updated state from the Model.
* **Application Example:** Interactive web applications built with Spring MVC or Django.

#### 4. Pipes and Filters
* **Main Components:** Independent stateless **Filters** (data transformers) connected by unidirectional **Pipes** (data streams/buffers) bounded by a Data Source and Data Sink.
* **Interaction:** Each filter reads a stream from its incoming pipe, transforms it incrementally without sharing state, and pushes the output onto its outgoing pipe.
* **Application Example:** Compilers (lexical analysis $\rightarrow$ parsing $\rightarrow$ code generation) or Unix shell command pipelines.

---

### Question 3(a) [1 Mark]
**Question:** Calculate CBO (Coupling Between Object classes) of `Library`.

**Answer:**
* External domain/infrastructure classes referenced by `Library`: `Member` (`m.sendMail()`) and `Database` (`db.save()`).
* $\text{CBO} = \mathbf{2}$

---

### Question 3(b) [2 Marks]
**Question:** Calculate $\text{LCOM} = |P| - |Q|$ by listing all method pairs.

**Answer:**
* **Method attribute usage:**
  * `addBook()` $\rightarrow$ `{bookCount, db}`
  * `getBookCount()` $\rightarrow$ `{bookCount}`
  * `calcFine()` $\rightarrow$ `{fine}`
  * `getFine()` $\rightarrow$ `{fine}`
  * `notifyMember()` $\rightarrow$ `{m}`
* **Total pairs** $= \binom{5}{2} = 10$:
  * **Pairs sharing attributes ($Q$):**
    1. `(addBook, getBookCount)` $\rightarrow$ `{bookCount}`
    2. `(calcFine, getFine)` $\rightarrow$ `{fine}`
    * $|Q| = 2$
  * **Disjoint pairs ($P$):**
    1. `(addBook, calcFine)`
    2. `(addBook, getFine)`
    3. `(addBook, notifyMember)`
    4. `(getBookCount, calcFine)`
    5. `(getBookCount, getFine)`
    6. `(getBookCount, notifyMember)`
    7. `(calcFine, notifyMember)`
    8. `(getFine, notifyMember)`
    * $|P| = 8$
* $\text{LCOM} = |P| - |Q| = 8 - 2 = \mathbf{6}$

---

### Question 3(c) [2 Marks]
**Question:** Calculate $\text{LCOM2} = 1 - \frac{\sum \mu(A_j)}{m \cdot a}$, showing $m$, $a$ and the usage count of each attribute.

**Answer:**
* Number of methods, $m = 5$
* Number of attributes, $a = 4$
* Attribute usage counts:
  * $\mu(\text{bookCount}) = 2$
  * $\mu(\text{fine}) = 2$
  * $\mu(\text{m}) = 1$
  * $\mu(\text{db}) = 1$
  * $\sum \mu(A_j) = 2 + 2 + 1 + 1 = 6$
* $\text{LCOM2} = 1 - \frac{6}{5 \times 4} = 1 - \frac{6}{20} = 1 - 0.30 = \mathbf{0.70}$

---

### Question 3(d) [2 Marks]
**Question:** Calculate WMC using McCabe complexity (number of conditions + 1) for each method.

**Answer:**
* `addBook()`: $0 + 1 = 1$
* `getBookCount()`: $0 + 1 = 1$
* `calcFine(int days)`: $1 \text{ (`days > 14`)} + 1 = 2$
* `getFine()`: $0 + 1 = 1$
* `notifyMember()`: $1 \text{ (`m != null`)} + 1 = 2$
* $\text{WMC} = 1 + 1 + 2 + 1 + 2 = \mathbf{7}$

---

### Question 3(e) [1 Mark]
**Question:** Calculate RFC (Response For a Class) of `Library`.

**Answer:**
* Local methods ($|M|$) $= 5$: `{addBook(), getBookCount(), calcFine(int), getFine(), notifyMember()}`
* External methods called ($|R|$) $= 2$: `{db.save(), m.sendMail()}`
* $\text{RFC} = |M| + |R| = 5 + 2 = \mathbf{7}$

---

### Question 3(f) [2 Marks]
**Question:** Based on your results, comment on the cohesion of the class and suggest one refactoring to improve it.

**Answer:**
* **Cohesion Comment:** `Library` exhibits **low cohesion** ($\text{LCOM} = 6$, $\text{LCOM2} = 0.70$) because it bundles three unrelated responsibilities (book count/DB persistence, fine calculation, and member notification) with disjoint attribute groups.
* **Suggested Refactoring (Extract Class):** Move `fine`, `calcFine()`, and `getFine()` into a separate `FineCalculator` class, and move `notifyMember()` into a `NotificationService` class.

---

### Question 4(a) [2 Marks]
**Question:** Identify the most suitable GoF pattern and justify your choice.

**Answer:**
* **Pattern:** **Observer Pattern** (Behavioral GoF pattern).
* **Justification:** It establishes a one-to-many dependency so that when `StockMarket` changes state, all registered clients are notified automatically, while allowing new observers to attach and detach dynamically at runtime without modifying `StockMarket`.

---

### Question 4(b) [4 Marks]
**Question:** Write a Java skeleton (interface(s), one concrete subject, two concrete observers/clients, with attach/detach/notify methods). Name each class according to its role in the pattern.

**Answer:**
```java
import java.util.ArrayList;
import java.util.List;

// Subject Interface
interface Subject {
    void attach(Observer o);
    void detach(Observer o);
    void notifyObservers();
}

// Observer Interface
interface Observer {
    void update(String symbol, double price);
}

// Concrete Subject
class StockMarket implements Subject {
    private List<Observer> observers = new ArrayList<>();
    private String symbol;
    private double price;

    @Override
    public void attach(Observer o) {
        observers.add(o);
    }

    @Override
    public void detach(Observer o) {
        observers.remove(o);
    }

    @Override
    public void notifyObservers() {
        for (Observer o : observers) {
            o.update(symbol, price);
        }
    }

    public void setPrice(String symbol, double price) {
        this.symbol = symbol;
        this.price = price;
        notifyObservers();
    }
}

// Concrete Observer 1
class MobileAppObserver implements Observer {
    @Override
    public void update(String symbol, double price) {
        System.out.println("Mobile App Alert: " + symbol + " = $" + price);
    }
}

// Concrete Observer 2
class WebDashboardObserver implements Observer {
    @Override
    public void update(String symbol, double price) {
        System.out.println("Web Dashboard Update: " + symbol + " = $" + price);
    }
}
```

---

### Question 4(c) [2 Marks]
**Question:** State two benefits and one liability of applying this pattern here.

**Answer:**
* **Benefits:**
  1. **Open/Closed Principle:** New client types can be added at runtime without modifying `StockMarket`.
  2. **Loose Coupling:** `StockMarket` communicates with clients solely through the abstract `Observer` interface.
* **Liability:**
  * **Performance Bottleneck / Synchronous Blocking:** Notifying many observers sequentially (especially slow ones like an SMS gateway) can delay price updates.

---

### Question 5(a) [3 Marks]
**Question:** Compare Page Controller and Front Controller. Which is more appropriate for this system? Justify.

**Answer:**
* **Comparison:**
  * **Page Controller:** Uses a dedicated controller object per web page/URL; cross-cutting logic (authentication, logging) must be duplicated or manually wired into every controller.
  * **Front Controller:** Uses a single centralized entry-point controller to intercept all requests, execute common pre/post-processing, and dispatch to specific handlers.
* **Choice & Justification:** **Front Controller** is more appropriate because the online shopping system has many pages, three distinct user roles (customers, sellers, admins), and shared logic (authentication and logging) that can be enforced centrally in one pipeline without code duplication.

---

### Question 5(b) [3 Marks]
**Question:** Compare Single Table, Class Table and Concrete Table Inheritance for mapping the `Product` hierarchy to a database. Recommend one with justification.

**Answer:**

| Strategy | Structure | Trade-off |
| :--- | :--- | :--- |
| **Single Table Inheritance** | One `product` table with a `type` discriminator column and columns for all subclasses. | Fast queries (no joins), but wastes space with `NULL`s and prevents `NOT NULL` constraints on subclass fields. |
| **Class Table Inheritance** | One base `product` table for shared fields + separate `physical_product` and `digital_product` tables joined via foreign keys. | Normalized schema enforcing `NOT NULL` constraints on subclass fields; requires `JOIN`s for full subclass retrieval. |
| **Concrete Table Inheritance** | Two independent tables duplicating all base `Product` fields in each. | Fast single-type queries, but polymorphic queries require expensive `UNION`s and duplicate schema changes. |

* **Recommendation:** **Class Table Inheritance**, because `PhysicalProduct` (weight, dimensions) and `DigitalProduct` (download URL, license key) have distinct mandatory attributes requiring `NOT NULL` integrity, while catalog listings can query the base `product` table directly.

---

### Question 5(c) [2 Marks]
**Question:** The checkout form marks invalid fields only by turning the border red, with no message. Identify the UI design principle violated and propose two improvements.

**Answer:**
* **Principle Violated:** **Accessibility (Do Not Rely on Color Alone)** and **Constructive Error Feedback** (users cannot see *why* the field failed validation, and color-blind users may miss the red border).
* **Two Improvements:**
  1. **Inline Descriptive Error Messages:** Display clear text directly beneath each invalid field explaining the exact rule violated (e.g., *"Card number must be 16 digits"*).
  2. **Non-Color Visual Indicators & ARIA:** Pair the red border with a warning icon (`!`) and attach `aria-invalid="true"` so screen readers announce the error.
