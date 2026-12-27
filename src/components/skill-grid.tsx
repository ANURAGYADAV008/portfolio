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

function SkillGroupRow({ group }: { group: SkillGroup }) {
  const Icon = GROUP_ICONS[group.icon];

  return (
    <div>
      <p className="flex items-center gap-1.5 text-[13px] font-medium leading-5 text-ink">
        <Icon className="size-3.5 shrink-0 text-muted" />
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
