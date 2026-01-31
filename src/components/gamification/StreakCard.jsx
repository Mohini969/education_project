import React from "react";
import { Flame } from "lucide-react";

export default function StreakCard({ streak = 0 }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center">
          <Flame className="text-orange-300" size={22} />
        </div>
        <div>
          <p className="text-sm text-slate-300">Daily Streak</p>
          <p className="text-xl font-bold text-white">{streak} days</p>
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-3">
        Consistency beats motivation. Keep the streak alive.
      </p>
    </div>
  );
}
