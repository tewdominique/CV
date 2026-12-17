export type SkillAxisId =
  | "leadership"
  | "production-operations"
  | "vision"
  | "facilitator"
  | "security-compliance"
  | "client-focus"
  | "governance";

export type ExperienceDimension = "operational" | "functional" | "technical";
export type RatingLevel = 1 | 2 | 3 | 4 | 5;

export type SkillRating = {
  level: RatingLevel | null;
  rationale: string;
  evidenceIds: string[];
  status: "draft" | "not-evidenced";
};

export type ExperiencePanelData = {
  context: string;
  challenges: string[];
  tasks: string[];
  capabilities: string[];
};

export type EvidencePoint = {
  id: string;
  title: string;
  evidence: string;
  source: "experience" | "skills";
};

export type CareerPeriod = {
  id: string;
  dateRange: string;
  roles: string[];
  organization: string;
  dimensions: Record<ExperienceDimension, ExperiencePanelData>;
  evidence: EvidencePoint[];
};

export type ExperienceStop = {
  id: string;
  label: string;
  description: string;
  kind: "experience";
  year: number;
  periodId: string;
  ratings: Record<SkillAxisId, SkillRating>;
};

export type TargetStop = {
  id: "target";
  label: "Target";
  description: string;
  kind: "target";
  title: string;
  location: string;
  context: string;
  priorities: string[];
  dimensions: Record<ExperienceDimension, ExperiencePanelData>;
  prioritySkillIds: SkillAxisId[];
};

export type TimelineStop = ExperienceStop | TargetStop;

export type SkillAxis = {
  id: SkillAxisId;
  label: string;
  color: string;
};
