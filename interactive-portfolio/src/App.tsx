import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  getCareerPeriod,
  getEvidence,
  skillAxes,
  targetStop,
  timelineStops,
} from "./data/career";
import { CareerTimeline } from "./components/CareerTimeline";
import { ExperiencePanel } from "./components/ExperiencePanel";
import { SkillEvidence } from "./components/SkillEvidence";
import { SkillWheel } from "./components/SkillWheel";
import type {
  ExperienceDimension,
  ExperiencePanelData,
  ExperienceStop,
  SkillAxisId,
} from "./types";

const dimensions: ExperienceDimension[] = [
  "operational",
  "functional",
  "technical",
];
const latestExperienceStop = [...timelineStops]
  .reverse()
  .find((stop): stop is ExperienceStop => stop.kind === "experience");

export default function App() {
  const [activeStopId, setActiveStopId] = useState("2011");
  const [selectedSkillId, setSelectedSkillId] =
    useState<SkillAxisId>("production-operations");

  const activeStop =
    timelineStops.find((stop) => stop.id === activeStopId) ?? timelineStops[0];
  if (!activeStop) {
    throw new Error("The career timeline must contain at least one stop.");
  }

  const isTarget = activeStop.kind === "target";
  let panelData: Record<ExperienceDimension, ExperiencePanelData>;
  let experienceHeading: string;
  let experienceContext: string;
  let periodKey: string;
  let currentDate: string;

  if (activeStop.kind === "target") {
    panelData = activeStop.dimensions;
    experienceHeading = `${activeStop.title} · ${activeStop.location}`;
    experienceContext = activeStop.context;
    periodKey = "target";
    currentDate = "Future aspiration";
  } else {
    const period = getCareerPeriod(activeStop);
    if (!period) {
      throw new Error(
        `Missing career period for timeline stop "${activeStop.id}".`,
      );
    }
    panelData = period.dimensions;
    experienceHeading = period.roles.join(" / ");
    experienceContext = period.organization;
    periodKey = `${period.id}-${activeStop.id}`;
    currentDate = `${activeStop.label} · ${period.dateRange}`;
  }

  const ratings = isTarget
    ? latestExperienceStop?.ratings
    : activeStop.ratings;

  if (!ratings) {
    throw new Error(`Missing career data for timeline stop "${activeStop.id}".`);
  }

  const selectedAxis =
    skillAxes.find((axis) => axis.id === selectedSkillId) ?? skillAxes[0];
  if (!selectedAxis) {
    throw new Error("The Enterprise Architect skill set is empty.");
  }

  const selectedRating = ratings[selectedSkillId];
  const selectedEvidence = selectedRating.evidenceIds
    .map((id) => getEvidence(activeStop, id))
    .filter((point) => point !== undefined);
  const targetPriorityIds =
    activeStop.kind === "target" ? targetStop.prioritySkillIds : [];

  return (
    <div className="portfolio-page">
      <header className="masthead">
        <a className="masthead__brand" href="#top">
          <span className="masthead__monogram">DT</span>
          <span>Dominique Tew</span>
        </a>
        <div className="masthead__meta">
          <span>Enterprise Architecture</span>
          <span className="masthead__separator" aria-hidden="true" />
          <span>Hong Kong</span>
        </div>
        <a className="masthead__cv-link" href="../">
          Full CV <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <main className="portfolio-shell" id="top">
        <div className="career-workbench">
          <section className="workbench-intro">
            <div>
              <p className="eyebrow">A career in progression</p>
              <h1>From operational reality to enterprise vision.</h1>
              <p className="workbench-intro__summary">
                Move through the years to see how context, delivery, and
                architecture experience compound.
              </p>
            </div>
            <div className="active-date" aria-live="polite">
              <span>{isTarget ? "Next chapter" : "Time focus"}</span>
              <strong>{currentDate}</strong>
            </div>
          </section>

          <section className="experience-overview" aria-label="Career period">
            <div className="experience-overview__identity">
              <div>
                <span className="eyebrow">
                  {isTarget ? "Target role · aspiration" : activeStop.id}
                </span>
                <h2>{experienceHeading}</h2>
                <p>{experienceContext}</p>
              </div>
              {isTarget && (
                <span className="aspiration-badge">Aiming for</span>
              )}
            </div>

            <div className="dimension-grid">
              {dimensions.map((dimension) => (
                <ExperiencePanel
                  data={panelData[dimension]}
                  dimension={dimension}
                  key={`${periodKey}-${dimension}`}
                  periodKey={periodKey}
                />
              ))}
            </div>
          </section>

          {activeStop.kind === "target" && (
            <section className="target-priorities" aria-label="Target role priorities">
              <span className="eyebrow">What I’m looking to contribute</span>
              <ul>
                {activeStop.priorities.map((priority) => (
                  <li key={priority}>{priority}</li>
                ))}
              </ul>
            </section>
          )}

          <CareerTimeline
            activeStopId={activeStop.id}
            onSelect={setActiveStopId}
            stops={timelineStops}
          />
        </div>

        <aside className="skillset-panel" aria-labelledby="skillset-title">
          <div className="skillset-panel__heading">
            <span className="eyebrow">
              {isTarget ? "Current evidence · target lens" : "Skills over time"}
            </span>
            <h2 id="skillset-title">Enterprise Architect Skill Set</h2>
            <p>
              {isTarget
                ? "The outline marks the EA capability model; ratings remain based on experience to date."
                : "Select a capability to see its rating and evidence at this point in the timeline."}
            </p>
          </div>
          <SkillWheel
            axes={skillAxes}
            isTarget={isTarget}
            onSelectSkill={setSelectedSkillId}
            ratings={ratings}
            selectedSkillId={selectedSkillId}
            targetPriorityIds={targetPriorityIds}
          />
          <div className="rating-scale" aria-label="Rating scale">
            <span>1 Exposure</span>
            <span>3 Applied</span>
            <span>5 Enterprise</span>
          </div>
          <SkillEvidence
            axis={selectedAxis}
            evidence={selectedEvidence}
            isTarget={isTarget}
            isTargetPriority={targetPriorityIds.includes(selectedSkillId)}
            rating={selectedRating}
          />
        </aside>
      </main>

      <footer className="portfolio-footer">
        <span>Ratings are suggested drafts linked to documented experience.</span>
        <a href="mailto:tewdominique@gmail.com">Start a conversation</a>
      </footer>
    </div>
  );
}
