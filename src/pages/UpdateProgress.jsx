import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProgress, markDayMissed } from "../services/api";

function ProgressUpdate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCompleted = async () => {
    setLoading(true);
    setError("");
    try {
      await updateProgress({ status: "completed" });
      navigate("/today");
    } catch {
      setError("Failed to update progress. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleMissed = async () => {
    setLoading(true);
    setError("");
    try {
      await markDayMissed();
      navigate("/today");
    } catch {
      setError("Failed to mark day as missed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900/80 p-8">
        
        <h2 className="text-2xl font-semibold text-slate-100 mb-2">
          Update Today’s Progress
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          Your response helps the system re-plan upcoming study sessions.
        </p>

        {error && (
          <div className="mb-4 rounded-lg border border-red-800 bg-red-900/20 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={handleCompleted}
            disabled={loading}
            className="w-full rounded-lg bg-emerald-400 px-4 py-3 text-sm font-medium text-slate-950 hover:brightness-110 transition disabled:opacity-50"
          >
            Completed as Planned
          </button>

          <button
            onClick={handleMissed}
            disabled={loading}
            className="w-full rounded-lg bg-rose-400 px-4 py-3 text-sm font-medium text-slate-950 hover:brightness-110 transition disabled:opacity-50"
          >
            Missed Today
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProgressUpdate;
