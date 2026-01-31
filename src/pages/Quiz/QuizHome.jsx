import React, { useMemo, useState } from "react";
import { SKILLS } from "../../data/skills";
import { useNavigate } from "react-router-dom";

export default function QuizHome() {
  const [skill, setSkill] = useState("python");
  const [difficulty, setDifficulty] = useState("easy");
  const navigate = useNavigate();

  const difficultyOptions = useMemo(() => ["easy", "medium", "hard"], []);

  return (
    <div className="w-full min-h-screen relative overflow-hidden text-white">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(99,102,241,0.30),transparent_60%),radial-gradient(900px_circle_at_80%_30%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(900px_circle_at_70%_90%,rgba(16,185,129,0.18),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Page Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 py-10">
        {/* Instead of max-w-6xl forcing boxed look, use max-w-7xl for better full width */}
        <div className="w-full max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col gap-3">
            <p className="inline-flex w-fit items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-sm text-xs uppercase tracking-wide text-slate-200">
              🎮 Gamified Learning
              <span className="text-emerald-300 font-semibold">Adaptive Mode</span>
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Skill Quiz{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-200">
                Arena
              </span>
            </h1>

            <p className="text-slate-200/80 max-w-2xl leading-relaxed">
              Choose a skill, pick a difficulty level, and earn XP through
              adaptive quizzes. Your difficulty increases as your performance
              improves.
            </p>
          </div>

          {/* Main Card */}
          <div className="rounded-[28px] border border-white/12 bg-white/[0.06] backdrop-blur-xl p-6 sm:p-7 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Section */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Select Skill</p>
                  <span className="text-xs text-slate-300">
                    {SKILLS.length} available
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Pick your practice category.
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILLS.map((s) => {
                    const active = skill === s.id;

                    return (
                      <button
                        key={s.id}
                        onClick={() => setSkill(s.id)}
                        className={`group w-full rounded-2xl border px-4 py-3 text-left transition shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300
                          ${
                            active
                              ? "border-indigo-400/60 bg-gradient-to-br from-indigo-500/25 to-sky-500/10"
                              : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-10 w-10 rounded-xl flex items-center justify-center text-lg border transition
                              ${
                                active
                                  ? "bg-indigo-500/25 border-indigo-300/30"
                                  : "bg-white/5 border-white/10 group-hover:bg-white/10"
                              }`}
                          >
                            {s.icon}
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">
                              {s.name}
                            </p>
                            <p className="text-xs text-slate-300/70">
                              Quiz mode
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Section */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-lg">
                <p className="text-sm font-semibold text-white">Difficulty</p>
                <p className="text-xs text-slate-400 mt-1">
                  Adaptive engine will update level based on your accuracy.
                </p>

                <div className="mt-5 flex gap-3 flex-wrap">
                  {difficultyOptions.map((d) => {
                    const active = difficulty === d;

                    return (
                      <button
                        key={d}
                        onClick={() => setDifficulty(d)}
                        className={`px-5 py-2.5 rounded-2xl font-semibold border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300
                          ${
                            active
                              ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                              : "border-white/10 bg-white/5 hover:bg-white/10 text-slate-200"
                          }`}
                      >
                        {d.toUpperCase()}
                      </button>
                    );
                  })}
                </div>

                {/* CTA */}
                <button
                  onClick={() =>
                    navigate(`/quiz/play?skill=${skill}&difficulty=${difficulty}`)
                  }
                  className="mt-7 w-full px-6 py-3.5 rounded-2xl font-semibold bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 hover:brightness-110 active:brightness-95 shadow-lg shadow-indigo-500/25 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200"
                >
                  Start Quiz →
                </button>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-slate-300">
                    ✅ Tip: Score above{" "}
                    <span className="text-emerald-200 font-semibold">80%</span>{" "}
                    to auto-level up difficulty.
                  </p>
                </div>

                {/* Selected Summary */}
                <div className="mt-5 text-xs text-slate-400 flex items-center justify-between">
                  <span>
                    Selected:{" "}
                    <span className="text-slate-200 font-semibold">
                      {skill.toUpperCase()}
                    </span>
                  </span>
                  <span>
                    Level:{" "}
                    <span className="text-slate-200 font-semibold">
                      {difficulty.toUpperCase()}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <p className="text-xs text-slate-400">
            Built for students who want results — not random learning.
          </p>
        </div>
      </div>

      {/* Depth fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}
