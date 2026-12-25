import React from "react";
import { Check, CircleDot, Circle } from "lucide-react";
import { formatDate, STEP_STATUS_LABELS } from "@/lib/portal/format";
import type { ProjectStep } from "@/lib/portal/types";

export function StepTimeline({
  steps,
  controls,
}: {
  steps: ProjectStep[];
  /** Optional per-step slot (admin status buttons). */
  controls?: (step: ProjectStep) => React.ReactNode;
}) {
  return (
    <ol className="relative space-y-1">
      {steps.map((step, i) => {
        const done = step.status === "done";
        const active = step.status === "in_progress";
        return (
          <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className={`absolute top-9 bottom-0 left-[15px] w-px ${
                  done ? "bg-[#5C3D1E]" : "bg-[#5C3D1E]/20"
                }`}
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                done
                  ? "border-[#5C3D1E] bg-[#5C3D1E] text-[#F4F2EA]"
                  : active
                    ? "border-[#5C3D1E] bg-[#F4F2EA] text-[#5C3D1E]"
                    : "border-[#5C3D1E]/25 bg-[#F4F2EA] text-[#5C3D1E]/40"
              }`}
            >
              {done ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : active ? (
                <CircleDot className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Circle className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-serif text-lg font-semibold text-[#5C3D1E]">
                  {step.position}. {step.title}
                </h3>
                <span
                  className={`text-xs font-semibold ${
                    done
                      ? "text-[#5C3D1E]"
                      : active
                        ? "text-[#73502E]"
                        : "text-[#4B5563]"
                  }`}
                >
                  {STEP_STATUS_LABELS[step.status]}
                  {done && step.completed_at
                    ? ` · ${formatDate(step.completed_at)}`
                    : ""}
                </span>
              </div>
              {step.description && (
                <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                  {step.description}
                </p>
              )}
              {controls && <div className="mt-3">{controls(step)}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
