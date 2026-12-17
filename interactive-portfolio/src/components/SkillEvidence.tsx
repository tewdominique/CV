import type { EvidencePoint, SkillAxis, SkillRating } from "../types";

type SkillEvidenceProps = {
  axis: SkillAxis;
  rating: SkillRating;
  evidence: EvidencePoint[];
  isTarget: boolean;
  isTargetPriority: boolean;
};

const ratingLabels = [
  "Exposure",
  "Working knowledge",
  "Applied delivery",
  "Led across teams",
  "Strategic / enterprise",
];

export function SkillEvidence({
  axis,
  rating,
  evidence,
  isTarget,
  isTargetPriority,
}: SkillEvidenceProps) {
  const level = rating.level;

  return (
    <section className="skill-evidence" aria-live="polite">
      <div className="skill-evidence__heading">
        <span className="skill-evidence__swatch" style={{ backgroundColor: axis.color }} />
        <div>
          <p className="eyebrow">{isTargetPriority ? "Target role lens" : "Selected capability"}</p>
          <h3>{axis.label}</h3>
        </div>
        {level !== null && (
          <strong className="skill-evidence__score">{level}<small>/5</small></strong>
        )}
      </div>
      {level === null ? (
        <p className="skill-evidence__rationale">
          There is no mapped evidence for this capability at this point in the
          timeline.
        </p>
      ) : (
        <>
          <div
            className="rating-meter"
            role="img"
            aria-label={`Draft rating ${level} out of 5: ${ratingLabels[level - 1]}`}
          >
            {ratingLabels.map((label, index) => (
              <span
                className={index < level ? "is-filled" : ""}
                key={label}
                title={label}
              />
            ))}
          </div>
          <p className="rating-caption">
            {ratingLabels[level - 1]} · proposed evidence rating
          </p>
          <p className="skill-evidence__rationale">{rating.rationale}</p>
        </>
      )}
      {isTarget && (
        <p className="skill-evidence__target-note">
          Your current evidence rating is shown; the target role lens is not an
          achieved capability claim.
        </p>
      )}
      {evidence.length > 0 && (
        <div className="skill-evidence__proof">
          <h4>Supporting experience</h4>
          <ul>
            {evidence.map((point) => (
              <li key={point.id}>
                <strong>{point.title}</strong>
                <p>{point.evidence}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="skill-evidence__draft-note">
        Suggested ratings are drafts for review, not a validated assessment.
      </p>
    </section>
  );
}
