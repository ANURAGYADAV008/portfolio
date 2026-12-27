import { Fragment, type ComponentType } from "react";
import { Code, Cpu, Server, Terminal } from "@/components/icons";
import {
  skillGroups,
  type SkillGroup,
  type SkillGroupIcon,
} from "@/data/skills";

const GROUP_ICONS: Record<
  SkillGroupIcon,
  ComponentType<{ className?: string }>
> = {
  code: Code,
  server: Server,
  cpu: Cpu,
  terminal: Terminal,
};

const GROUP_TONES: Record<SkillGroupIcon, string> = {
  code: "text-sky-700 dark:text-sky-400",
  server: "text-emerald-700 dark:text-emerald-400",
  cpu: "text-violet-700 dark:text-violet-400",
  terminal: "text-amber-700 dark:text-amber-400",
};

function SkillGroupRow({ group }: { group: SkillGroup }) {
  const Icon = GROUP_ICONS[group.icon];

  return (
    <div>
      <p
        className={`flex items-center gap-1.5 text-[13px] font-semibold leading-5 ${GROUP_TONES[group.icon]}`}
      >
        <Icon className="size-4 shrink-0" />
        {group.label}
      </p>
      <p className="mt-1 text-[13px] leading-6 text-muted">
        {group.skills.map((skill, index) => (
          <Fragment key={skill.name}>
            <span className="whitespace-nowrap">{skill.name}</span>
            {index < group.skills.length - 1 ? " · " : null}
          </Fragment>
        ))}
      </p>
    </div>
  );
}

export function SkillGrid() {
  return (
    <div className="space-y-3">
      {skillGroups.map((group) => (
        <SkillGroupRow key={group.label} group={group} />
      ))}
    </div>
  );
}
