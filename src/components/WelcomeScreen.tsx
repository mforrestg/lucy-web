"use client";

import { useApp } from "@/lib/store";

export default function WelcomeScreen() {
  const { setScreen } = useApp();

  return (
    <div className="min-h-screen flex flex-col justify-between px-6 py-12 max-w-lg mx-auto">
      <div className="flex-1 flex flex-col justify-center">
        {/* Lucy mark */}
        <div className="mb-8">
          <span className="text-4xl">🕯️</span>
          <h1 className="font-serif text-2xl mt-3 text-lucy-warmblack tracking-tight">
            Lucy
          </h1>
        </div>

        {/* Headline */}
        <h2 className="font-serif text-3xl leading-snug text-lucy-warmblack mb-4">
          Someone you love died.
          <br />
          Here&rsquo;s what to do first.
        </h2>

        <p className="text-lucy-slate text-lg leading-relaxed">
          This app helps you handle the practical aftermath — one step at a time.
          We&rsquo;ll figure out what matters now, what can wait, and what
          information you need to gather.
        </p>
      </div>

      <div className="space-y-3 pt-8">
        <button className="btn-primary" onClick={() => setScreen("intake")}>
          Get started
        </button>
        <button className="btn-secondary" onClick={() => setScreen("today")}>
          I already started — take me to my plan
        </button>
      </div>
    </div>
  );
}
