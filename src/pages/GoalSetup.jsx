import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function GoalSetup() {
  const navigate = useNavigate();
  const [goalName, setGoalName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [dailyHours, setDailyHours] = useState("");

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-600/20 to-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-600/30 to-emerald-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-transparent to-indigo-900/60 pointer-events-none" />
      </div>

      <div className="relative w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-[fadeInUp_0.6s_ease-out]">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-800/70 border border-slate-600/60 backdrop-blur-xl mb-8 shadow-2xl shadow-black/40 mx-auto">
            <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-indigo-400 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
              Step 1/4
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-100 via-slate-50 to-slate-200 bg-clip-text text-transparent mb-4 leading-tight drop-shadow-2xl">
            Set Your Goal
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-md mx-auto drop-shadow-lg">
            Tell us your target and availability. We'll create your perfect plan.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gradient-to-b from-slate-800/70 via-slate-800/50 to-slate-900/60 border border-slate-600/50 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl shadow-black/50 animate-[fadeInUp_0.9s_ease-out]">
          {/* Goal Name */}
          <div className="space-y-3 mb-7">
            <label className="text-sm font-semibold text-slate-300 tracking-wide block">
              🎯 Goal Name
            </label>
            <div className="relative">
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="Final Semester Exams • BPUT 2026"
                className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600/70 hover:border-slate-400/80 focus:border-indigo-400/80 backdrop-blur-xl rounded-2xl text-slate-100 placeholder-slate-400 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 shadow-lg shadow-black/30"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <span className="text-indigo-400 text-lg">📝</span>
              </div>
            </div>
          </div>

          {/* Deadline */}
          <div className="space-y-3 mb-7">
            <label className="text-sm font-semibold text-slate-300 tracking-wide block">
              📅 Deadline
            </label>
            <div className="relative">
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600/70 hover:border-slate-400/80 focus:border-emerald-400/80 backdrop-blur-xl rounded-2xl text-slate-100 placeholder-slate-400 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all duration-300 shadow-lg shadow-black/30"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-400 text-lg pointer-events-none">📆</span>
            </div>
          </div>

          {/* Daily Hours */}
          <div className="space-y-3 mb-10">
            <label className="text-sm font-semibold text-slate-300 tracking-wide block">
              ⏰ Daily Study Time
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="12"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                placeholder="3.5"
                className="w-full px-5 py-4 bg-slate-900/50 border border-slate-600/70 hover:border-slate-400/80 focus:border-amber-400/80 backdrop-blur-xl rounded-2xl text-slate-100 placeholder-slate-400 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-300 shadow-lg shadow-black/30"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-400 text-lg pointer-events-none">hrs</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>1 hr min • 12 hrs max</span>
              <span>Step 0.5 hrs</span>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="w-full bg-slate-800/60 rounded-2xl p-3 border border-slate-700/50 backdrop-blur-xl mb-8">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Setup Progress</span>
              <span>1 / 4</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-700/50 overflow-hidden">
              <div className="h-full w-[25%] bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full shadow-lg shadow-emerald-500/40" />
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate("/topics")}
            disabled={!goalName || !deadline || !dailyHours}
            className="w-full group p-5 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 
                       hover:from-indigo-500 hover:via-indigo-400 hover:to-blue-500 
                       border border-indigo-500/50 backdrop-blur-xl shadow-2xl shadow-indigo-500/40 
                       hover:shadow-indigo-400/50 text-white font-bold text-lg 
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-lg
                       transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02] 
                       active:translate-y-0 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
          >
            <span className="flex items-center justify-center gap-3">
              <span>Continue to Topics →</span>
              <span className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                →
              </span>
            </span>
          </button>
        </div>

        {/* CSE Student Footer */}
        <div className="text-center mt-8 pt-6 border-t border-slate-700/60">
          <p className="text-sm text-slate-400">
            Perfect for CSE students building React/Node/MongoDB portfolios 🚀
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default GoalSetup;
