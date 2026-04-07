"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";
import { IntakeData, defaultIntake } from "@/lib/mockData";

const steps = [
  {
    title: "Your role",
    fields: [
      {
        key: "relationship" as const,
        label: "Who died?",
        options: ["Spouse or partner", "Parent", "Sibling", "Child", "Close friend", "Other family member"],
      },
      {
        key: "responsibility" as const,
        label: "How involved are you in handling things?",
        options: ["I'm the main person responsible", "I'm helping someone else", "I'm not sure yet"],
      },
    ],
  },
  {
    title: "Immediate status",
    fields: [
      {
        key: "timing" as const,
        label: "When did this happen?",
        options: ["In the last few days", "Within the last 2 weeks", "This month", "More than a month ago"],
      },
      {
        key: "funeralHandled" as const,
        label: "Have funeral or memorial plans been handled?",
        options: ["Yes", "No", "Not sure"],
      },
    ],
  },
  {
    title: "Estate basics",
    fields: [
      {
        key: "hasWill" as const,
        label: "Is there a will?",
        options: ["Yes", "No", "I don't know"],
      },
      {
        key: "isExecutor" as const,
        label: "Are you the executor?",
        options: ["Yes", "No", "Not sure"],
      },
    ],
  },
  {
    title: "Location",
    fields: [
      {
        key: "state" as const,
        label: "What state are you in?",
        options: ["California", "New York", "Texas", "Florida", "Other"],
      },
    ],
  },
];

export default function IntakeScreen() {
  const { completeIntake, setScreen } = useApp();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<IntakeData>(defaultIntake);

  const currentStep = steps[step];

  const setField = (key: string, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const canContinue = currentStep.fields.every((f) => {
    const val = data[f.key as keyof IntakeData];
    return val !== "";
  });

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      completeIntake(data);
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 max-w-lg mx-auto">
      {/* Progress bar */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : setScreen("welcome"))}
          className="text-lucy-slate hover:text-lucy-warmblack transition-colors text-sm"
        >
          ← Back
        </button>
        <div className="flex-1 flex gap-1.5">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-lucy-warmblack" : "bg-lucy-border"
              }`}
            />
          ))}
        </div>
        <span className="text-lucy-muted text-sm">
          {step + 1}/{steps.length}
        </span>
      </div>

      {/* Step title */}
      <h2 className="font-serif text-2xl text-lucy-warmblack mb-6">
        {currentStep.title}
      </h2>

      {/* Fields */}
      <div className="flex-1 space-y-6">
        {currentStep.fields.map((field) => (
          <div key={field.key}>
            <p className="text-lucy-charcoal font-medium mb-3">{field.label}</p>
            <div className="space-y-2">
              {field.options.map((option) => {
                const currentValue = data[field.key as keyof IntakeData];
                const isSelected = currentValue === option;

                return (
                  <button
                    key={option}
                    onClick={() => setField(field.key, option)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                      isSelected
                        ? "border-lucy-warmblack bg-lucy-warmblack/5 text-lucy-warmblack"
                        : "border-lucy-border text-lucy-slate hover:border-lucy-muted"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Continue button */}
      <div className="pt-6">
        <button
          className={`btn-primary ${!canContinue ? "opacity-40 cursor-not-allowed" : ""}`}
          onClick={handleNext}
          disabled={!canContinue}
        >
          {step < steps.length - 1 ? "Continue" : "Build my plan"}
        </button>
      </div>
    </div>
  );
}
