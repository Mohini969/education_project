import React from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  const features = [
    {
      title: "Smart topic prioritization",
      description: "Focus on what actually moves the needle for your exams first.",
      icon: "📚",
    },
    {
      title: "Daily adaptive plans",
      description: "Your plan reshapes itself based on your confidence and time.",
      icon: "⏱️",
    },
    {
      title: "Missed-day recovery",
      description: "Fall behind? We re-balance your schedule in a single click.",
      icon: "🔁",
    },
  ];

  return (
    <div className="w-screen h-screen overflow-hidden text-white relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_15%,rgba(99,102,241,0.35),transparent_60%),radial-gradient(1000px_circle_at_80%_85%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_15%,rgba(56,189,248,0.18),transparent_55%)] bg-slate-950" />

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.6)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Content */}
      <div className="relative z-10 h-full px-4 sm:px-6 lg:px-10 py-10 flex items-center">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text content */}
          <div className="space-y-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-emerald-200 uppercase">
                Adaptive Study Guidance System
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Study with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-200">
                clarity
              </span>
              ,<br className="hidden md:block" />
              not confusion.
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-slate-200/90 max-w-xl leading-relaxed">
              We don’t drown you in more content. We guide you on{" "}
              <span className="font-semibold text-white">
                what to study, when to study, and how much to study
              </span>{" "}
              — dynamically tuned to your confidence, deadlines, and real-life changes.
            </p>

            {/* Key bullets */}
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 text-xs md:text-sm rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-100">
                Exam-focused scheduling
              </span>
              <span className="px-3 py-1 text-xs md:text-sm rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-100">
                Confidence-based tracking
              </span>
              <span className="px-3 py-1 text-xs md:text-sm rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-100">
                Works with any syllabus
              </span>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => navigate("/setup")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-sky-500 to-indigo-500 hover:brightness-110 active:brightness-95 text-sm md:text-base font-semibold shadow-lg shadow-indigo-500/30 transition-transform transform hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200"
              >
                Start Planning Now
              </button>

              <button
                type="button"
                className="text-xs md:text-sm text-slate-300 hover:text-white underline-offset-4 hover:underline"
              >
                View how it works
              </button>
            </div>

            <p className="text-xs md:text-sm text-slate-400">
              Designed for real students. Built for real life. No perfectionism —
              only sustainable progress.
            </p>
          </div>

          {/* Right: Feature cards / visual */}
          <div className="relative w-full">
            {/* Glow */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-indigo-500/25 via-sky-500/15 to-emerald-400/15 blur-3xl opacity-90 pointer-events-none" />

            <div className="relative w-full lg:min-h-[520px] bg-white/5 border border-white/15 rounded-2xl p-6 md:p-7 shadow-2xl backdrop-blur-xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    Today&apos;s focus
                  </p>
                  <p className="text-lg font-semibold text-white">
                    Adaptive study timeline
                  </p>
                </div>
                <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/15 text-emerald-100 border border-emerald-400/35">
                  86% on track
                </span>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 gap-4 mb-6">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className={`flex gap-3 items-start rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 px-4 py-3 shadow-sm hover:border-indigo-300/50 hover:shadow-indigo-500/20 transition
                      ${index === 0 ? "animate-[fadeInUp_0.4s_ease-out]" : ""}
                      ${index === 1 ? "animate-[fadeInUp_0.55s_ease-out]" : ""}
                      ${index === 2 ? "animate-[fadeInUp_0.7s_ease-out]" : ""}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-300/20 text-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {feature.title}
                      </p>
                      <p className="text-xs text-slate-200/80 mt-1 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress bars */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Today&apos;s plan completion</span>
                  <span>12 / 15 tasks</span>
                </div>

                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden border border-white/10">
                  <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400" />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 mt-2">
                  <span>Confidence trend</span>
                  <span>Rising steadily</span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden border border-white/10">
                  <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-indigo-400 to-sky-300" />
                </div>
              </div>

              {/* Footer hint */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs text-slate-300/80">
                  Tip: Your plan automatically adapts if you miss a day — no guilt, no panic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional: bottom fade for depth */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}

export default Welcome;
