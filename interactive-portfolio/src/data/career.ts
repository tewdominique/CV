import type {
  CareerPeriod,
  ExperienceDimension,
  ExperiencePanelData,
  SkillAxis,
  SkillAxisId,
  SkillRating,
  TargetStop,
  TimelineStop,
} from "../types";

export const skillAxes: SkillAxis[] = [
  { id: "leadership", label: "Leadership", color: "#168ec2" },
  {
    id: "production-operations",
    label: "Production & Operation",
    color: "#7569ad",
  },
  { id: "vision", label: "Vision", color: "#315e7b" },
  { id: "facilitator", label: "Facilitator", color: "#777777" },
  {
    id: "security-compliance",
    label: "Security & Compliance",
    color: "#e95743",
  },
  { id: "client-focus", label: "Client Focus", color: "#11a8b0" },
  { id: "governance", label: "Governance", color: "#efa94f" },
];

const noRating = (): SkillRating => ({
  level: null,
  rationale: "No evidence is assigned to this point in the timeline.",
  evidenceIds: [],
  status: "not-evidenced",
});

const rating = (
  level: 1 | 2 | 3 | 4 | 5,
  rationale: string,
  evidenceIds: string[],
): SkillRating => ({ level, rationale, evidenceIds, status: "draft" });

function skillRatings(
  values: Partial<Record<SkillAxisId, SkillRating>>,
): Record<SkillAxisId, SkillRating> {
  return {
    leadership: values.leadership ?? noRating(),
    "production-operations":
      values["production-operations"] ?? noRating(),
    vision: values.vision ?? noRating(),
    facilitator: values.facilitator ?? noRating(),
    "security-compliance": values["security-compliance"] ?? noRating(),
    "client-focus": values["client-focus"] ?? noRating(),
    governance: values.governance ?? noRating(),
  };
}

const productionEvidence = [
  {
    id: "production-support",
    title: "Mission-critical Forex operations",
    evidence:
      "Managed mission-critical systems across multiple business units, building experience with legacy constraints, operational risk, and cross-system dependencies.",
    source: "experience",
  },
] as const;

const deliveryEvidence = [
  {
    id: "agile-transformation",
    title: "Agile transformation and team alignment",
    evidence:
      "Acted as a change agent for agile transformation, improving team alignment, delivery cadence, and cross-functional collaboration.",
    source: "experience",
  },
  {
    id: "front-office-workflows",
    title: "End-to-end front-office workflows",
    evidence:
      "Delivered workflows across pricing, execution, booking, and documentation, reducing fragmentation between Sales, Trading, and Operations.",
    source: "experience",
  },
  {
    id: "observability",
    title: "Observability and analytics",
    evidence:
      "Built observability and analytics pipelines that improved transparency across teams and systems.",
    source: "experience",
  },
] as const;

const architectureEvidence = [
  {
    id: "enterprise-roadmap",
    title: "APAC target-state roadmaps",
    evidence:
      "Assessed APAC Forex and Equities technology and defined target-state architectures and multi-year roadmaps.",
    source: "experience",
  },
  {
    id: "transformation-investment",
    title: "Transformation investment",
    evidence:
      "Built business cases and prioritization frameworks for more than €30M in transformation initiatives.",
    source: "experience",
  },
  {
    id: "cloud-adoption",
    title: "Cloud adoption and platform modernization",
    evidence:
      "Led APAC cloud-adoption strategy and designed low-latency OMS/EMS and pre-trade modernization.",
    source: "experience",
  },
  {
    id: "architecture-governance",
    title: "Architecture principles and design authority",
    evidence:
      "Defined architecture principles, green-asset frameworks, and design-authority processes.",
    source: "experience",
  },
  {
    id: "security-skills",
    title: "Security and compliance skills",
    evidence: "The skills inventory lists IAM and NIST.",
    source: "skills",
  },
] as const;

function panels(
  operational: ExperiencePanelData,
  functional: ExperiencePanelData,
  technical: ExperiencePanelData,
): Record<ExperienceDimension, ExperiencePanelData> {
  return { operational, functional, technical };
}

export const careerPeriods: CareerPeriod[] = [
  {
    id: "production",
    dateRange: "2011–2017",
    roles: ["Production Team Leader / Support Analyst · Forex"],
    organization: "Société Générale CIB · Paris & Hong Kong",
    dimensions: panels(
      {
        context:
          "Mission-critical Forex systems serving multiple business units.",
        challenges: [
          "Legacy constraints",
          "Operational risk",
          "Cross-system dependencies",
        ],
        tasks: [
          "Managed production systems across business units.",
          "Built a ground-level view of operational impact.",
        ],
        capabilities: [
          "Production operations",
          "Operational risk awareness",
        ],
      },
      {
        context:
          "Forex technology with dependencies across business units and systems.",
        challenges: [
          "Understand how changes affect connected teams and workflows.",
        ],
        tasks: [
          "Supported systems used across multiple business units.",
        ],
        capabilities: [
          "Cross-business context",
          "Systems dependency awareness",
        ],
      },
      {
        context: "Legacy Forex applications in a mission-critical environment.",
        challenges: [
          "Balance system constraints with operational continuity.",
        ],
        tasks: [
          "Worked across support and production team leadership.",
        ],
        capabilities: [
          "Legacy landscape understanding",
          "Production support perspective",
        ],
      },
    ),
    evidence: [...productionEvidence],
  },
  {
    id: "delivery",
    dateRange: "2018–2023 · role transition in 2020",
    roles: [
      "Scrum Master · Forex & Rates Exotics",
      "Front Office Developer · Equity Exotics",
    ],
    organization: "Société Générale CIB · Paris & Hong Kong",
    dimensions: panels(
      {
        context:
          "A transition from agile delivery leadership to hands-on front-office engineering.",
        challenges: [
          "Improve cross-functional delivery and reduce workflow fragmentation.",
        ],
        tasks: [
          "Supported agile transformation.",
          "Delivered connected workflows across the front-office value chain.",
        ],
        capabilities: [
          "Delivery leadership",
          "Cross-functional collaboration",
        ],
      },
      {
        context:
          "Forex & Rates Exotics, then Equity Exotics across Sales, Trading, and Operations.",
        challenges: [
          "Connect pricing, execution, booking, and documentation.",
        ],
        tasks: [
          "Improved team alignment and delivery cadence.",
          "Delivered end-to-end workflows.",
        ],
        capabilities: [
          "Business workflow understanding",
          "Client and stakeholder focus",
        ],
      },
      {
        context:
          "Front-office application workflows and system-to-system visibility.",
        challenges: [
          "Make workflow behavior and cross-team activity more transparent.",
        ],
        tasks: [
          "Built observability and analytics pipelines.",
        ],
        capabilities: [
          "Workflow integration",
          "Observability",
          "Analytics",
        ],
      },
    ),
    evidence: [...deliveryEvidence],
  },
  {
    id: "architecture",
    dateRange: "2024–Present",
    roles: ["Enterprise Architect · APAC CIO Office"],
    organization: "Société Générale CIB · Hong Kong",
    dimensions: panels(
      {
        context:
          "APAC technology strategy across Forex and Equities, aligned with group direction.",
        challenges: [
          "Duplicated systems",
          "Legacy bottlenecks",
          "Integration gaps",
        ],
        tasks: [
          "Assess the landscape and shape actionable roadmaps.",
          "Connect investment to strategy and measurable outcomes.",
        ],
        capabilities: [
          "Architecture leadership",
          "Business-aligned investment",
          "Transformation prioritization",
        ],
      },
      {
        context:
          "Forex and Equities platforms, including trading and pre-trade workflows.",
        challenges: [
          "Improve interoperability and simplify a fragmented portfolio.",
        ],
        tasks: [
          "Build cases for €30M+ in transformation initiatives.",
          "Align regional decisions with group principles.",
        ],
        capabilities: [
          "Client and business focus",
          "Target-state architecture",
          "Multi-year planning",
        ],
      },
      {
        context:
          "APAC hosting strategy, OMS/EMS, pre-trade platforms, and system cartography.",
        challenges: [
          "Modernize legacy components while reducing operational complexity.",
        ],
        tasks: [
          "Lead cloud-adoption strategy.",
          "Establish architecture references and design-authority processes.",
        ],
        capabilities: [
          "Cloud adoption",
          "Portfolio simplification",
          "Architecture governance",
        ],
      },
    ),
    evidence: [...architectureEvidence],
  },
];

const productionRatings = {
  leadership: rating(
    2,
    "Production team leadership is part of the documented role; rating is a draft.",
    ["production-support"],
  ),
  "production-operations": rating(
    2,
    "Early operational experience in mission-critical Forex systems.",
    ["production-support"],
  ),
  "client-focus": rating(
    1,
    "Experience supporting systems used by multiple business units.",
    ["production-support"],
  ),
};

const deliveryRatings = {
  leadership: rating(
    4,
    "Led agile change and improved cross-functional delivery; draft rating.",
    ["agile-transformation"],
  ),
  "production-operations": rating(
    4,
    "Carries forward the mission-critical operational perspective.",
    ["production-support"],
  ),
  facilitator: rating(
    4,
    "Acted as a change agent for agile transformation.",
    ["agile-transformation"],
  ),
  "client-focus": rating(
    4,
    "Connected work across Sales, Trading, and Operations.",
    ["front-office-workflows"],
  ),
};

const architectureRatings = {
  leadership: rating(
    4,
    "Shapes APAC architecture direction and coordinates regional decisions.",
    ["enterprise-roadmap", "transformation-investment"],
  ),
  "production-operations": rating(
    4,
    "Uses operational constraints to shape feasible target-state roadmaps.",
    ["production-support", "cloud-adoption"],
  ),
  vision: rating(
    5,
    "Sets target states and multi-year roadmaps tied to business strategy; suggested draft rating.",
    ["enterprise-roadmap", "transformation-investment"],
  ),
  facilitator: rating(
    4,
    "Aligns stakeholders through architecture references and design authority.",
    ["architecture-governance"],
  ),
  "security-compliance": rating(
    2,
    "The skills inventory lists IAM and NIST; no specific project evidence is assigned.",
    ["security-skills"],
  ),
  "client-focus": rating(
    5,
    "Connects technology investment and architecture to business priorities; suggested draft rating.",
    ["enterprise-roadmap", "transformation-investment"],
  ),
  governance: rating(
    4,
    "Defined architecture principles and design-authority processes.",
    ["architecture-governance"],
  ),
};

export const targetStop: TargetStop = {
  id: "target",
  label: "Target",
  description:
    "Target role aspiration: Senior Enterprise Architect or Chief Architect in Hong Kong",
  kind: "target",
  title: "Senior Enterprise Architect / Chief Architect",
  location: "Hong Kong",
  context:
    "The next role is an aspiration: a strategic architecture mandate in finance or technology, with investment and transformation at scale.",
  priorities: [
    "Connect business ambition, architecture, and investment.",
    "Turn complex landscapes into actionable roadmaps.",
    "Make modernization and integration practical to deliver.",
    "Work with organizations ready to industrialize at scale.",
  ],
  dimensions: panels(
    {
      context: "A clear architecture mandate with access to decision-makers.",
      challenges: [
        "Connect leadership intent to practical, coordinated execution.",
      ],
      tasks: [
        "Align business ambition, investment choices, and delivery.",
      ],
      capabilities: [
        "Strategic alignment",
        "Transformation leadership",
      ],
    },
    {
      context: "Finance or technology organizations in Hong Kong.",
      challenges: [
        "Turn organizational priorities into a coherent transformation direction.",
      ],
      tasks: [
        "Shape investment cases and cross-domain roadmaps.",
      ],
      capabilities: [
        "Client and business focus",
        "Stakeholder alignment",
      ],
    },
    {
      context: "Enterprise architecture connected to implementation.",
      challenges: [
        "Modernize and scale without separating architecture from delivery.",
      ],
      tasks: [
        "Guide interoperable platforms and sustainable change.",
      ],
      capabilities: [
        "Target-state architecture",
        "Delivery-aware modernization",
      ],
    },
  ),
  prioritySkillIds: skillAxes.map((axis) => axis.id),
};

export const timelineStops: TimelineStop[] = [
  {
    id: "2011",
    label: "2011",
    description:
      "Start of the documented Production Team Leader and Support Analyst period",
    kind: "experience",
    year: 2011,
    periodId: "production",
    ratings: skillRatings(productionRatings),
  },
  {
    id: "2014",
    label: "2014",
    description:
      "Midpoint within the documented 2011 to 2017 production role; no distinct 2014 event is asserted",
    kind: "experience",
    year: 2014,
    periodId: "production",
    ratings: skillRatings(productionRatings),
  },
  {
    id: "2017",
    label: "2017",
    description:
      "End of the documented Production Team Leader and Support Analyst period",
    kind: "experience",
    year: 2017,
    periodId: "production",
    ratings: skillRatings(productionRatings),
  },
  {
    id: "2020",
    label: "2020",
    description:
      "Transition from Scrum Master to Front Office Developer",
    kind: "experience",
    year: 2020,
    periodId: "delivery",
    ratings: skillRatings(deliveryRatings),
  },
  {
    id: "2024",
    label: "2024",
    description: "Start of the documented Enterprise Architect role",
    kind: "experience",
    year: 2024,
    periodId: "architecture",
    ratings: skillRatings(architectureRatings),
  },
  targetStop,
];

export function getCareerPeriod(stop: TimelineStop): CareerPeriod | undefined {
  return stop.kind === "experience"
    ? careerPeriods.find((period) => period.id === stop.periodId)
    : undefined;
}

export function getEvidence(
  stop: TimelineStop,
  evidenceId: string,
): CareerPeriod["evidence"][number] | undefined {
  if (stop.kind === "experience") {
    const activeIndex = careerPeriods.findIndex(
      (period) => period.id === stop.periodId,
    );
    return careerPeriods
      .slice(0, activeIndex + 1)
      .flatMap((period) => period.evidence)
      .find((point) => point.id === evidenceId);
  }

  return careerPeriods
    .flatMap((period) => period.evidence)
    .find((point) => point.id === evidenceId);
}
