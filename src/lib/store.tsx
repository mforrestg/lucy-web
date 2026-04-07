"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import {
  Task,
  TaskStatus,
  DocumentItem,
  IntakeData,
  defaultIntake,
  mockTasks,
  mockDocuments,
} from "./mockData";

type AppScreen =
  | "welcome"
  | "intake"
  | "generating"
  | "today"
  | "checklist"
  | "task"
  | "documents"
  | "help"
  | "more";

interface AppState {
  screen: AppScreen;
  intakeCompleted: boolean;
  intake: IntakeData;
  tasks: Task[];
  documents: DocumentItem[];
  selectedTaskId: string | null;
  previousScreen: AppScreen | null;
}

interface AppContextType extends AppState {
  setScreen: (screen: AppScreen) => void;
  completeIntake: (data: IntakeData) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  updateTaskNotes: (taskId: string, notes: string) => void;
  toggleDocument: (docId: string) => void;
  updateDocumentNotes: (docId: string, notes: string) => void;
  selectTask: (taskId: string) => void;
  getTaskById: (taskId: string) => Task | undefined;
  completedCount: number;
  totalCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    screen: "welcome",
    intakeCompleted: false,
    intake: defaultIntake,
    tasks: mockTasks,
    documents: mockDocuments,
    selectedTaskId: null,
    previousScreen: null,
  });

  const setScreen = useCallback((screen: AppScreen) => {
    setState((prev) => ({ ...prev, previousScreen: prev.screen, screen }));
  }, []);

  const completeIntake = useCallback((data: IntakeData) => {
    setState((prev) => ({
      ...prev,
      intake: data,
      intakeCompleted: true,
      screen: "generating",
    }));
    // Simulate plan generation delay
    setTimeout(() => {
      setState((prev) => ({ ...prev, screen: "today" }));
    }, 2500);
  }, []);

  const updateTaskStatus = useCallback((taskId: string, status: TaskStatus) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
    }));
  }, []);

  const updateTaskNotes = useCallback((taskId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, notes } : t)),
    }));
  }, []);

  const toggleDocument = useCallback((docId: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === docId ? { ...d, gathered: !d.gathered } : d
      ),
    }));
  }, []);

  const updateDocumentNotes = useCallback((docId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === docId ? { ...d, notes } : d
      ),
    }));
  }, []);

  const selectTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      selectedTaskId: taskId,
      previousScreen: prev.screen,
      screen: "task",
    }));
  }, []);

  const getTaskById = useCallback(
    (taskId: string) => state.tasks.find((t) => t.id === taskId),
    [state.tasks]
  );

  const completedCount = state.tasks.filter((t) => t.status === "done").length;
  const totalCount = state.tasks.length;

  return (
    <AppContext.Provider
      value={{
        ...state,
        setScreen,
        completeIntake,
        updateTaskStatus,
        updateTaskNotes,
        toggleDocument,
        updateDocumentNotes,
        selectTask,
        getTaskById,
        completedCount,
        totalCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
