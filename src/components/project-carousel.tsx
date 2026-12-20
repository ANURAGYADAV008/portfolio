"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Close,
} from "@/components/icons";
import type { Project } from "@/data/projects";

type ProjectCarouselProps = {
  projects: readonly Project[];
  index: number;
  preview?: boolean;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function ProjectCarousel({
  projects,
  index,
  preview = false,
  onIndexChange,
  onClose,
}: ProjectCarouselProps) {
  const [direction, setDirection] = useState<1 | -1>(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (nextIndex: number) => {
      const total = projects.length;
      const normalized = (nextIndex + total) % total;
      if (normalized === index) return;

      setDirection(normalized > index ? 1 : -1);
      onIndexChange(normalized);
    },
    [index, onIndexChange, projects.length],
  );

  useEffect(() => {
    if (preview) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [preview]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    if (preview) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, index, onClose, preview]);

  const project = projects[index];
  if (!project) return null;

  const isLive = project.links.some((link) =>
    link.label.toLowerCase().includes("live"),
  );
  const slideClass =
    direction > 0 ? "project-slide-right" : "project-slide-left";

  return (
    <div
      aria-hidden={preview || undefined}
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 ${
        preview ? "pointer-events-none" : ""
      }`}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close project details"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/45 backdrop-blur-[2px] dark:bg-black/75"
      />

      <div
        ref={dialogRef}
        role={preview ? undefined : "dialog"}
        aria-modal={preview ? undefined : true}
        aria-labelledby={preview ? undefined : "project-carousel-title"}
        inert={preview}
        tabIndex={preview ? undefined : -1}
        className="relative z-10 flex max-h-[min(88svh,760px)] w-full max-w-[704px] flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-[0_24px_80px_rgba(0,0,0,0.16)] focus:outline-none dark:shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-muted">
            <span className="text-accent" aria-hidden="true">
              {"//"}
            </span>
            <span>Project details</span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <span className="tabular-nums text-ink" aria-live="polite">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Close className="size-4" />
          </button>
        </div>

        <div
          ref={contentRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <article
            key={index}
            className={`px-4 py-5 sm:px-6 sm:py-6 ${slideClass}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.1em] text-muted">
                {project.year}
              </span>
              <span
                className={
                  isLive
                    ? "inline-flex h-5 shrink-0 items-center gap-1 rounded-full border border-accent/25 bg-accent-soft px-2 text-[10px] uppercase tracking-wide text-accent-ink"
                    : "inline-flex h-5 shrink-0 items-center rounded-full border border-line bg-surface-2 px-2 text-[10px] uppercase tracking-wide text-muted"
                }
              >
                {isLive ? (
                  <span
                    className="size-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
                {isLive ? "Live" : "Open source"}
              </span>
            </div>

            <h2
              id="project-carousel-title"
              className="mt-3 text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[24px]"
            >
              {project.name}
            </h2>

            <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
              {project.blurb}
            </p>

            {project.points.length > 0 ? (
              <section className="mt-5 border-t border-line pt-4">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  Highlights
                </h3>
                <ul className="mt-3 grid gap-2.5">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-[13px] leading-relaxed text-ink"
                    >
                      <span className="text-accent" aria-hidden="true">
                        -
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-5 border-t border-line pt-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                Stack
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-line bg-surface-2 px-2 py-1 text-[11px] leading-none text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {link.label}
                  <ArrowUpRight className="size-3" />
                </a>
              ))}
            </div>
          </article>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="inline-flex items-center gap-1.5 rounded px-2 py-1.5 text-[12px] text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft className="size-3.5" />
            Prev
          </button>

          <div className="flex items-center" aria-label="Choose project">
            {projects.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goTo(itemIndex)}
                aria-label={`Show ${item.name}`}
                aria-current={itemIndex === index ? "true" : undefined}
                className="group flex h-6 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    itemIndex === index
                      ? "w-5 bg-accent"
                      : "w-1.5 bg-line-strong group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="inline-flex items-center gap-1.5 rounded px-2 py-1.5 text-[12px] text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Next
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
