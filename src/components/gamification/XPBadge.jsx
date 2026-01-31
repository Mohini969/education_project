import React from "react";
import { Sparkles } from "lucide-react";

export default function XPBadge({ xp = 0, level = 1 }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/15 via-sky-500/10 to-emerald-400/10 backdrop-blur-xl p-5 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
          <Sparkles className="text-indigo-200" size={22} />
        </div>
        <div>
          <p className="text-sm text-slate-300">XP & Level</p>
          <p className="text-xl font-bold text-white">
            Lv {level} • {xp} XP
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-300 mb-2">
          <span>Progress to next level</span>
          <span>{xp % 200}/200</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden border border-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400"
            style={{ width: `${((xp % 200) / 200) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
