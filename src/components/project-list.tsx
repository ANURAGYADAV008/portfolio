"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { ProjectCarousel } from "@/components/project-carousel";
import { projects } from "@/data/projects";

type ActiveProject = {
  index: number;
  mode: "hover" | "pinned";
};

export function ProjectList() {
  const [active, setActive] = useState<ActiveProject | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isHoverPreview = active?.mode === "hover";

  function previewProject(index: number) {
    setActive((current) => current ?? { index, mode: "hover" });
  }

  function openProject(index: number) {
    setActive({ index, mode: "pinned" });
  }

  useEffect(() => {
    if (!isHoverPreview) return;

    function isInside(element: HTMLElement | null, x: number, y: number) {
      if (!element) return false;

      const rect = element.getBoundingClientRect();
      return (
        x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
      );
    }

    function handlePointerMove(event: PointerEvent) {
      const list = listRef.current;
      const panel = document.querySelector<HTMLElement>(
        "[data-project-carousel]",
      );

      if (
        !isInside(list, event.clientX, event.clientY) &&
        !isInside(panel, event.clientX, event.clientY)
      ) {
        setActive((current) =>
          current?.mode === "hover" ? null : current,
        );
      }
    }

    function handlePointerLeave() {
      setActive((current) => (current?.mode === "hover" ? null : current));
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
    };
  }, [isHoverPreview]);

  return (
    <>
      <div ref={listRef} className="mt-4 grid gap-2">
        {projects.map((project, index) => (
          <button
            key={project.name}
            type="button"
            onClick={() => openProject(index)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") previewProject(index);
            }}
            aria-haspopup="dialog"
            aria-expanded={active?.index === index && active.mode === "pinned"}
            className="group grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-line bg-surface px-3 py-3 text-left transition-colors hover:border-accent/35 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:px-4"
          >
            <span
              className="text-[11px] leading-none text-muted transition-colors group-hover:text-accent"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] font-medium leading-5 text-ink transition-colors group-hover:text-accent sm:text-[15px] sm:leading-6">
                {project.name}
              </span>
              <span className="mt-0.5 block text-[11px] leading-4 text-ink">
                {project.detail}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-muted transition-colors group-hover:text-ink">
              <span className="hidden sm:inline">Details</span>
              <ArrowUpRight className="size-3.5 text-muted transition-colors group-hover:text-accent" />
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <ProjectCarousel
          projects={projects}
          index={active.index}
          preview={active.mode === "hover"}
          onIndexChange={(index) =>
            setActive((current) =>
              current ? { ...current, index } : current,
            )
          }
          onPin={() =>
            setActive((current) =>
              current ? { ...current, mode: "pinned" } : current,
            )
          }
          onClose={() => setActive(null)}
        />
      ) : null}
    </>
  );
}
