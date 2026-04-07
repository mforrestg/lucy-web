"use client";

import { useApp } from "@/lib/store";

const tabs = [
  { screen: "today" as const, label: "Today", icon: "☀️" },
  { screen: "checklist" as const, label: "Checklist", icon: "☑️" },
  { screen: "documents" as const, label: "Docs", icon: "📄" },
  { screen: "more" as const, label: "More", icon: "···" },
];

export default function BottomNav() {
  const { screen, setScreen } = useApp();

  // Only show nav on main screens
  const showNav = ["today", "checklist", "documents", "help", "more", "task"].includes(screen);
  if (!showNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-lucy-border z-50">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => {
          const isActive =
            screen === tab.screen ||
            (tab.screen === "today" && screen === "task") ||
            (tab.screen === "more" && screen === "help");

          return (
            <button
              key={tab.screen}
              onClick={() => setScreen(tab.screen)}
              className={`flex-1 flex flex-col items-center py-2.5 transition-colors ${
                isActive ? "text-lucy-warmblack" : "text-lucy-muted"
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="text-[10px] mt-0.5 font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
