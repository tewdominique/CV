import { useMemo } from "react";
import type { TimelineStop } from "../types";

type CareerTimelineProps = {
  stops: TimelineStop[];
  activeStopId: string;
  onSelect: (id: string) => void;
};

export function CareerTimeline({
  stops,
  activeStopId,
  onSelect,
}: CareerTimelineProps) {
  const activeIndex = Math.max(
    0,
    stops.findIndex((stop) => stop.id === activeStopId),
  );
  const activeStop = stops[activeIndex];
  const progress = useMemo(
    () => (stops.length <= 1 ? 0 : (activeIndex / (stops.length - 1)) * 100),
    [activeIndex, stops.length],
  );
  const cursorPosition = 5 + progress * 0.9;
  const ariaValue = activeStop.description;

  return (
    <section className="timeline-section" aria-labelledby="timeline-title">
      <div className="timeline-heading">
        <div>
          <p className="eyebrow">Career timeline</p>
          <h2 id="timeline-title">Move through the experience</h2>
        </div>
        <p className="timeline-instruction">
          Drag the cursor or use the arrow keys
        </p>
      </div>
      <div className="timeline-rail">
        <div className="timeline-track" aria-hidden="true">
          <span className="timeline-track__fill" style={{ width: `${progress}%` }} />
        </div>
        {stops.map((stop, index) => {
          const position = 5 + (index / (stops.length - 1)) * 90;
          const isActive = index === activeIndex;
          const isAbove = index % 2 === 0;
          return (
            <div
              className={`timeline-marker${isAbove ? " timeline-marker--above" : " timeline-marker--below"}${stop.kind === "target" ? " timeline-marker--target" : ""}${isActive ? " is-active" : ""}`}
              key={stop.id}
              style={{ left: `${position}%` }}
              aria-hidden="true"
            >
              {isAbove && <span className="timeline-marker__date">{stop.label}</span>}
              <span className="timeline-marker__stem" />
              {!isAbove && <span className="timeline-marker__date">{stop.label}</span>}
            </div>
          );
        })}
        <div
          className="timeline-cursor"
          style={{ left: `${cursorPosition}%` }}
          aria-hidden="true"
        >
          <span className="timeline-cursor__line" />
          <span className="timeline-cursor__ring" />
        </div>
        <input
          aria-label="Career timeline position"
          aria-valuetext={ariaValue}
          className="timeline-range"
          max={stops.length - 1}
          min={0}
          onChange={(event) => onSelect(stops[Number(event.target.value)].id)}
          step={1}
          type="range"
          value={activeIndex}
        />
      </div>
      <div className="timeline-current" aria-live="polite">
        <span className="timeline-current__dot" />
        <span>
          Current focus: <strong>{ariaValue}</strong>
        </span>
      </div>
    </section>
  );
}
