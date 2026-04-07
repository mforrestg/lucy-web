"use client";

import { useApp } from "@/lib/store";

const menuItems = [
  { label: "Send feedback", description: "Help us improve Lucy", icon: "💬" },
  { label: "Privacy", description: "How we handle your data", icon: "🔒" },
  { label: "About Lucy", description: "Why we built this", icon: "🕯️" },
];

export default function MoreScreen() {
  const { setScreen, completedCount, totalCount } = useApp();

  return (
    <div className="pb-24 px-5 pt-8 max-w-lg mx-auto">
      <h1 className="font-serif text-2xl text-lucy-warmblack mb-6">More</h1>

      {/* Summary card */}
      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-lucy-sageLight flex items-center justify-center">
            <span className="text-xl">🕯️</span>
          </div>
          <div>
            <p className="text-lucy-warmblack font-medium">Your plan</p>
            <p className="text-lucy-slate text-sm">
              {completedCount} of {totalCount} tasks completed
            </p>
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="space-y-2 mb-8">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className="card w-full text-left flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <span className="text-xl">{item.icon}</span>
            <div className="flex-1">
              <p className="text-lucy-warmblack font-medium text-sm">
                {item.label}
              </p>
              <p className="text-lucy-muted text-xs">{item.description}</p>
            </div>
            <span className="text-lucy-muted">›</span>
          </button>
        ))}
      </div>

      {/* Help link */}
      <button
        onClick={() => setScreen("help")}
        className="card w-full text-left flex items-center gap-4 hover:shadow-md transition-shadow bg-lucy-amberLight/30 border-lucy-amber/20"
      >
        <span className="text-xl">🤝</span>
        <div className="flex-1">
          <p className="text-lucy-warmblack font-medium text-sm">
            When to get professional help
          </p>
          <p className="text-lucy-muted text-xs">
            Attorneys, accountants, counselors
          </p>
        </div>
        <span className="text-lucy-muted">›</span>
      </button>

      {/* Reset */}
      <div className="mt-12 text-center">
        <button
          onClick={() => setScreen("welcome")}
          className="text-lucy-muted text-xs hover:text-lucy-slate transition-colors"
        >
          Start over with a new plan
        </button>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-lucy-muted text-xs">
          Lucy is not a law firm, financial advisor, or therapist.
          <br />
          When in doubt, consult a professional.
        </p>
      </div>
    </div>
  );
}
