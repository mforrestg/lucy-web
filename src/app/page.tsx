"use client";

import { useApp } from "@/lib/store";
import WelcomeScreen from "@/components/WelcomeScreen";
import IntakeScreen from "@/components/IntakeScreen";
import GeneratingScreen from "@/components/GeneratingScreen";
import TodayScreen from "@/components/TodayScreen";
import ChecklistScreen from "@/components/ChecklistScreen";
import TaskDetailScreen from "@/components/TaskDetailScreen";
import DocumentsScreen from "@/components/DocumentsScreen";
import HelpScreen from "@/components/HelpScreen";
import MoreScreen from "@/components/MoreScreen";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  const { screen } = useApp();

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return <WelcomeScreen />;
      case "intake":
        return <IntakeScreen />;
      case "generating":
        return <GeneratingScreen />;
      case "today":
        return <TodayScreen />;
      case "checklist":
        return <ChecklistScreen />;
      case "task":
        return <TaskDetailScreen />;
      case "documents":
        return <DocumentsScreen />;
      case "help":
        return <HelpScreen />;
      case "more":
        return <MoreScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <main className="min-h-screen bg-lucy-cream">
      {renderScreen()}
      <BottomNav />
    </main>
  );
}
