import clsx from "clsx";

interface TimelineProps {
  phases: {
    phase: string;
    items: string[];
  }[];
}

export const Timeline = ({ phases }: TimelineProps) => {
  return (
    <ol className="relative border-l border-primary-500/40 pl-6">
      {phases.map((phase, index) => (
        <li key={phase.phase} className="mb-10 ml-4">
          <div
            className={clsx(
              "absolute -left-[9px] mt-2 h-4 w-4 rounded-full border border-primary-300 bg-slate-950",
              index === 0 && "ring-4 ring-primary-500/40"
            )}
          />
          <h3 className="text-lg font-semibold text-white">{phase.phase}</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
            {phase.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
};
