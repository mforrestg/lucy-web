"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";
import { TimeHorizon, timeHorizonLabels, TaskStatus } from "@/lib/mockData";

const horizons: TimeHorizon[] = ["right_now", "this_week", "this_month", "later"];
const filters = ["all", "open", "done"] as const;

export default function ChecklistScreen() {
  const { tasks, selectTask, updateTaskStatus } = useApp();
  const [activeHorizon, setActiveHorizon] = useState<TimeHorizon>("right_now");
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("all");

  const filteredTasks = tasks
    .filter((t) => t.timeHorizon === activeHorizon)
    .filter((t) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "open") return t.status === "open";
      if (activeFilter === "done") return t.status === "done" || t.status === "skipped" || t.status === "not_applicable";
      return true;
    });

  const statusIcon = (status: TaskStatus) => {
    switch (status) {
      case "done":
        return "✓";
      case "skipped":
        return "—";
      case "not_applicable":
        return "×";
      default:
        return "";
    }
  };

  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      <h1 className="font-serif text-2xl text-lucy-warmblack mb-5">Checklist</h1>

      {/* Time horizon tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-1 -mx-1 px-1">
        {horizons.map((h) => (
          <button
            key={h}
            onClick={() => setActiveHorizon(h)}
            className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
              activeHorizon === h
                ? "bg-lucy-warmblack text-lucy-cream"
                : "bg-white text-lucy-slate border border-lucy-border hover:border-lucy-muted"
            }`}
          >
            {timeHorizonLabels[h]}
          </button>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-4 mb-5 border-b border-lucy-border">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`pb-2 text-sm capitalize transition-colors ${
              activeFilter === f
                ? "text-lucy-warmblack border-b-2 border-lucy-warmblack font-medium"
                : "text-lucy-muted hover:text-lucy-slate"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <p className="text-lucy-muted text-center py-8">
            {activeFilter === "done"
              ? "Nothing completed in this category yet."
              : "All caught up here."}
          </p>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`card flex items-center gap-3 ${
                task.status === "done" ? "opacity-60" : ""
              }`}
            >
              {/* Status checkbox */}
              <button
                onClick={() =>
                  updateTaskStatus(task.id, task.status === "done" ? "open" : "done")
                }
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  task.status === "done"
                    ? "bg-lucy-sage border-lucy-sage text-white"
                    : "border-lucy-border hover:border-lucy-warmblack"
                }`}
              >
                {task.status !== "open" && (
                  <span className="text-xs font-bold">{statusIcon(task.status)}</span>
                )}
              </button>

              {/* Task info */}
              <button
                onClick={() => selectTask(task.id)}
                className="flex-1 text-left"
              >
                <p
                  className={`font-medium ${
                    task.status === "done"
                      ? "line-through text-lucy-muted"
                      : "text-lucy-warmblack"
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-lucy-slate text-sm mt-0.5 line-clamp-1">
                  {task.summary}
                </p>
              </button>

              {/* Arrow */}
              <span className="text-lucy-muted text-sm">›</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
