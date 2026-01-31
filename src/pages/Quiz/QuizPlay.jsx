import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QUIZ_BANK } from "../../data/quizQuestions";
import { useXP } from "../../hooks/useXP";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function QuizPlay() {
  const query = useQuery();
  const navigate = useNavigate();
  const { addXP } = useXP();

  const skill = query.get("skill") || "python";
  const difficulty = query.get("difficulty") || "easy";

  const questions = QUIZ_BANK?.[skill]?.[difficulty] || [];

  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  // Timer
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) finish();
    // eslint-disable-next-line
  }, [timeLeft]);

  const currentQ = questions[idx];

  const pick = (i) => setSelected(i);

  const next = () => {
    if (selected === null) return;

    if (selected === currentQ.ans) setScore((s) => s + 1);

    setSelected(null);

    if (idx === questions.length - 1) {
      finish();
    } else {
      setIdx((p) => p + 1);
    }
  };

  const finish = () => {
    const total = questions.length || 1;
    const percent = Math.round((score / total) * 100);

    // reward XP
    addXP(Math.max(10, percent));

    navigate(`/quiz/result?score=${score}&total=${total}&skill=${skill}&difficulty=${difficulty}`);
  };

  if (!questions.length) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <p className="text-lg font-semibold">No questions found</p>
          <p className="text-slate-400 text-sm mt-2">
            Add questions for this skill & difficulty in quizQuestions.js
          </p>
          <button
            onClick={() => navigate("/quiz")}
            className="mt-5 px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 font-semibold"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-slate-400 tracking-wide">
                {skill.toUpperCase()} • {difficulty.toUpperCase()}
              </p>
              <p className="text-lg font-semibold">Question {idx + 1} / {questions.length}</p>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-orange-500/15 border border-orange-400/30 text-orange-100 text-sm font-semibold">
              ⏳ {timeLeft}s
            </div>
          </div>

          <div className="mt-5 h-2 rounded-full bg-white/10 overflow-hidden border border-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400"
              style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-xl">
          <p className="text-xl font-bold leading-relaxed">{currentQ.q}</p>

          <div className="mt-5 grid gap-3">
            {currentQ.options.map((op, i) => (
              <button
                key={i}
                onClick={() => pick(i)}
                className={`text-left px-5 py-4 rounded-2xl border transition font-semibold
                  ${
                    selected === i
                      ? "border-indigo-400/60 bg-indigo-500/20"
                      : "border-white/10 bg-slate-900/50 hover:bg-white/10"
                  }`}
              >
                <span className="text-slate-200">{op}</span>
              </button>
            ))}
          </div>

          <button
            onClick={next}
            className="mt-6 w-full px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 hover:brightness-110 font-semibold shadow-lg"
          >
            {idx === questions.length - 1 ? "Finish Quiz" : "Next Question"}
          </button>
        </div>
      </div>
    </div>
  );
}
