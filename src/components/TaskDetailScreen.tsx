"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";

export default function TaskDetailScreen() {
  const { selectedTaskId, getTaskById, updateTaskStatus, updateTaskNotes, setScreen, previousScreen } = useApp();
  const task = selectedTaskId ? getTaskById(selectedTaskId) : undefined;
  const [showNotes, setShowNotes] = useState(false);
  const [localNotes, setLocalNotes] = useState(task?.notes || "");

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lucy-muted">Task not found.</p>
      </div>
    );
  }

  const goBack = () => {
    setScreen(previousScreen === "task" ? "today" : previousScreen || "today");
  };

  const handleSaveNotes = () => {
    updateTaskNotes(task.id, localNotes);
    setShowNotes(false);
  };

  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      {/* Back button */}
      <button
        onClick={goBack}
        className="text-lucy-slate hover:text-lucy-warmblack transition-colors text-sm mb-6"
      >
        ← Back
      </button>

      {/* Title */}
      <h1 className="font-serif text-2xl text-lucy-warmblack mb-6">{task.title}</h1>

      {/* Why this matters */}
      <section className="mb-6">
        <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-2">
          Why this matters
        </h2>
        <p className="text-lucy-slate leading-relaxed">{task.whyItMatters}</p>
      </section>

      {/* What you need */}
      <section className="mb-6">
        <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-2">
          What you need
        </h2>
        <div className="card">
          <ul className="space-y-2">
            {task.whatYouNeed.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-lucy-slate text-sm">
                <span className="text-lucy-amber mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What to do */}
      <section className="mb-6">
        <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-2">
          What to do
        </h2>
        <div className="card">
          <ol className="space-y-3">
            {task.whatToDo.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-lucy-slate text-sm">
                <span className="text-lucy-warmblack font-medium text-xs bg-lucy-border rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Common confusion */}
      <section className="mb-6">
        <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-2">
          Common confusion
        </h2>
        <div className="bg-lucy-amberLight/50 rounded-xl p-4 border border-lucy-amber/20">
          <p className="text-lucy-charcoal text-sm leading-relaxed">{task.commonConfusion}</p>
        </div>
      </section>

      {/* Get help if */}
      <section className="mb-8">
        <h2 className="text-lucy-charcoal font-medium text-sm uppercase tracking-wide mb-2">
          Get help if
        </h2>
        <div className="bg-lucy-roseLight/50 rounded-xl p-4 border border-lucy-rose/20">
          <p className="text-lucy-charcoal text-sm leading-relaxed">{task.getHelpIf}</p>
        </div>
      </section>

      {/* Notes */}
      {showNotes ? (
        <div className="mb-6">
          <textarea
            value={localNotes}
            onChange={(e) => setLocalNotes(e.target.value)}
            placeholder="Add your notes here..."
            className="w-full h-28 p-4 rounded-xl border border-lucy-border bg-white text-lucy-warmblack text-sm resize-none focus:outline-none focus:border-lucy-warmblack transition-colors"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSaveNotes}
              className="px-4 py-2 bg-lucy-warmblack text-lucy-cream text-sm rounded-lg"
            >
              Save note
            </button>
            <button
              onClick={() => setShowNotes(false)}
              className="px-4 py-2 text-lucy-slate text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : task.notes ? (
        <div className="mb-6 card">
          <p className="text-xs text-lucy-muted uppercase tracking-wide mb-1">Your notes</p>
          <p className="text-lucy-slate text-sm">{task.notes}</p>
          <button
            onClick={() => setShowNotes(true)}
            className="text-lucy-amber text-sm mt-2 hover:underline"
          >
            Edit note
          </button>
        </div>
      ) : null}

      {/* Action buttons */}
      <div className="space-y-2">
        {task.status === "done" ? (
          <button
            className="btn-secondary"
            onClick={() => updateTaskStatus(task.id, "open")}
          >
            Mark as not done
          </button>
        ) : (
          <button
            className="btn-primary"
            onClick={() => {
              updateTaskStatus(task.id, "done");
              goBack();
            }}
          >
            Mark done
          </button>
        )}
        <div className="flex gap-2">
          {!showNotes && (
            <button
              className="btn-secondary flex-1"
              onClick={() => setShowNotes(true)}
            >
              Add note
            </button>
          )}
          {task.status !== "not_applicable" && (
            <button
              className="btn-secondary flex-1"
              onClick={() => {
                updateTaskStatus(task.id, "not_applicable");
                goBack();
              }}
            >
              Not applicable
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
