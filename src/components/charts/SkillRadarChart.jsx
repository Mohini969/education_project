import React from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function SkillRadarChart({ data }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-xl">
      <div className="mb-3">
        <p className="text-sm text-slate-300 uppercase tracking-wide">
          Skill Gap Radar
        </p>
        <p className="text-lg font-semibold text-white">
          Current vs Target
        </p>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
            <PolarRadiusAxis tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                background: "rgba(15,23,42,0.95)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "12px",
                color: "white",
              }}
            />
            <Radar
              name="Current"
              dataKey="current"
              stroke="rgba(56,189,248,0.9)"
              fill="rgba(56,189,248,0.25)"
            />
            <Radar
              name="Target"
              dataKey="target"
              stroke="rgba(34,197,94,0.9)"
              fill="rgba(34,197,94,0.14)"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
