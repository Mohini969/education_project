import React, { useMemo, useState } from "react";
import { useXP } from "../../hooks/useXP";
import { useStreak } from "../../hooks/useStreak";
import { CheckCircle2 } from "lucide-react";

export default function DailyChallenge() {
  const { xp, level, addXP } = useXP();
  const { streak, markActiveToday } = useStreak();

  const challenge = useMemo(
    () => ({
      title: "Daily 10-Min Challenge",
      tasks: [
        "Solve 5 quick MCQs (any skill)",
        "Revise 3 key concepts",
        "Write 1 mini note / summary",
        "Rate your confidence (0–10)",
      ],
      rewardXP: 40,
    }),
    []
  );

  const [done, setDone] = useState(false);

  const complete = () => {
    if (done) return;
    setDone(true);
    markActiveToday();
    addXP(challenge.rewardXP);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-5xl mx-auto space-y-7">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-sky-500/10 to-emerald-500/10 p-7 shadow-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight">
            {challenge.title}
          </h1>
          <p className="text-slate-200/80 mt-2">
            One small step daily is the difference between average and unstoppable.
          </p>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {challenge.tasks.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-sm text-white font-semibold">
                  Task {idx + 1}
                </p>
                <p className="text-xs text-slate-300 mt-1">{t}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="text-sm text-slate-300">
              Reward: <span className="text-emerald-200 font-semibold">+{challenge.rewardXP} XP</span> •
              Streak: <span className="text-orange-200 font-semibold">{streak} days</span> •
              Level: <span className="text-indigo-200 font-semibold">{level}</span>
            </div>

            <button
              onClick={complete}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-semibold shadow-lg transition
                ${
                  done
                    ? "bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 cursor-not-allowed"
                    : "bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 hover:brightness-110"
                }`}
            >
              <CheckCircle2 size={18} />
              {done ? "Completed" : "Complete Challenge"}
            </button>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          Current XP: {xp} • Level: {level}
        </div>
      </div>
    </div>
  );
}
