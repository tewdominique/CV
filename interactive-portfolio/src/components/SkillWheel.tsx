import type { CSSProperties } from "react";
import type { SkillAxis, SkillAxisId, SkillRating } from "../types";

type SkillWheelProps = {
  axes: SkillAxis[];
  ratings: Record<SkillAxisId, SkillRating>;
  selectedSkillId: SkillAxisId;
  isTarget: boolean;
  targetPriorityIds: SkillAxisId[];
  onSelectSkill: (id: SkillAxisId) => void;
};

export function SkillWheel({
  axes,
  ratings,
  selectedSkillId,
  isTarget,
  targetPriorityIds,
  onSelectSkill,
}: SkillWheelProps) {
  return (
    <div className="skill-wheel" role="group" aria-label="Enterprise Architect skill set">
      {axes.map((axis) => {
        const rating = ratings[axis.id];
        const isSelected = axis.id === selectedSkillId;
        const isTargetPriority =
          isTarget && targetPriorityIds.includes(axis.id);
        const skillColorStyle: CSSProperties & {
          "--skill-color": string;
        } = { "--skill-color": axis.color };
        const ratingLabel =
          rating.level === null
            ? "Not yet evidenced"
            : `Draft rating ${rating.level} out of 5`;

        return (
          <button
            aria-label={`${axis.label}: ${ratingLabel}${isTargetPriority ? ", target role priority" : ""}`}
            aria-pressed={isSelected}
            className={`skill-cell skill-cell--${axis.id}${isSelected ? " is-selected" : ""}${isTargetPriority ? " is-target-priority" : ""}`}
            data-level={rating.level ?? "none"}
            key={axis.id}
            onClick={() => onSelectSkill(axis.id)}
            style={skillColorStyle}
            type="button"
          >
            <span className="skill-cell__label">{axis.label}</span>
            <span className="skill-cell__rating">
              {rating.level === null ? "—" : `${rating.level}/5`}
            </span>
            {isTargetPriority && (
              <span className="skill-cell__priority">EA role lens</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
