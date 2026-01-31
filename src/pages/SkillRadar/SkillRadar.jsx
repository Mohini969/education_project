import React from "react";
import SkillRadarChart from "../../components/charts/SkillRadarChart";

export default function SkillRadar() {
  const radarData = [
    { skill: "DSA", current: 55, target: 85 },
    { skill: "Python", current: 62, target: 80 },
    { skill: "DBMS", current: 45, target: 75 },
    { skill: "OS", current: 50, target: 70 },
    { skill: "Aptitude", current: 58, target: 78 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-6xl mx-auto space-y-7">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Skill Radar Dashboard
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl">
            A quick view of your weakest skills, strongest skills, and what you
            should prioritize next.
          </p>
        </div>

        <SkillRadarChart data={radarData} />
      </div>
    </div>
  );
}
