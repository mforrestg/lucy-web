"use client";

export default function GeneratingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 max-w-lg mx-auto text-center">
      {/* Animated candle */}
      <div className="text-5xl mb-6 animate-pulse">🕯️</div>

      <h2 className="font-serif text-2xl text-lucy-warmblack mb-3">
        Building your plan
      </h2>

      <p className="text-lucy-slate text-lg leading-relaxed max-w-sm">
        We&rsquo;re figuring out what applies to you. You&rsquo;ll see what
        matters now, this week, and later.
      </p>

      {/* Simple loading dots */}
      <div className="flex gap-1.5 mt-8">
        <div className="w-2 h-2 rounded-full bg-lucy-warmblack animate-bounce [animation-delay:0ms]" />
        <div className="w-2 h-2 rounded-full bg-lucy-warmblack animate-bounce [animation-delay:150ms]" />
        <div className="w-2 h-2 rounded-full bg-lucy-warmblack animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  );
}
