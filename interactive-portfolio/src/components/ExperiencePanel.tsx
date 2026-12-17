import { motion } from "framer-motion";
import type {
  ExperienceDimension,
  ExperiencePanelData,
} from "../types";

type ExperiencePanelProps = {
  dimension: ExperienceDimension;
  data: ExperiencePanelData;
  periodKey: string;
};

const headings: Record<ExperienceDimension, string> = {
  operational: "Operational",
  functional: "Functional",
  technical: "Technical",
};

const panelNumbers: Record<ExperienceDimension, string> = {
  operational: "01",
  functional: "02",
  technical: "03",
};

function PanelList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="panel-list">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function ExperiencePanel({
  dimension,
  data,
  periodKey,
}: ExperiencePanelProps) {
  return (
    <motion.article
      className="dimension-panel"
      key={`${periodKey}-${dimension}`}
      initial={{ opacity: 0.55, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      aria-labelledby={`panel-${dimension}`}
    >
      <header className="dimension-panel__header">
        <span className="dimension-panel__number">
          {panelNumbers[dimension]}
        </span>
        <h2 id={`panel-${dimension}`}>{headings[dimension]}</h2>
      </header>
      <div className="dimension-panel__body">
        <p className="dimension-panel__context">{data.context}</p>
        <PanelList title="Challenges" items={data.challenges} />
        <PanelList title="Tasks & experience" items={data.tasks} />
        <div className="panel-capabilities">
          {data.capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
