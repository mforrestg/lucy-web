"use client";

import { useApp } from "@/lib/store";

export default function TodayScreen() {
  const { tasks, documents, completedCount, totalCount, selectTask } = useApp();

  const openTasks = tasks.filter((t) => t.status === "open");
  const topActions = openTasks.filter((t) => t.timeHorizon === "right_now").slice(0, 3);
  const canWait = openTasks.filter((t) => t.timeHorizon === "this_month" || t.timeHorizon === "later").slice(0, 2);
  const docsToGather = documents.filter((d) => !d.gathered).slice(0, 3);

  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <span className="text-2xl">🕯️</span>
        <h1 className="font-serif text-2xl text-lucy-warmblack mt-2">
          Here&rsquo;s what matters today.
        </h1>
      </div>

      {/* Progress card */}
      <div className="card mb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lucy-slate text-sm">Your progress</p>
            <p className="text-lucy-warmblack font-medium text-lg mt-0.5">
              {completedCount} done &middot; {totalCount - completedCount} remaining
            </p>
          </div>
          <div className="w-14 h-14 rounded-full border-4 border-lucy-border flex items-center justify-center relative">
            <svg className="absolute inset-0 w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#E5E0D8"
                strokeWidth="4"
              />
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="4"
                strokeDasharray={`${(completedCount / totalCount) * 150.8} 150.8`}
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm font-medium z-10">
              {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Top actions */}
      {topActions.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-3">
            Do this first
          </h2>
          <div className="space-y-2">
            {topActions.map((task, i) => (
              <button
                key={task.id}
                onClick={() => selectTask(task.id)}
                className="card w-full text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lucy-amber font-serif text-lg font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-lucy-warmblack font-medium">{task.title}</p>
                    <p className="text-lucy-slate text-sm mt-1">{task.summary}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* What can wait */}
      {canWait.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-3">
            Can wait
          </h2>
          <div className="card">
            <ul className="space-y-2">
              {canWait.map((task) => (
                <li key={task.id} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-lucy-muted flex-shrink-0" />
                  <button
                    onClick={() => selectTask(task.id)}
                    className="text-lucy-slate text-sm hover:text-lucy-warmblack transition-colors text-left"
                  >
                    {task.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Documents to gather */}
      {docsToGather.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-3">
            Gather these
          </h2>
          <div className="card">
            <ul className="space-y-2">
              {docsToGather.map((doc) => (
                <li key={doc.id} className="flex items-center gap-2 text-sm text-lucy-slate">
                  <span className="text-lucy-amber">●</span>
                  {doc.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
