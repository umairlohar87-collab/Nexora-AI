import type {
  AgentLog,
  AgentStatusInfo,
  ApprovalGate,
  DeliverableReport,
  Mission,
} from "./types";

export const PRESET_MISSIONS: { label: string; instruction: string }[] = [
  {
    label: "SaaS GTM Campaign",
    instruction:
      "Design a Q3 B2B SaaS go-to-market campaign for an AI observability platform with a $25,000 paid acquisition budget, competitive positioning, launch copy, and a 6-week rollout schedule.",
  },
  {
    label: "Competitor Architecture Audit",
    instruction:
      "Conduct a deep technical and pricing audit of our top 4 autonomous agent orchestration competitors, synthesize differentiation gaps, and draft an executive battlecard.",
  },
  {
    label: "Hackathon Operations Plan",
    instruction:
      "Plan a 48-hour global AI developer hackathon for 500 participants including sponsor outreach, cloud credit budgeting, judging rubric, and run-of-show schedule.",
  },
  {
    label: "Enterprise Security Readiness",
    instruction:
      "Evaluate SOC 2 Type II readiness gaps, estimate vendor and tooling costs, draft customer trust FAQ documentation, and build a 90-day remediation calendar.",
  },
];

export const MOCK_MISSIONS: Record<string, Mission> = {
  "msn-gtm-001": {
    id: "msn-gtm-001",
    instruction:
      "Design a Q3 B2B SaaS go-to-market campaign for an AI observability platform with a $25,000 paid acquisition budget, competitive positioning, launch copy, and a 6-week rollout schedule.",
    status: "AWAITING_APPROVAL",
    createdAt: "2026-12-04T09:15:00.000Z",
    tasks: [
      {
        id: "tsk-1",
        missionId: "msn-gtm-001",
        assignedAgent: "researcher",
        objective:
          "Map ICP segments, buyer triggers, and competitor ad spend across Datadog, Arize, and LangSmith.",
        dependsOn: [],
        status: "COMPLETED",
        requiresApproval: false,
        input: {
          vertical: "AI Observability",
          targetSegment: "Series A-C Engineering & ML Leads",
        },
        output: {
          competitorsAnalyzed: 4,
          topChannels: ["LinkedIn Thought Leader Ads", "Developer Podcasts", "GitHub Sponsors"],
          avgCacBenchmark: 1420,
        },
      },
      {
        id: "tsk-2",
        missionId: "msn-gtm-001",
        assignedAgent: "analyst",
        objective:
          "Model $25,000 channel allocation, projected SQL pipeline, and CAC payback thresholds.",
        dependsOn: ["tsk-1"],
        status: "AWAITING_APPROVAL",
        requiresApproval: true,
        input: {
          proposedBudgetCap: 25000,
          targetSqls: 65,
        },
        output: {
          proposedBudget: 25000,
          projectedSqls: 72,
          blendedCpl: 347,
          recommendedSplit: {
            linkedInAds: 12000,
            technicalSponsorships: 8000,
            webinarSeries: 5000,
          },
        },
      },
      {
        id: "tsk-3",
        missionId: "msn-gtm-001",
        assignedAgent: "writer",
        objective:
          "Draft landing page hero copy, 3 outbound sequences, and technical launch blog post.",
        dependsOn: ["tsk-1"],
        status: "EXECUTING",
        requiresApproval: false,
        input: {
          tone: "Technical, authoritative, zero-fluff",
          positioningHook: "Sub-millisecond LLM trace debugging in production",
        },
      },
      {
        id: "tsk-4",
        missionId: "msn-gtm-001",
        assignedAgent: "scheduler",
        objective:
          "Sequence 6-week launch calendar, ad flight dates, and sales enablement checkpoints.",
        dependsOn: ["tsk-2", "tsk-3"],
        status: "STANDBY",
        requiresApproval: false,
        input: {
          launchWindow: "6 weeks",
        },
      },
    ],
  },
  "msn-audit-002": {
    id: "msn-audit-002",
    instruction:
      "Conduct a deep technical and pricing audit of our top 4 autonomous agent orchestration competitors, synthesize differentiation gaps, and draft an executive battlecard.",
    status: "COMPLETED",
    createdAt: "2026-12-03T16:40:00.000Z",
    tasks: [
      {
        id: "tsk-201",
        missionId: "msn-audit-002",
        assignedAgent: "researcher",
        objective:
          "Extract SDK latency benchmarks, pricing tiers, and enterprise SLA terms across 4 competitors.",
        dependsOn: [],
        status: "COMPLETED",
        requiresApproval: false,
        input: { targets: ["CrewOps", "AutoFlow", "LangGrid", "AgentMesh"] },
        output: {
          sourcesVerified: 28,
          pricingModel: "Per-task credit + seat hybrid",
        },
      },
      {
        id: "tsk-202",
        missionId: "msn-audit-002",
        assignedAgent: "analyst",
        objective:
          "Score capability matrix across DAG replay, HITL approval gates, and multi-tenant isolation.",
        dependsOn: ["tsk-201"],
        status: "COMPLETED",
        requiresApproval: false,
        input: { scoringDimensions: 8 },
        output: {
          overallEdgeScore: "94/100",
          primaryMoat: "Native Human-in-the-Loop Budget Governance",
        },
      },
      {
        id: "tsk-203",
        missionId: "msn-audit-002",
        assignedAgent: "writer",
        objective:
          "Compile executive battlecard, objection handling matrix, and board-ready brief.",
        dependsOn: ["tsk-202"],
        status: "COMPLETED",
        requiresApproval: false,
        input: { format: "Executive Brief + Battlecard" },
        output: { wordCount: 2450, sections: 4 },
      },
      {
        id: "tsk-204",
        missionId: "msn-audit-002",
        assignedAgent: "scheduler",
        objective:
          "Schedule monthly competitive refresh cadence and field enablement briefings.",
        dependsOn: ["tsk-203"],
        status: "COMPLETED",
        requiresApproval: false,
        input: { cadence: "Monthly" },
        output: { milestonesScheduled: 4 },
      },
    ],
  },
  "msn-hack-003": {
    id: "msn-hack-003",
    instruction:
      "Plan a 48-hour global AI developer hackathon for 500 participants including sponsor outreach, cloud credit budgeting, judging rubric, and run-of-show schedule.",
    status: "COMPLETED",
    createdAt: "2026-12-01T11:20:00.000Z",
    tasks: [
      {
        id: "tsk-301",
        missionId: "msn-hack-003",
        assignedAgent: "researcher",
        objective: "Benchmark prize structures and developer turnout drivers across top AI hackathons.",
        dependsOn: [],
        status: "COMPLETED",
        requiresApproval: false,
      },
      {
        id: "tsk-302",
        missionId: "msn-hack-003",
        assignedAgent: "analyst",
        objective: "Allocate $18,500 prize pool, GPU credits, and mentor operations budget.",
        dependsOn: ["tsk-301"],
        status: "COMPLETED",
        requiresApproval: true,
        output: { approvedBudget: 18500 },
      },
      {
        id: "tsk-303",
        missionId: "msn-hack-003",
        assignedAgent: "writer",
        objective: "Author participant handbook, sponsor prospectus, and judging rubric.",
        dependsOn: ["tsk-301"],
        status: "COMPLETED",
        requiresApproval: false,
      },
      {
        id: "tsk-304",
        missionId: "msn-hack-003",
        assignedAgent: "scheduler",
        objective: "Build 48-hour run-of-show timeline across Americas, EMEA, and APAC timezones.",
        dependsOn: ["tsk-302", "tsk-303"],
        status: "COMPLETED",
        requiresApproval: false,
      },
    ],
  },
};

export const MOCK_APPROVALS: ApprovalGate[] = [
  {
    id: "gate-gtm-001",
    missionId: "msn-gtm-001",
    taskId: "tsk-2",
    proposedBudget: 25000,
    proposedAction:
      "Commit $25,000 Q3 paid media spend across LinkedIn Thought Leader Ads ($12k), Developer Podcasts ($8k), and Technical Webinar Series ($5k).",
    status: "PENDING",
    missionInstruction: MOCK_MISSIONS["msn-gtm-001"].instruction,
  },
  {
    id: "gate-sec-004",
    missionId: "msn-sec-004",
    taskId: "tsk-402",
    proposedBudget: 14800,
    proposedAction:
      "Authorize annual SOC 2 Type II compliance automation license and external penetration test engagement.",
    status: "PENDING",
    missionInstruction:
      "Evaluate SOC 2 Type II readiness gaps, estimate vendor and tooling costs, and build a 90-day remediation calendar.",
  },
];

export const MOCK_LOGS: Record<string, AgentLog[]> = {
  "msn-gtm-001": [
    {
      id: "log-1",
      missionId: "msn-gtm-001",
      agent: "orchestrator",
      message: "Mission initialized. Decomposed instruction into 4-node execution DAG.",
      level: "info",
      timestamp: "2026-12-04T09:15:02.000Z",
    },
    {
      id: "log-2",
      missionId: "msn-gtm-001",
      taskId: "tsk-1",
      agent: "researcher",
      message: "Scraping competitor positioning and pricing signals across 4 observability vendors.",
      level: "info",
      timestamp: "2026-12-04T09:15:08.000Z",
    },
    {
      id: "log-3",
      missionId: "msn-gtm-001",
      taskId: "tsk-1",
      agent: "researcher",
      message: "Completed ICP signal synthesis: 74% of buyers prioritize latency & PII redaction.",
      level: "success",
      timestamp: "2026-12-04T09:15:24.000Z",
    },
    {
      id: "log-4",
      missionId: "msn-gtm-001",
      taskId: "tsk-2",
      agent: "analyst",
      message: "Calculated optimal $25,000 paid acquisition split yielding projected 72 SQLs.",
      level: "info",
      timestamp: "2026-12-04T09:15:31.000Z",
    },
    {
      id: "log-5",
      missionId: "msn-gtm-001",
      taskId: "tsk-2",
      agent: "system",
      message: "HITL Gate triggered on tsk-2: Budget commitment ($25,000) requires operator approval.",
      level: "warn",
      timestamp: "2026-12-04T09:15:33.000Z",
    },
    {
      id: "log-6",
      missionId: "msn-gtm-001",
      taskId: "tsk-3",
      agent: "writer",
      message: "Generating technical launch blog draft and 3-touch outbound sequence in parallel.",
      level: "info",
      timestamp: "2026-12-04T09:15:39.000Z",
    },
  ],
  "msn-audit-002": [
    {
      id: "log-201",
      missionId: "msn-audit-002",
      agent: "orchestrator",
      message: "Mission msn-audit-002 compiled into 4 sequential DAG stages.",
      level: "info",
      timestamp: "2026-12-03T16:40:01.000Z",
    },
    {
      id: "log-202",
      missionId: "msn-audit-002",
      taskId: "tsk-201",
      agent: "researcher",
      message: "Collected 28 verified benchmark and pricing artifacts across 4 competitors.",
      level: "success",
      timestamp: "2026-12-03T16:40:45.000Z",
    },
    {
      id: "log-203",
      missionId: "msn-audit-002",
      taskId: "tsk-202",
      agent: "analyst",
      message: "Capability matrix scored. NEXORA HITL governance ranked #1 differentiation moat.",
      level: "success",
      timestamp: "2026-12-03T16:41:18.000Z",
    },
    {
      id: "log-204",
      missionId: "msn-audit-002",
      taskId: "tsk-203",
      agent: "writer",
      message: "Executive battlecard and objection matrix compiled (2,450 words).",
      level: "success",
      timestamp: "2026-12-03T16:42:04.000Z",
    },
    {
      id: "log-205",
      missionId: "msn-audit-002",
      taskId: "tsk-204",
      agent: "scheduler",
      message: "Deliverable published to Vault and monthly refresh checkpoints scheduled.",
      level: "success",
      timestamp: "2026-12-03T16:42:19.000Z",
    },
  ],
};

export const MOCK_DELIVERABLES: Record<string, DeliverableReport> = {
  "msn-audit-002": {
    id: "msn-audit-002",
    missionId: "msn-audit-002",
    title: "Autonomous Agent Orchestration: Competitive Architecture Audit",
    instruction: MOCK_MISSIONS["msn-audit-002"].instruction,
    generatedAt: "2026-12-03T16:42:19.000Z",
    executiveSummary:
      "Across the four leading autonomous agent orchestration platforms evaluated, none combine deterministic DAG dependency scheduling with native Human-in-the-Loop (HITL) financial checkpoints out of the box. By positioning NEXORA AI as the governance-first workforce engine for high-stakes enterprise workflows, sales teams can capture a 2.4x higher ACV against developer-only frameworks while reducing procurement security friction.",
    strategicRecommendations: [
      "Lead enterprise demos with live HITL Approval Gates showing editable budget caps before downstream execution resumes.",
      "Introduce transparent per-mission predictability tiers rather than opaque token-multiplier billing used by CrewOps and AutoFlow.",
      "Publish reproducible sub-second SSE telemetry benchmarks highlighting real-time DAG observability.",
      "Arm account executives with a 1-page migration blueprint for teams outgrowing unmonitored Python agent scripts.",
    ],
    budget: [
      {
        category: "Competitive Telemetry & Benchmark Lab",
        owner: "researcher",
        allocation: 3200,
        cadence: "One-time",
        notes: "Cloud sandbox credits and synthetic workload test harness.",
      },
      {
        category: "Interactive Battlecard & ROI Calculator",
        owner: "analyst",
        allocation: 4500,
        cadence: "Q1 Build",
        notes: "TCO comparison model for enterprise procurement teams.",
      },
      {
        category: "Technical Whitepaper & Migration Guides",
        owner: "writer",
        allocation: 3800,
        cadence: "Q1 Launch",
        notes: "Includes architecture diagrams and security brief.",
      },
      {
        category: "Field Sales Enablement & Refresh Cadence",
        owner: "scheduler",
        allocation: 1500,
        cadence: "Monthly",
        notes: "Automated competitive changelog digests and SE drills.",
      },
    ],
    timeline: [
      {
        phase: "Phase 1: Discovery",
        window: "Week 1 – Week 2",
        milestone: "Baseline Pricing & Latency Benchmarks Locked",
        leadAgent: "researcher",
        deliverable: "Verified 28-source competitive dataset",
      },
      {
        phase: "Phase 2: Synthesis",
        window: "Week 3",
        milestone: "8-Dimension Capability & Moat Matrix",
        leadAgent: "analyst",
        deliverable: "Weighted scoring rubric & TCO model",
      },
      {
        phase: "Phase 3: Enablement",
        window: "Week 4 – Week 5",
        milestone: "Executive Battlecard & Objection Playbook",
        leadAgent: "writer",
        deliverable: "Print-ready PDF brief & talk tracks",
      },
      {
        phase: "Phase 4: Cadence",
        window: "Week 6+",
        milestone: "Automated Monthly Refresh & Win/Loss Sync",
        leadAgent: "scheduler",
        deliverable: "Recurring intelligence calendar",
      },
    ],
  },
  "msn-hack-003": {
    id: "msn-hack-003",
    missionId: "msn-hack-003",
    title: "Global AI Developer Hackathon — 48-Hour Operations Blueprint",
    instruction: MOCK_MISSIONS["msn-hack-003"].instruction,
    generatedAt: "2026-12-01T11:38:00.000Z",
    executiveSummary:
      "A 48-hour hybrid global hackathon targeting 500 builders can be executed within an $18,500 operational budget by pairing cloud inference partner credits with tiered cash bounties. Staggered kickoff windows across Americas, EMEA, and APAC maximize live mentor coverage while maintaining a unified final demo ceremony.",
    strategicRecommendations: [
      "Require teams to submit a 90-second architecture walkthrough alongside repository links to streamline finalist judging.",
      "Pre-provision sandbox API keys 24 hours prior to kickoff to eliminate onboarding bottlenecks during hour one.",
      "Anchor judging rubric around 40% Real-World Reliability, 30% Technical Depth, 20% UX Craft, and 10% Presentation.",
    ],
    budget: [
      {
        category: "Grand Prize & Track Bounties",
        owner: "analyst",
        allocation: 10000,
        cadence: "Event Payout",
        notes: "$5k Grand, $3k Runner-Up, $2k Best Agentic UX.",
      },
      {
        category: "Cloud & Inference Compute Pool",
        owner: "Operations",
        allocation: 4500,
        cadence: "48-Hour Cap",
        notes: "Hard per-team spend guardrails via API gateway.",
      },
      {
        category: "Developer Marketing & Starter Kits",
        owner: "writer",
        allocation: 2200,
        cadence: "Pre-Event",
        notes: "Landing microsite, starter templates, and swag kits.",
      },
      {
        category: "Live Broadcast & Mentor Shifts",
        owner: "scheduler",
        allocation: 1800,
        cadence: "Event Weekend",
        notes: "Stream tooling and 24/7 Discord triage rotation.",
      },
    ],
    timeline: [
      {
        phase: "Phase 1: Mobilize",
        window: "T-21 to T-14 Days",
        milestone: "Sponsor & Compute Commitments Finalized",
        leadAgent: "researcher",
        deliverable: "Confirmed partner roster & API credit pool",
      },
      {
        phase: "Phase 2: Publish",
        window: "T-14 to T-3 Days",
        milestone: "Participant Handbook & Starter Repos Live",
        leadAgent: "writer",
        deliverable: "Registration portal & judging rubric",
      },
      {
        phase: "Phase 3: Build Sprint",
        window: "Hours 0 – 48",
        milestone: "Global Hacking Window & Checkpoint Office Hours",
        leadAgent: "scheduler",
        deliverable: "500-builder run-of-show & submission freeze",
      },
      {
        phase: "Phase 4: Awards",
        window: "T+2 Days",
        milestone: "Finalist Demos, Payouts & Case Studies",
        leadAgent: "analyst",
        deliverable: "Post-mortem metrics & winner showcase",
      },
    ],
  },
  "msn-gtm-001": {
    id: "msn-gtm-001",
    missionId: "msn-gtm-001",
    title: "Q3 B2B SaaS Go-To-Market Campaign — AI Observability Launch",
    instruction: MOCK_MISSIONS["msn-gtm-001"].instruction,
    generatedAt: "2026-12-04T09:20:00.000Z",
    executiveSummary:
      "Deploying a $25,000 paid acquisition budget across LinkedIn Thought Leader Ads, technical developer podcasts, and interactive architecture webinars projects 72 qualified enterprise SQLs at a $347 blended CPL. Messaging centers on sub-millisecond trace visibility and deterministic PII redaction for production LLM pipelines.",
    strategicRecommendations: [
      "Gate paid spend behind the HITL approval threshold before activating Week 2 LinkedIn ad flights.",
      "Repurpose engineering benchmark deep dives into 60-second LinkedIn video clips featuring founding engineers.",
      "Pair outbound sequences with an interactive trace latency calculator to drive high-intent demo bookings.",
    ],
    budget: [
      {
        category: "LinkedIn Thought Leader Ads",
        owner: "analyst",
        allocation: 12000,
        cadence: "Weeks 1–6",
        notes: "Targeted at VP Engineering & Staff ML titles.",
      },
      {
        category: "Developer Podcast Sponsorships",
        owner: "researcher",
        allocation: 8000,
        cadence: "Weeks 2–5",
        notes: "4 mid-roll host reads on top AI engineering shows.",
      },
      {
        category: "Live Architecture Webinar Series",
        owner: "writer",
        allocation: 5000,
        cadence: "Weeks 3–6",
        notes: "Co-hosted technical deep dive + follow-up assets.",
      },
    ],
    timeline: [
      {
        phase: "Phase 1: Positioning",
        window: "Week 1",
        milestone: "ICP & Competitive Messaging Lock",
        leadAgent: "researcher",
        deliverable: "Competitive battlecard & ICP brief",
      },
      {
        phase: "Phase 2: Creative",
        window: "Week 2",
        milestone: "Landing Page & Outbound Sequences Live",
        leadAgent: "writer",
        deliverable: "Launch blog, hero copy & 3 sequences",
      },
      {
        phase: "Phase 3: Paid Flight",
        window: "Weeks 3 – 5",
        milestone: "Multi-Channel Paid & Podcast Activation",
        leadAgent: "analyst",
        deliverable: "Weekly CAC & SQL pacing dashboard",
      },
      {
        phase: "Phase 4: Conversion",
        window: "Week 6",
        milestone: "Executive Webinar & Pipeline Review",
        leadAgent: "scheduler",
        deliverable: "72 SQL pipeline attribution report",
      },
    ],
  },
};

export const MOCK_AGENTS: AgentStatusInfo[] = [
  {
    role: "researcher",
    name: "Atlas Researcher",
    specialty: "Market & Technical Intelligence",
    description:
      "Discovers competitive benchmarks, pricing structures, ICP buying signals, and verifiable external sources.",
    status: "COMPLETED",
    activeMissionId: "msn-gtm-001",
    completedTasks: 42,
  },
  {
    role: "analyst",
    name: "Vector Analyst",
    specialty: "Financial Modeling & Risk Gates",
    description:
      "Models budget allocations, CAC/ROI projections, and triggers Human-in-the-Loop approval gates on high-impact spend.",
    status: "AWAITING_APPROVAL",
    activeMissionId: "msn-gtm-001",
    completedTasks: 31,
  },
  {
    role: "writer",
    name: "Quill Writer",
    specialty: "Executive & Technical Synthesis",
    description:
      "Compiles structured strategic briefs, launch copy, battlecards, and print-ready deliverable reports.",
    status: "EXECUTING",
    activeMissionId: "msn-gtm-001",
    completedTasks: 38,
  },
  {
    role: "scheduler",
    name: "Chronos Scheduler",
    specialty: "Timeline & Dependency Orchestration",
    description:
      "Translates approved plans into phased milestone roadmaps, campaign flights, and recurring operational cadences.",
    status: "STANDBY",
    activeMissionId: "msn-gtm-001",
    completedTasks: 27,
  },
];

const STORAGE_KEY = "nexora_mock_missions_v1";

export function loadStoredMockMissions(): Record<string, Mission> {
  if (typeof window === "undefined") {
    return { ...MOCK_MISSIONS };
  }
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...MOCK_MISSIONS };
    const parsed = JSON.parse(raw) as Record<string, Mission>;
    return { ...MOCK_MISSIONS, ...parsed };
  } catch {
    return { ...MOCK_MISSIONS };
  }
}

export function saveStoredMockMission(mission: Mission): void {
  if (typeof window === "undefined") return;
  try {
    const current = loadStoredMockMissions();
    current[mission.id] = mission;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}
