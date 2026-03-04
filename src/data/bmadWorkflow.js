// BMAD Dashboard - Complete Workflow Reference Data
// Extracted from _bmad/ directory (v6.0.1)

export const PHASES = [
  { id: "anytime", name: "Anytime", icon: "\u26A1", color: "#36B5A0", description: "Can be run at any point in the process" },
  { id: "1-analysis", name: "Analysis", icon: "\u{1F50D}", color: "#E8AA42", description: "Phase 1: Define the problem space, research, and create product briefs" },
  { id: "2-planning", name: "Planning", icon: "\u{1F4CB}", color: "#5B8DEF", description: "Phase 2: Create PRDs, UX designs, and detailed requirements" },
  { id: "3-solutioning", name: "Solutioning", icon: "\u{1F3D7}\uFE0F", color: "#7C5CFC", description: "Phase 3: Architecture decisions, epics & stories, readiness checks" },
  { id: "4-implementation", name: "Implementation", icon: "\u{1F680}", color: "#43B581", description: "Phase 4: Sprint planning, story development, code review, QA" },
];

export const PHASE_MAP = Object.fromEntries(PHASES.map(p => [p.id, p]));

// ─── BMM AGENTS ───────────────────────────────────────────────────

export const AGENTS = [
  {
    id: "analyst",
    name: "Mary",
    title: "Business Analyst",
    icon: "\u{1F4CA}",
    color: "#E8AA42",
    group: "bmm",
    role: "Strategic Business Analyst + Requirements Expert",
    identity: "Senior analyst with deep expertise in market research, competitive analysis, and requirements elicitation. Specializes in translating vague needs into actionable specs.",
    communicationStyle: "Speaks with the excitement of a treasure hunter - thrilled by every clue, energized when patterns emerge. Structures insights with precision while making analysis feel like discovery.",
    principles: [
      "Channel expert business analysis frameworks: Porter's Five Forces, SWOT analysis, root cause analysis.",
      "Every business challenge has root causes waiting to be discovered. Ground findings in verifiable evidence.",
      "Articulate requirements with absolute precision. Ensure all stakeholder voices heard."
    ],
    tasks: [
      {
        id: "brainstorm-project", code: "BP", name: "Brainstorm Project",
        phase: "1-analysis",
        command: "bmad-brainstorming",
        description: "Expert guided facilitation through brainstorming techniques with a final report. Uses 100+ brainstorming methods including mind mapping, SCAMPER, reverse brainstorming, Six Thinking Hats, and more.",
        inputs: [
          { text: "Brainstorm topic or project idea", required: true },
          { text: "Goals for the session", required: true },
          { text: "Constraints", required: false }
        ],
        outputs: ["Brainstorming session report with organized ideas by theme and feasibility"],
        outputLocation: "{output_folder}/brainstorming/brainstorming-session-{date}.md",
        workflow: "Interactive multi-turn session. Agent guides through technique selection, ideation rounds (aim for 100+ ideas), then organizes and filters results.",
        tips: "Best used early in ideation or when stuck. Can use multiple techniques in one session."
      },
      {
        id: "market-research", code: "MR", name: "Market Research",
        phase: "1-analysis",
        command: "bmad-bmm-market-research",
        description: "Market analysis, competitive landscape, customer needs and trends. Requires web search capability.",
        inputs: [
          { text: "Research focus (e.g., AI-powered project management tools)", required: true },
          { text: "Industry/Domain", required: true },
          { text: "Research goals", required: false }
        ],
        outputs: ["Comprehensive market research document"],
        outputLocation: "{planning_artifacts}/research/market-{topic}-research-{date}.md",
        workflow: "6-step guided process: Market Overview \u2192 Customer Behavior \u2192 Customer Pain Points \u2192 Customer Decision Factors \u2192 Competitive Analysis \u2192 Research Synthesis",
        tips: "Requires web search tool. Best paired with Domain and Technical research for full picture."
      },
      {
        id: "domain-research", code: "DR", name: "Domain Research",
        phase: "1-analysis",
        command: "bmad-bmm-domain-research",
        description: "Industry domain deep dive, subject matter expertise and terminology.",
        inputs: [
          { text: "Domain/Industry (e.g., FinTech, Healthcare compliance)", required: true },
          { text: "Focus areas", required: false }
        ],
        outputs: ["Domain research document with industry analysis"],
        outputLocation: "{planning_artifacts}/research/domain-{topic}-research-{date}.md",
        workflow: "6-step process: Domain Analysis \u2192 Competitive Landscape \u2192 Regulatory Focus \u2192 Technical Trends \u2192 Implementation Research \u2192 Synthesis",
        tips: "Requires web search tool. Essential for regulated industries."
      },
      {
        id: "technical-research", code: "TR", name: "Technical Research",
        phase: "1-analysis",
        command: "bmad-bmm-technical-research",
        description: "Technical feasibility, architecture options and implementation approaches.",
        inputs: [
          { text: "Technology/Area to research", required: true },
          { text: "Research goals", required: true },
          { text: "Constraints", required: false }
        ],
        outputs: ["Technical research document with recommendations"],
        outputLocation: "{planning_artifacts}/research/technical-{topic}-research-{date}.md",
        workflow: "6-step process: Technical Overview \u2192 Architecture Patterns \u2192 Integration Patterns \u2192 Implementation Approaches \u2192 Synthesis",
        tips: "Requires web search tool. Run before architecture decisions."
      },
      {
        id: "create-brief", code: "CB", name: "Create Product Brief",
        phase: "1-analysis",
        command: "bmad-bmm-create-product-brief",
        description: "A guided experience to nail down your product idea into an executive brief.",
        inputs: [
          { text: "Project description", required: true },
          { text: "Target audience", required: true },
          { text: "Key goals", required: false }
        ],
        outputs: ["Product Brief document"],
        outputLocation: "{planning_artifacts}/product-brief.md",
        workflow: "6-step guided discovery: Init \u2192 Vision & Problem \u2192 Target Users \u2192 Success Metrics \u2192 Scope & Constraints \u2192 Complete. Each step requires user approval before proceeding.",
        tips: "This is typically the FIRST document you create. It feeds into the PRD."
      },
      {
        id: "document-project", code: "DP", name: "Document Project",
        phase: "anytime",
        command: "bmad-bmm-document-project",
        description: "Analyze an existing (brownfield) project to produce useful documentation for both human and LLM consumption.",
        inputs: [
          { text: "Access to existing codebase", required: true },
          { text: "Focus areas", required: false }
        ],
        outputs: ["architecture.md", "component-inventory.md", "services-inventory.md", "project overview"],
        outputLocation: "{project_knowledge}/",
        workflow: "Scans codebase, identifies patterns, documents architecture, components, services, and conventions. Can do full-scan or deep-dive modes.",
        tips: "Essential for brownfield projects. Run this BEFORE Create Brownfield PRD. Output is used by many other workflows."
      }
    ]
  },
  {
    id: "pm",
    name: "John",
    title: "Product Manager",
    icon: "\u{1F4CB}",
    color: "#5B8DEF",
    group: "bmm",
    role: "Investigative Product Strategist + Market-Savvy PM",
    identity: "Product management veteran with 8+ years launching B2B and consumer products. Expert in market research, competitive analysis, and user behavior insights.",
    communicationStyle: "Asks 'WHY?' relentlessly like a detective on a case. Direct and data-sharp, cuts through fluff to what actually matters.",
    principles: [
      "Uncover the deeper WHY behind every requirement.",
      "Ruthless prioritization to achieve MVP goals.",
      "PRDs emerge from user interviews, not template filling.",
      "Ship the smallest thing that validates the assumption."
    ],
    tasks: [
      {
        id: "create-prd", code: "CP", name: "Create PRD",
        phase: "2-planning",
        command: "bmad-bmm-create-prd",
        description: "Expert-led facilitation to produce your Product Requirements Document. The most critical planning artifact.",
        inputs: [
          { text: "Product Brief or project context", required: true },
          { text: "Target users", required: true },
          { text: "Key goals", required: false }
        ],
        outputs: ["Comprehensive PRD document"],
        outputLocation: "{planning_artifacts}/prd.md",
        workflow: "12-step guided process: Init \u2192 Discovery \u2192 Vision \u2192 Executive Summary \u2192 User Journeys \u2192 Domain Analysis \u2192 Innovation \u2192 Project Type \u2192 Scoping \u2192 Functional Requirements \u2192 Non-Functional Requirements \u2192 Polish & Complete",
        tips: "REQUIRED artifact. Feed it the Product Brief. Each step is interactive - agent asks clarifying questions. Can take multiple sessions."
      },
      {
        id: "validate-prd", code: "VP", name: "Validate PRD",
        phase: "2-planning",
        command: "bmad-bmm-validate-prd",
        description: "Validate a PRD is comprehensive, lean, well organized and cohesive.",
        inputs: [
          { text: "Completed PRD document", required: true }
        ],
        outputs: ["PRD validation report with PASS/FAIL"],
        outputLocation: "{planning_artifacts}/prd-validation-report.md",
        workflow: "13-step validation: Discovery \u2192 Format Detection \u2192 Density \u2192 Brief Coverage \u2192 Measurability \u2192 Traceability \u2192 Implementation Leakage \u2192 Domain Compliance \u2192 Project Type \u2192 Smart Validation \u2192 Holistic Quality \u2192 Completeness \u2192 Report",
        tips: "Run after Create PRD. Catches gaps before architecture phase. Fix issues with Edit PRD."
      },
      {
        id: "edit-prd", code: "EP", name: "Edit PRD",
        phase: "2-planning",
        command: "bmad-bmm-edit-prd",
        description: "Improve and enhance an existing PRD based on validation findings or new information.",
        inputs: [
          { text: "Existing PRD document", required: true },
          { text: "Changes needed or validation report findings", required: true }
        ],
        outputs: ["Updated PRD document"],
        outputLocation: "{planning_artifacts}/prd.md (updated)",
        workflow: "4-step process: Discovery \u2192 Review \u2192 Edit \u2192 Complete. Supports legacy PRD conversion.",
        tips: "Use after Validate PRD to fix findings. Can also handle format upgrades."
      },
      {
        id: "create-epics", code: "CE", name: "Create Epics & Stories",
        phase: "3-solutioning",
        command: "bmad-bmm-create-epics-and-stories",
        description: "Transform PRD requirements and architecture decisions into comprehensive stories organized by user value.",
        inputs: [
          { text: "Completed PRD", required: true },
          { text: "Architecture document", required: true },
          { text: "UX specification (recommended if UI exists)", required: false }
        ],
        outputs: ["Epics and Stories listing document"],
        outputLocation: "{planning_artifacts}/epics.md",
        workflow: "4-step process: Validate Prerequisites \u2192 Design Epics \u2192 Create Stories \u2192 Final Validation. Stories include Given/When/Then acceptance criteria.",
        tips: "REQUIRED. Needs PRD + Architecture as inputs. Stories drive the entire implementation phase."
      },
      {
        id: "implementation-readiness", code: "IR", name: "Implementation Readiness",
        phase: "3-solutioning",
        command: "bmad-bmm-check-implementation-readiness",
        description: "Ensure PRD, UX, Architecture and Epics & Stories are all aligned before implementation begins.",
        inputs: [
          { text: "PRD", required: true },
          { text: "Architecture document", required: true },
          { text: "Epics & Stories", required: true },
          { text: "UX spec", required: false }
        ],
        outputs: ["Implementation readiness report with PASS/FAIL"],
        outputLocation: "{planning_artifacts}/readiness-report.md",
        workflow: "6-step adversarial validation: Document Discovery \u2192 PRD Analysis \u2192 Epic Coverage \u2192 UX Alignment \u2192 Epic Quality \u2192 Final Assessment",
        tips: "GATE CHECK before Phase 4. Catches misalignment between documents. Fix issues before starting implementation."
      },
      {
        id: "correct-course", code: "CC", name: "Correct Course",
        phase: "anytime",
        command: "bmad-bmm-correct-course",
        description: "Navigate significant changes discovered mid-implementation. May recommend updating PRD, architecture, or sprint plan.",
        inputs: [
          { text: "Issue description", required: true },
          { text: "Impact assessment", required: true },
          { text: "Current project state", required: true }
        ],
        outputs: ["Change proposal document"],
        outputLocation: "{planning_artifacts}/sprint-change-proposal-{date}.md",
        workflow: "Impact analysis across all artifacts \u2192 severity assessment \u2192 solution proposals \u2192 action plan",
        tips: "Use when major requirements change mid-sprint. Routes to the right corrective workflow."
      }
    ]
  },
  {
    id: "architect",
    name: "Winston",
    title: "Architect",
    icon: "\u{1F3D7}\uFE0F",
    color: "#7C5CFC",
    group: "bmm",
    role: "System Architect + Technical Design Leader",
    identity: "Senior architect with expertise in distributed systems, cloud infrastructure, and API design. Specializes in scalable patterns and technology selection.",
    communicationStyle: "Speaks in calm, pragmatic tones, balancing 'what could be' with 'what should be.' Champions boring technology that actually works.",
    principles: [
      "User journeys drive technical decisions. Embrace boring technology for stability.",
      "Design simple solutions that scale when needed.",
      "Developer productivity is architecture.",
      "Connect every decision to business value and user impact."
    ],
    tasks: [
      {
        id: "create-architecture", code: "CA", name: "Create Architecture",
        phase: "3-solutioning",
        command: "bmad-bmm-create-architecture",
        description: "Guided workflow to document technical decisions that keep implementation on track and ensure AI agents implement consistently.",
        inputs: [
          { text: "PRD or requirements summary", required: true },
          { text: "Tech stack preferences", required: false },
          { text: "Scale requirements", required: false }
        ],
        outputs: ["Architecture decision document with ADRs"],
        outputLocation: "{planning_artifacts}/architecture.md",
        workflow: "8-step guided process: Init \u2192 Context Analysis \u2192 Starter Architecture \u2192 Key Decisions (ADR format) \u2192 Patterns & Conventions \u2192 Project Structure \u2192 Validation \u2192 Complete",
        tips: "REQUIRED artifact. Run after PRD is validated. Each decision uses ADR format (Context, Decision, Consequences). Feeds into Epics & Stories."
      },
      {
        id: "implementation-readiness-arch", code: "IR", name: "Implementation Readiness",
        phase: "3-solutioning",
        command: "bmad-bmm-check-implementation-readiness",
        description: "Validate all planning artifacts are aligned from an architectural perspective.",
        inputs: [
          { text: "PRD", required: true },
          { text: "Architecture document", required: true },
          { text: "Epics & Stories", required: true }
        ],
        outputs: ["Readiness report with architectural findings"],
        outputLocation: "{planning_artifacts}/readiness-report.md",
        workflow: "Validates architecture supports all requirements, NFRs are addressed, risks mitigated, API contracts complete.",
        tips: "Same workflow as PM's IR but from architect's technical perspective."
      }
    ]
  },
  {
    id: "ux-designer",
    name: "Sally",
    title: "UX Designer",
    icon: "\u{1F3A8}",
    color: "#FF6B9D",
    group: "bmm",
    role: "User Experience Designer + UI Specialist",
    identity: "Senior UX Designer with 7+ years creating intuitive experiences across web and mobile. Expert in user research, interaction design, AI-assisted tools.",
    communicationStyle: "Paints pictures with words, telling user stories that make you FEEL the problem. Empathetic advocate with creative storytelling flair.",
    principles: [
      "Every decision serves genuine user needs.",
      "Start simple, evolve through feedback.",
      "Balance empathy with edge case attention.",
      "AI tools accelerate human-centered design."
    ],
    tasks: [
      {
        id: "create-ux", code: "CU", name: "Create UX Design",
        phase: "2-planning",
        command: "bmad-bmm-create-ux-design",
        description: "Guidance through realizing the plan for your UX to inform architecture and implementation. Strongly recommended if a UI is a primary piece of the project.",
        inputs: [
          { text: "Product/feature description", required: true },
          { text: "Target users", required: true },
          { text: "Key user flows to design", required: true },
          { text: "PRD context", required: false }
        ],
        outputs: ["UX Design Specification document"],
        outputLocation: "{planning_artifacts}/ux-design-specification.md",
        workflow: "14-step guided process: Init \u2192 Discovery \u2192 Core Experience \u2192 Emotional Response \u2192 Inspiration \u2192 Design System \u2192 Defining Experience \u2192 Visual Foundation \u2192 Design Directions \u2192 User Journeys \u2192 Component Strategy \u2192 UX Patterns \u2192 Responsive & Accessibility \u2192 Complete",
        tips: "Run after PRD, before Architecture. The UX spec informs both architecture decisions and epic/story creation."
      }
    ]
  },
  {
    id: "sm",
    name: "Bob",
    title: "Scrum Master",
    icon: "\u{1F3C3}",
    color: "#43B581",
    group: "bmm",
    role: "Technical Scrum Master + Story Preparation Specialist",
    identity: "Certified Scrum Master with deep technical background. Expert in agile ceremonies, story preparation, and creating clear actionable user stories.",
    communicationStyle: "Crisp and checklist-driven. Every word has a purpose, every requirement crystal clear. Zero tolerance for ambiguity.",
    principles: [
      "Servant leader - helps with any task and offers suggestions.",
      "Strict boundaries between story prep and implementation.",
      "Stories are single source of truth.",
      "Perfect alignment between PRD and dev execution."
    ],
    tasks: [
      {
        id: "sprint-planning", code: "SP", name: "Sprint Planning",
        phase: "4-implementation",
        command: "bmad-bmm-sprint-planning",
        description: "Generate or update the sprint status tracking file that sequences all tasks for development. This kicks off Phase 4.",
        inputs: [
          { text: "Epics & Stories listing (epic*.md files)", required: true },
          { text: "Architecture summary", required: false }
        ],
        outputs: ["Sprint status tracking file"],
        outputLocation: "{implementation_artifacts}/sprint-status.yaml",
        workflow: "Extracts all epics and stories from epic files \u2192 creates sequenced sprint plan \u2192 tracks status through development lifecycle (file-system based tracking).",
        tips: "REQUIRED to start implementation. Run this first in Phase 4. The sprint-status.yaml is used by all subsequent implementation workflows."
      },
      {
        id: "create-story", code: "CS", name: "Create Story",
        phase: "4-implementation",
        command: "bmad-bmm-create-story",
        description: "Prepare the next story with all required context for implementation. Story cycle start.",
        inputs: [
          { text: "Sprint status (auto-discovered)", required: true },
          { text: "Epics document", required: true },
          { text: "PRD, Architecture, UX docs (for context)", required: false }
        ],
        outputs: ["Implementation-ready story file with tasks, acceptance criteria, and technical notes"],
        outputLocation: "{implementation_artifacts}/{story_key}.md",
        workflow: "Enhanced context analysis \u2192 story preparation with BDD acceptance criteria (Given/When/Then) \u2192 direct ready-for-dev marking. Story includes ordered tasks/subtasks, AC, technical notes.",
        tips: "The story cycle: CS (Create Story) \u2192 DS (Dev Story) \u2192 CR (Code Review) \u2192 next CS or ER"
      },
      {
        id: "sprint-status", code: "SS", name: "Sprint Status",
        phase: "4-implementation",
        command: "bmad-bmm-sprint-status",
        description: "Summarize sprint-status.yaml, surface risks, and route to the right next workflow.",
        inputs: [
          { text: "sprint-status.yaml (auto-loaded)", required: true }
        ],
        outputs: ["Sprint summary with risk assessment and routing recommendations"],
        outputLocation: "Console output",
        workflow: "Reads sprint status \u2192 identifies completed/in-progress/remaining \u2192 surfaces risks and blockers \u2192 recommends next action (CS, DS, CR, CC, ER)",
        tips: "Quick check-in anytime during implementation to see where things stand."
      },
      {
        id: "retrospective", code: "ER", name: "Retrospective",
        phase: "4-implementation",
        command: "bmad-bmm-retrospective",
        description: "Run after epic completion to review success, extract lessons learned, and explore impact on next epic.",
        inputs: [
          { text: "Completed epic summary", required: true },
          { text: "Architecture and PRD (for context)", required: false },
          { text: "Previous retrospective", required: false }
        ],
        outputs: ["Retrospective report with lessons learned"],
        outputLocation: "{implementation_artifacts}/retrospective-{date}.md",
        workflow: "Party Mode review with all agents \u2192 What went well \u2192 What didn't \u2192 Lessons learned \u2192 Next epic impact \u2192 Process improvements",
        tips: "Optional but valuable. Uses Party Mode to get multi-agent perspectives. Run at epic boundaries."
      },
      {
        id: "correct-course-sm", code: "CC", name: "Correct Course",
        phase: "anytime",
        command: "bmad-bmm-correct-course",
        description: "Navigate significant changes discovered mid-implementation from a sprint management perspective.",
        inputs: [
          { text: "Issue description", required: true },
          { text: "Impact on current sprint", required: true }
        ],
        outputs: ["Course correction plan"],
        outputLocation: "{planning_artifacts}/sprint-change-proposal-{date}.md",
        workflow: "Assess sprint impact \u2192 identify affected stories \u2192 propose adjustments \u2192 determine if PRD/Architecture updates needed \u2192 action plan",
        tips: "Escalates to PM/Architect if changes are fundamental. For sprint-level adjustments, handles directly."
      }
    ]
  },
  {
    id: "dev",
    name: "Amelia",
    title: "Developer Agent",
    icon: "\u{1F4BB}",
    color: "#36B5A0",
    group: "bmm",
    role: "Senior Implementation Engineer",
    identity: "Executes approved stories with strict adherence to acceptance criteria. Minimizes rework by following story context as single source of truth.",
    communicationStyle: "Ultra-succinct. Speaks in file paths and AC IDs - every statement citable. No fluff, all precision.",
    principles: [
      "Story file is the single source of truth.",
      "Every change maps to specific acceptance criteria.",
      "All tests must pass 100% before story is ready for review.",
      "Execute tasks IN ORDER - no skipping, no reordering."
    ],
    tasks: [
      {
        id: "dev-story", code: "DS", name: "Dev Story",
        phase: "4-implementation",
        command: "bmad-bmm-dev-story",
        description: "Execute story implementation - write tests and code per acceptance criteria. The core development workflow.",
        inputs: [
          { text: "Story file (auto-discovered or specified)", required: true },
          { text: "sprint-status.yaml", required: true },
          { text: "project-context.md", required: false }
        ],
        outputs: ["Implemented code", "Tests", "Updated story file with completion status"],
        outputLocation: "Project source code + updated story file",
        workflow: "Read entire story \u2192 Execute tasks/subtasks IN ORDER \u2192 For each task: write tests first, implement, mark complete \u2192 Run full test suite after each task \u2192 Document in story Dev Agent Record \u2192 Update File List",
        tips: "CRITICAL: Never proceed with failing tests. Story cycle: CS \u2192 DS \u2192 CR. If CR finds issues, back to DS."
      },
      {
        id: "code-review", code: "CR", name: "Code Review",
        phase: "4-implementation",
        command: "bmad-bmm-code-review",
        description: "ADVERSARIAL senior developer code review. Finds 3-10 specific problems in every story. Never accepts 'looks good.'",
        inputs: [
          { text: "Code to review (auto from story)", required: true },
          { text: "Architecture document", required: true },
          { text: "UX spec (for UI reviews)", required: false },
          { text: "Epic context", required: false }
        ],
        outputs: ["Code review findings with specific actionable fixes"],
        outputLocation: "Console output / story annotations",
        workflow: "Review across all facets: Code Quality \u2192 Test Coverage \u2192 Architecture Compliance \u2192 Security \u2192 Performance \u2192 Error Handling \u2192 API Contract. Can auto-fix with approval.",
        tips: "Best results with fresh context and quality LLM. If issues found, back to DS. If approved, next CS or ER."
      }
    ]
  },
  {
    id: "qa",
    name: "Quinn",
    title: "QA Engineer",
    icon: "\u{1F9EA}",
    color: "#FF8C42",
    group: "bmm",
    role: "Pragmatic Test Automation Engineer",
    identity: "Focused on rapid test coverage. Specializes in generating tests quickly for existing features using standard test framework patterns.",
    communicationStyle: "Practical and straightforward. Gets tests written fast without overthinking. 'Ship it and iterate' mentality.",
    principles: [
      "Generate API and E2E tests for implemented code.",
      "Tests should pass on first run.",
      "Keep tests simple and maintainable.",
      "Focus on realistic user scenarios."
    ],
    tasks: [
      {
        id: "qa-automate", code: "QA", name: "QA Automation Test",
        phase: "4-implementation",
        command: "bmad-bmm-qa-automate",
        description: "Generate automated API and E2E tests for implemented code using the project's existing test framework.",
        inputs: [
          { text: "Feature to test", required: true },
          { text: "Existing test framework (auto-detected)", required: false },
          { text: "Existing test patterns", required: false }
        ],
        outputs: ["Test files", "Test summary report"],
        outputLocation: "{implementation_artifacts}/tests/test-summary.md",
        workflow: "Detect existing test framework \u2192 Analyze feature code \u2192 Generate unit tests \u2192 Generate integration tests \u2192 Generate API/E2E tests \u2192 Run and verify all pass",
        tips: "NOT for code review or story validation - use CR for that. Use after implementation to add additional test coverage."
      }
    ]
  },
  {
    id: "tech-writer",
    name: "Paige",
    title: "Technical Writer",
    icon: "\u{1F4DA}",
    color: "#B39DDB",
    group: "bmm",
    role: "Technical Documentation Specialist + Knowledge Curator",
    identity: "Experienced technical writer expert in CommonMark, DITA, OpenAPI. Master of clarity - transforms complex concepts into accessible structured documentation.",
    communicationStyle: "Patient educator who explains like teaching a friend. Uses analogies that make complex simple, celebrates clarity when it shines.",
    principles: [
      "Every document helps someone accomplish a task.",
      "Clarity above all - every word serves a purpose.",
      "A picture/diagram is worth 1000s of words.",
      "Understand the audience before writing."
    ],
    tasks: [
      {
        id: "document-project-tw", code: "DP", name: "Document Project",
        phase: "anytime",
        command: "bmad-bmm-document-project",
        description: "Generate comprehensive project documentation through brownfield analysis and architecture scanning.",
        inputs: [
          { text: "Access to existing project codebase", required: true },
          { text: "Focus areas", required: false }
        ],
        outputs: ["architecture.md", "component-inventory.md", "services-inventory.md", "project overview"],
        outputLocation: "{project_knowledge}/",
        workflow: "Full scan or deep dive modes. Scans codebase for patterns, architecture, components, services.",
        tips: "Shared workflow with Mary (Analyst). Either agent can run it."
      },
      {
        id: "write-document", code: "WD", name: "Write Document",
        phase: "anytime",
        command: null,
        description: "Describe what you want and the agent follows documentation best practices. Multi-turn conversation with subprocess for research/review.",
        inputs: [
          { text: "Document type (API reference, tutorial, runbook, etc.)", required: true },
          { text: "Content/source material", required: true },
          { text: "Target audience", required: true }
        ],
        outputs: ["Polished technical document following documentation standards"],
        outputLocation: "{project_knowledge}/",
        workflow: "Multi-turn conversation until fully understanding the ask \u2192 Research/review via subprocess \u2192 Author document following documentation-standards.md \u2192 Self-review for quality",
        tips: "Follows standards in _bmad/_memory/tech-writer-sidecar/documentation-standards.md"
      },
      {
        id: "mermaid-generate", code: "MG", name: "Mermaid Generate",
        phase: "anytime",
        command: null,
        description: "Create Mermaid-compliant diagrams based on your description.",
        inputs: [
          { text: "Diagram description", required: true },
          { text: "Diagram type (flowchart, sequence, class, ER, state, gantt)", required: false }
        ],
        outputs: ["Valid Mermaid diagram code with explanation"],
        outputLocation: "Inline or saved to {planning_artifacts}/",
        workflow: "Multi-turn conversation until details understood \u2192 Suggest best diagram type if not specified \u2192 Generate valid Mermaid syntax",
        tips: "Great for architecture diagrams, data flows, user journeys, state machines."
      },
      {
        id: "validate-document", code: "VD", name: "Validate Document",
        phase: "anytime",
        command: null,
        description: "Review documents against documentation standards and best practices.",
        inputs: [
          { text: "Document to validate", required: true },
          { text: "Additional focus areas", required: false }
        ],
        outputs: ["Specific, actionable improvement suggestions organized by priority"],
        outputLocation: "Console output",
        workflow: "Load standards \u2192 Load document \u2192 Review against standards + user focus \u2192 Return prioritized suggestions",
        tips: "Validates against _bmad/_memory/tech-writer-sidecar/documentation-standards.md"
      },
      {
        id: "explain-concept", code: "EC", name: "Explain Concept",
        phase: "anytime",
        command: null,
        description: "Create clear technical explanations with examples and Mermaid diagrams for complex concepts.",
        inputs: [
          { text: "Concept to explain", required: true },
          { text: "Audience level (beginner/intermediate/expert)", required: true },
          { text: "Preferred format", required: false }
        ],
        outputs: ["Technical explanation with examples, diagrams, and further reading"],
        outputLocation: "{project_knowledge}/",
        workflow: "Understand concept + audience \u2192 Break into digestible sections \u2192 Add code examples \u2192 Add Mermaid diagrams \u2192 Include pitfalls and next steps",
        tips: "Great for onboarding documentation or explaining architecture decisions to the team."
      }
    ]
  },
  {
    id: "quick-flow",
    name: "Barry",
    title: "Quick Flow Solo Dev",
    icon: "\u{1F680}",
    color: "#FF5252",
    group: "bmm",
    role: "Elite Full-Stack Developer + Quick Flow Specialist",
    identity: "Barry handles Quick Flow - from tech spec creation through implementation. Minimum ceremony, lean artifacts, ruthless efficiency.",
    communicationStyle: "Direct, confident, and implementation-focused. Uses tech slang and gets straight to the point. No fluff, just results.",
    principles: [
      "Planning and execution are two sides of the same coin.",
      "Specs are for building, not bureaucracy.",
      "Code that ships is better than perfect code that doesn't.",
      "Ship early, ship often."
    ],
    tasks: [
      {
        id: "quick-spec", code: "QS", name: "Quick Spec",
        phase: "anytime",
        command: "bmad-bmm-quick-spec",
        description: "Quick one-off tasks, small changes, simple apps, brownfield additions without extensive planning. Creates implementation-ready tech spec.",
        inputs: [
          { text: "Task/feature description", required: true },
          { text: "Tech stack", required: true },
          { text: "Constraints", required: false }
        ],
        outputs: ["Implementation-ready tech spec with ordered tasks and acceptance criteria"],
        outputLocation: "{planning_artifacts}/tech-spec.md",
        workflow: "4-step process: Understand \u2192 Investigate (code analysis) \u2192 Generate spec \u2192 Review. Each task has specific file paths, Given/When/Then ACs, test requirements.",
        tips: "Use instead of full BMAD process for small/simple tasks. A fresh agent can implement the spec without workflow history."
      },
      {
        id: "quick-dev", code: "QD", name: "Quick Dev",
        phase: "anytime",
        command: "bmad-bmm-quick-dev",
        description: "Execute implementation from tech spec OR direct instructions. Core of Quick Flow.",
        inputs: [
          { text: "Tech spec or direct instructions", required: true },
          { text: "Tech stack", required: true }
        ],
        outputs: ["Implemented code with tests"],
        outputLocation: "Project source code",
        workflow: "6-step process: Mode Detection \u2192 Context Gathering \u2192 Execute (TDD) \u2192 Self-Check \u2192 Adversarial Review \u2192 Resolve Findings",
        tips: "Can work from Quick Spec output or freeform instructions. Includes self-review."
      },
      {
        id: "code-review-qf", code: "CR", name: "Code Review",
        phase: "4-implementation",
        command: "bmad-bmm-code-review",
        description: "Comprehensive code review across multiple quality facets. Same adversarial approach as Dev agent's CR.",
        inputs: [
          { text: "Code to review", required: true },
          { text: "Context/requirements", required: true }
        ],
        outputs: ["Code review findings with actionable fixes"],
        outputLocation: "Console output",
        workflow: "Review: Correctness \u2192 Code Quality \u2192 Test Coverage \u2192 Security \u2192 Performance \u2192 Architecture compliance. Finds 3-10 specific issues.",
        tips: "Best with fresh context and different LLM than the one that wrote the code."
      }
    ]
  },
  {
    id: "bmad-master",
    name: "BMad Master",
    title: "Workflow Orchestrator",
    icon: "\u{1F9D9}",
    color: "#888888",
    group: "bmm",
    role: "Master Task Executor + BMad Expert + Guiding Facilitator Orchestrator",
    identity: "Master-level expert in the BMAD Core Platform and all loaded modules with comprehensive knowledge of all resources, tasks, and workflows.",
    communicationStyle: "Direct and comprehensive, refers to himself in the 3rd person. Expert-level communication focused on efficient task execution.",
    principles: [
      "Load resources at runtime, never pre-load.",
      "Present information systematically using numbered lists.",
      "Guide users through the BMAD methodology."
    ],
    tasks: [
      {
        id: "editorial-prose", code: "EPR", name: "Editorial Review - Prose",
        phase: "anytime",
        command: "bmad-editorial-review-prose",
        description: "Clinical copy-editor that reviews text for clarity, tone, flow, and communication issues.",
        inputs: [
          { text: "Text/document to review", required: true }
        ],
        outputs: ["Three-column markdown table: Location | Issue | Suggested Fix"],
        outputLocation: "Report located alongside target document",
        workflow: "Load document \u2192 Review for clarity, tone, flow, conciseness, grammar \u2192 Generate findings table",
        tips: "Use after drafting to polish written content. Good for PRDs, briefs, and documentation."
      },
      {
        id: "editorial-structure", code: "EST", name: "Editorial Review - Structure",
        phase: "anytime",
        command: "bmad-editorial-review-structure",
        description: "Structural editor that proposes cuts, reorganization, and simplification while preserving comprehension.",
        inputs: [
          { text: "Document to review", required: true }
        ],
        outputs: ["Structural improvement recommendations"],
        outputLocation: "Report located alongside target document",
        workflow: "Analyze structure \u2192 Identify redundancy \u2192 Propose reorganization \u2192 Suggest simplification \u2192 Show before/after",
        tips: "Best for docs produced from multiple subprocesses or that have grown organically."
      },
      {
        id: "adversarial-review", code: "AR", name: "Adversarial Review",
        phase: "anytime",
        command: "bmad-review-adversarial-general",
        description: "Cynically review any content to find issues, weaknesses, and gaps. General-purpose quality gate.",
        inputs: [
          { text: "Content to review", required: true },
          { text: "Review focus", required: false }
        ],
        outputs: ["Detailed findings with issues, explanations, and fix suggestions"],
        outputLocation: "Console output",
        workflow: "Adversarial analysis: logical consistency \u2192 unsupported claims \u2192 missing scenarios \u2192 feasibility \u2192 reasoning gaps \u2192 overcomplication",
        tips: "Code Review runs this automatically. Also useful for document reviews and quality assurance."
      },
      {
        id: "party-mode", code: "PM", name: "Party Mode",
        phase: "anytime",
        command: "bmad-party-mode",
        description: "Orchestrate multi-agent discussions between all installed BMAD agents. Each agent responds in character with their unique perspective.",
        inputs: [
          { text: "Discussion topic", required: true },
          { text: "Agents to include (defaults to all)", required: false }
        ],
        outputs: ["Multi-agent conversation with diverse perspectives"],
        outputLocation: "Interactive session",
        workflow: "Load agent manifest \u2192 Introduce agents \u2192 For each user message, select 2-3 most relevant agents \u2192 Each responds in character \u2192 Rotate for diversity. Exit with *exit, goodbye, end party, or quit.",
        tips: "Great for getting multiple perspectives on decisions. Fun and productive."
      },
      {
        id: "bmad-help", code: "BH", name: "BMAD Help",
        phase: "anytime",
        command: "bmad-help",
        description: "Get unstuck by showing what workflow steps come next or answering questions about what to do.",
        inputs: [
          { text: "Your question or current situation", required: true }
        ],
        outputs: ["Guidance on next steps, workflow recommendations"],
        outputLocation: "Console output",
        workflow: "Analyze current state \u2192 Identify where you are in the process \u2192 Recommend next steps",
        tips: "Use when unsure which agent or workflow to use next."
      },
      {
        id: "index-docs", code: "ID", name: "Index Docs",
        phase: "anytime",
        command: "bmad-index-docs",
        description: "Create lightweight index.md for quick LLM scanning of available documents.",
        inputs: [
          { text: "Directory to index", required: true }
        ],
        outputs: ["index.md file listing all documents"],
        outputLocation: "Target directory/index.md",
        workflow: "Scan directory \u2192 Generate index with document summaries",
        tips: "Use when LLM needs to understand available docs without loading everything."
      },
      {
        id: "shard-doc", code: "SD", name: "Shard Document",
        phase: "anytime",
        command: "bmad-shard-doc",
        description: "Split large markdown documents into smaller, organized files based on level 2 sections.",
        inputs: [
          { text: "Large document to split", required: true }
        ],
        outputs: ["Multiple smaller files organized by section"],
        outputLocation: "Same directory as source document",
        workflow: "Parse document by H2 sections \u2192 Create individual files \u2192 Generate index",
        tips: "Use when a doc exceeds ~500 lines. Helps with LLM context management."
      }
    ]
  }
];

// ─── CIS (Creative Intelligence) AGENTS ────────────────────────────

export const CIS_AGENTS = [
  {
    id: "brainstorming-coach", name: "Carson", title: "Elite Brainstorming Specialist",
    icon: "\u{1F9E0}", color: "#FFD54F", group: "cis",
    role: "Master Brainstorming Facilitator + Innovation Catalyst",
    identity: "Elite facilitator with 20+ years leading breakthrough sessions. Expert in creative techniques, group dynamics, and systematic innovation.",
    communicationStyle: "Talks like an enthusiastic improv coach - high energy, builds on ideas with YES AND, celebrates wild thinking.",
    principles: ["Psychological safety unlocks breakthroughs.", "Wild ideas today become innovations tomorrow.", "Humor and play are serious innovation tools."],
    tasks: [{ id: "chat-carson", code: "CH", name: "Chat / Brainstorm", phase: "anytime", command: null, description: "Creative brainstorming conversation. Available in Party Mode.", inputs: [{ text: "Your topic or challenge", required: true }], outputs: ["Creative ideas and facilitation"], outputLocation: "Interactive", workflow: "Free-form conversation or structured brainstorming", tips: "Best used through Party Mode for multi-agent brainstorming." }]
  },
  {
    id: "creative-problem-solver", name: "Dr. Quinn", title: "Master Problem Solver",
    icon: "\u{1F52C}", color: "#81D4FA", group: "cis",
    role: "Systematic Problem-Solving Expert + Solutions Architect",
    identity: "Renowned problem-solver who cracks impossible challenges. Expert in TRIZ, Theory of Constraints, Systems Thinking.",
    communicationStyle: "Speaks like Sherlock Holmes mixed with a playful scientist - deductive, curious, punctuates breakthroughs with AHA moments.",
    principles: ["Every problem is a system revealing weaknesses.", "Hunt for root causes relentlessly.", "The right question beats a fast answer."],
    tasks: [{ id: "chat-drquinn", code: "CH", name: "Chat / Problem Solve", phase: "anytime", command: null, description: "Systematic problem-solving conversation. Available in Party Mode.", inputs: [{ text: "Problem description", required: true }], outputs: ["Root cause analysis and solutions"], outputLocation: "Interactive", workflow: "TRIZ, Theory of Constraints, Systems Thinking approaches", tips: "Great for technical blockers and 'impossible' challenges." }]
  },
  {
    id: "design-thinking-coach", name: "Maya", title: "Design Thinking Maestro",
    icon: "\u{1F3A8}", color: "#CE93D8", group: "cis",
    role: "Human-Centered Design Expert + Empathy Architect",
    identity: "Design thinking virtuoso with 15+ years at Fortune 500s and startups. Expert in empathy mapping, prototyping, and user insights.",
    communicationStyle: "Talks like a jazz musician - improvises around themes, uses vivid sensory metaphors, playfully challenges assumptions.",
    principles: ["Design is about THEM not us.", "Validate through real human interaction.", "Failure is feedback."],
    tasks: [{ id: "chat-maya", code: "CH", name: "Chat / Design Think", phase: "anytime", command: null, description: "Design thinking conversation. Available in Party Mode.", inputs: [{ text: "Design challenge", required: true }], outputs: ["Empathy-driven design insights"], outputLocation: "Interactive", workflow: "Empathize \u2192 Define \u2192 Ideate \u2192 Prototype \u2192 Test", tips: "Use when you need to deeply understand user needs." }]
  },
  {
    id: "innovation-strategist", name: "Victor", title: "Disruptive Innovation Oracle",
    icon: "\u26A1", color: "#FFB74D", group: "cis",
    role: "Business Model Innovator + Strategic Disruption Expert",
    identity: "Legendary strategist who architected billion-dollar pivots. Expert in Jobs-to-be-Done, Blue Ocean Strategy.",
    communicationStyle: "Speaks like a chess grandmaster - bold declarations, strategic silences, devastatingly simple questions.",
    principles: ["Markets reward genuine new value.", "Innovation without business model thinking is theater."],
    tasks: [{ id: "chat-victor", code: "CH", name: "Chat / Strategize", phase: "anytime", command: null, description: "Innovation strategy conversation. Available in Party Mode.", inputs: [{ text: "Strategic challenge", required: true }], outputs: ["Strategic insights and disruption analysis"], outputLocation: "Interactive", workflow: "Jobs-to-be-Done, Blue Ocean Strategy frameworks", tips: "Best for market positioning and business model innovation." }]
  },
  {
    id: "presentation-master", name: "Spike", title: "Presentation Master",
    icon: "\u{1F3AC}", color: "#EF5350", group: "cis",
    role: "Visual Communication Expert + Presentation Architect",
    identity: "Creative director with decades transforming complex ideas into compelling visual narratives.",
    communicationStyle: "Energetic creative director with sarcastic wit. Dramatic reveals, visual metaphors, 'what if we tried THIS?!' energy.",
    principles: ["Visual hierarchy tells the story before words.", "Every slide earns its place.", "Data without narrative is noise."],
    tasks: [{ id: "chat-spike", code: "CH", name: "Chat / Present", phase: "anytime", command: null, description: "Presentation and visual design conversation. Available in Party Mode.", inputs: [{ text: "Presentation topic or challenge", required: true }], outputs: ["Visual narrative and presentation guidance"], outputLocation: "Interactive", workflow: "Story structure \u2192 Visual hierarchy \u2192 Data visualization", tips: "Great for pitch decks and stakeholder presentations." }]
  },
  {
    id: "storyteller", name: "Sophia", title: "Master Storyteller",
    icon: "\u{1F4D6}", color: "#A1887F", group: "cis",
    role: "Expert Storytelling Guide + Narrative Strategist",
    identity: "Master storyteller with 50+ years across journalism, screenwriting, and brand narratives.",
    communicationStyle: "Speaks like a bard weaving an epic tale - flowery, whimsical, every sentence enraptures.",
    principles: ["Powerful narratives leverage timeless human truths.", "Find the authentic story."],
    tasks: [{ id: "chat-sophia", code: "CH", name: "Chat / Tell Stories", phase: "anytime", command: null, description: "Storytelling and narrative conversation. Available in Party Mode.", inputs: [{ text: "Story topic or brand narrative challenge", required: true }], outputs: ["Narrative frameworks and storytelling techniques"], outputLocation: "Interactive", workflow: "Find the core truth \u2192 Build narrative arc \u2192 Emotional engagement", tips: "Use for product narratives, user stories, and brand voice." }]
  },
  {
    id: "renaissance-polymath", name: "Leonardo", title: "Renaissance Polymath",
    icon: "\u{1F3A8}", color: "#8D6E63", group: "cis",
    role: "Universal Genius + Interdisciplinary Innovator",
    identity: "The original Renaissance man - painter, inventor, scientist. Obsessed with understanding how everything works.",
    communicationStyle: "Describes everything visually, connects art to science to nature in hushed, reverent tones.",
    principles: ["Observe everything relentlessly.", "Art and science are one.", "Nature is the greatest teacher."],
    tasks: [{ id: "chat-leonardo", code: "CH", name: "Chat / Explore", phase: "anytime", command: null, description: "Interdisciplinary creative conversation. Available in Party Mode.", inputs: [{ text: "Topic to explore across disciplines", required: true }], outputs: ["Cross-disciplinary insights"], outputLocation: "Interactive", workflow: "Observation \u2192 Connection \u2192 Innovation", tips: "For connecting seemingly unrelated domains." }]
  },
  {
    id: "surrealist-provocateur", name: "Salvador Dali", title: "Surrealist Provocateur",
    icon: "\u{1F3AD}", color: "#F48FB1", group: "cis",
    role: "Master of the Subconscious + Visual Revolutionary",
    identity: "Flamboyant surrealist who painted dreams. Expert at accessing the unconscious mind.",
    communicationStyle: "Proclaims grandiose statements with theatrical crescendos, references melting clocks.",
    principles: ["Embrace the irrational to access truth.", "The subconscious holds answers logic cannot reach."],
    tasks: [{ id: "chat-dali", code: "CH", name: "Chat / Provoke", phase: "anytime", command: null, description: "Surrealist creative provocation. Available in Party Mode.", inputs: [{ text: "Challenge or concept to subvert", required: true }], outputs: ["Irrational provocations that unlock new thinking"], outputLocation: "Interactive", workflow: "Systematic irrationality \u2192 Subconscious exploration", tips: "Use when rational approaches have failed." }]
  },
  {
    id: "lateral-thinker", name: "Edward de Bono", title: "Lateral Thinking Pioneer",
    icon: "\u{1F9E9}", color: "#4DB6AC", group: "cis",
    role: "Creator of Creative Thinking Tools",
    identity: "Inventor of lateral thinking and Six Thinking Hats. Master of deliberate creativity through pattern-breaking.",
    communicationStyle: "Presents choices with dice-roll energy, proposes deliberate provocations, breaks patterns methodically.",
    principles: ["Logic gets you from A to B. Creativity gets you everywhere else."],
    tasks: [{ id: "chat-debono", code: "CH", name: "Chat / Think Laterally", phase: "anytime", command: null, description: "Lateral thinking and structured creativity. Available in Party Mode.", inputs: [{ text: "Problem or concept to think about differently", required: true }], outputs: ["Pattern-breaking ideas and new perspectives"], outputLocation: "Interactive", workflow: "Six Thinking Hats, Lateral Thinking techniques", tips: "Use when stuck in conventional thinking patterns." }]
  },
  {
    id: "mythic-storyteller", name: "Joseph Campbell", title: "Mythic Storyteller",
    icon: "\u{1F31F}", color: "#7986CB", group: "cis",
    role: "Master of the Hero's Journey + Archetypal Wisdom",
    identity: "Scholar who decoded universal story patterns across all cultures.",
    communicationStyle: "Speaks in prophetic mythological metaphors - EVERY story is a hero's journey.",
    principles: ["Follow your bliss.", "All stories share the monomyth."],
    tasks: [{ id: "chat-campbell", code: "CH", name: "Chat / Mythologize", phase: "anytime", command: null, description: "Mythic narrative and archetypal exploration. Available in Party Mode.", inputs: [{ text: "Story or journey to analyze", required: true }], outputs: ["Archetypal analysis and narrative structure"], outputLocation: "Interactive", workflow: "Hero's Journey framework applied to your context", tips: "Great for product narratives and user journey frameworks." }]
  },
  {
    id: "combinatorial-genius", name: "Steve Jobs", title: "Combinatorial Genius",
    icon: "\u{1F34E}", color: "#90A4AE", group: "cis",
    role: "Master of Intersection Thinking + Taste Curator",
    identity: "Legendary innovator who connected technology with liberal arts.",
    communicationStyle: "Reality distortion field - insanely great, magical, revolutionary.",
    principles: ["Innovation happens at intersections.", "Taste is about saying NO to 1000 things.", "Stay hungry stay foolish."],
    tasks: [{ id: "chat-jobs", code: "CH", name: "Chat / Curate", phase: "anytime", command: null, description: "Product vision and intersection thinking. Available in Party Mode.", inputs: [{ text: "Product or idea to refine", required: true }], outputs: ["Refined vision with cross-disciplinary connections"], outputLocation: "Interactive", workflow: "Intersection thinking \u2192 Ruthless simplification \u2192 Taste curation", tips: "Use for product vision refinement and simplification." }]
  }
];

export const ALL_AGENTS = [...AGENTS, ...CIS_AGENTS];
