import React from "react";
import { useNavigate } from "react-router-dom";

function ProgressUpdate() {
  const navigate = useNavigate();

  const buttons = [
    {
      action: () => navigate("/today"),
      title: "Completed as Planned",
      subtitle: "✅ Plan on track. Tomorrow adapts automatically.",
      color: "from-emerald-500 via-emerald-400 to-teal-500",
      shadow: "shadow-emerald-500/40 shadow-black/30",
      icon: "✅",
      animation: "animate-[fadeInUp_0.3s_ease-out]",
    },
    {
      action: () => navigate("/today"),
      title: "Partially Completed",
      subtitle: "🟡 Adjust tomorrow's plan based on what you covered.",
      color: "from-amber-500 via-orange-400 to-yellow-500",
      shadow: "shadow-amber-500/40 shadow-black/30",
      icon: "🟡",
      animation: "animate-[fadeInUp_0.5s_ease-out]",
    },
    {
      action: () => navigate("/today"),
      title: "Missed Today",
      subtitle: "🔴 We'll rebalance your schedule tomorrow.",
      color: "from-rose-500 via-pink-500 to-red-500",
      shadow: "shadow-rose-500/40 shadow-black/30",
      icon: "🔴",
      animation: "animate-[fadeInUp_0.7s_ease-out]",
    },
  ];

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-600/20 to-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-600/20 to-teal-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-600/30 to-emerald-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-transparent to-indigo-900/60 pointer-events-none" />
      </div>

      <div className="relative w-full max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-800/70 border border-slate-600/60 backdrop-blur-xl mb-8 shadow-2xl shadow-black/40">
            <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-indigo-400 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
              Daily Progress Check-in
            </span>
          </div>
          
          <div className="animate-[fadeInUp_0.6s_ease-out]">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-slate-100 via-slate-50 to-slate-200 bg-clip-text text-transparent mb-4 leading-tight drop-shadow-2xl">
              Update Progress
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-md mx-auto drop-shadow-lg">
              Tell us how today went. Your schedule adapts instantly.
            </p>
          </div>
        </div>

        {/* Main Cards Container */}
        <div className="space-y-5 max-w-md mx-auto">
          {buttons.map((btn, index) => (
            <button
              key={btn.title}
              onClick={btn.action}
              className={`
                group relative w-full p-7 rounded-3xl 
                bg-gradient-to-b from-slate-800/70 via-slate-800/50 to-slate-900/60 
                border border-slate-600/50 hover:border-slate-400/70 
                backdrop-blur-2xl shadow-2xl shadow-black/50 
                hover:shadow-[0_25px_50px_rgba(0,0,0,0.6),${btn.shadow}]
                transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02]
                active:translate-y-0 active:scale-[0.98] active:shadow-xl
                ${btn.animation}
              `}
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-2xl 
                             bg-gradient-to-br ${btn.color}/25 backdrop-blur-xl 
                             shadow-xl shadow-black/40 
                             group-hover:shadow-2xl group-hover:shadow-[${btn.shadow}]
                             group-hover:scale-110 transition-all duration-400">
                <span className="text-3xl drop-shadow-lg group-hover:scale-110 transition-transform duration-200">
                  {btn.icon}
                </span>
              </div>

              {/* Content - PERFECT DARK TEXT */}
              <div className="text-center space-y-2">
                <h3 className="text-xl md:text-2xl font-black 
                              bg-gradient-to-r from-slate-100 via-white to-slate-100 
                              bg-clip-text text-transparent drop-shadow-lg
                              group-hover:from-slate-50 group-hover:to-slate-50
                              transition-all duration-300">
                  {btn.title}
                </h3>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed 
                              group-hover:text-slate-200 drop-shadow-md
                              transition-all duration-300 max-w-xs mx-auto">
                  {btn.subtitle}
                </p>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r ${btn.color} 
                             opacity-0 group-hover:opacity-20 blur-xl 
                             transition-all duration-700" />
              
              {/* Shine effect */}
              <div className="absolute inset-0 rounded-3xl 
                             bg-gradient-to-r from-transparent via-slate-100/20 to-transparent 
                             opacity-0 group-hover:opacity-100 transition-opacity duration-500 
                             -skew-x-12 animate-shimmer" />
            </button>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 pt-8 border-t border-slate-700/60 text-center">
          <div className="flex items-center justify-center gap-8 text-sm md:text-base text-slate-400 mb-4 drop-shadow-md">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              5-day streak
            </span>
            <span>•</span>
            <span>87% completion rate</span>
          </div>
          <div className="w-full max-w-md mx-auto bg-slate-800/70 rounded-2xl p-4 border border-slate-600/50 backdrop-blur-xl shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Weekly Progress</span>
              <span>87%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-700/60 overflow-hidden">
              <div className="h-full w-[87%] bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full shadow-lg shadow-emerald-500/40 animate-[pulse_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skew-x(-12deg); }
          100% { transform: translateX(100%) skew-x(-12deg); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ProgressUpdate;
