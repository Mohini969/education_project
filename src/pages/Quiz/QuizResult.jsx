import React, { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { nextDifficulty } from "../../utils/adaptiveDifficulty";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function QuizResult() {
  const query = useQuery();
  const navigate = useNavigate();

  const score = Number(query.get("score") || 0);
  const total = Number(query.get("total") || 1);
  const skill = query.get("skill") || "python";
  const difficulty = query.get("difficulty") || "easy";

  const percent = Math.round((score / total) * 100);
  const next = nextDifficulty(percent, difficulty);

  const vibe =
    percent >= 80
      ? { title: "🔥 Excellent!", text: "You’re leveling up. Keep pushing." }
      : percent >= 50
      ? { title: "✅ Good job!", text: "You’re getting there. Improve weak areas." }
      : { title: "⚠️ Needs Work", text: "No excuses. Revise basics and retry." };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-10">
      <div className="max-w-2xl w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 shadow-2xl text-center">
        <p className="text-4xl font-extrabold">{vibe.title}</p>
        <p className="text-slate-300 mt-3">{vibe.text}</p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
          <p className="text-sm text-slate-400 uppercase tracking-wide">Score</p>
          <p className="text-5xl font-extrabold mt-2">
            {score}
            <span className="text-slate-400 text-2xl">/{total}</span>
          </p>
          <p className="text-slate-300 mt-2">{percent}% accuracy</p>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate("/quiz")}
            className="flex-1 px-6 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 font-semibold"
          >
            Back to Quiz Arena
          </button>

          <button
            onClick={() =>
              navigate(`/quiz/play?skill=${skill}&difficulty=${next}`)
            }
            className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 hover:brightness-110 font-semibold shadow-lg"
          >
            Play Next ({next.toUpperCase()})
          </button>
        </div>

        <p className="text-xs text-slate-400 mt-5">
          Adaptive Mode: Next level chosen based on your performance.
        </p>
      </div>
    </div>
  );
}
