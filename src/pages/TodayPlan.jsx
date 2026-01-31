import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTodayPlan } from "../services/api";

function TodayPlan() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPlan() {
      try {
        const data = await getTodayPlan();
        setPlan(data);
      } catch (err) {
        setError("Unable to load today’s plan.");
      } finally {
        setLoading(false);
      }
    }

    fetchPlan();
  }, []);

  return (
    <div className="min-h-screen w-screen bg-slate-950 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-slate-50">
            Today’s Study Plan
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            This plan is generated based on your confidence levels,
            remaining time, and previous progress.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-slate-400">
            Loading your adaptive plan…
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-800 bg-red-900/20 p-6 text-red-400">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && plan.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-slate-400">
            <p className="font-medium text-slate-300 mb-1">
              No plan generated yet
            </p>
            <p className="text-sm">
              Add topics and generate a plan to begin your study session.
            </p>
          </div>
        )}

        {/* Plan list */}
        {!loading && plan.length > 0 && (
          <div className="space-y-4">
            {plan.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-5"
              >
                <div>
                  <h3 className="text-slate-100 font-medium">
                    {item.topic}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Allocated time: {item.time}
                  </p>
                </div>

                <span className="text-xs rounded-full bg-sky-500/10 px-3 py-1 text-sky-300">
                  Priority
                </span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        {!loading && plan.length > 0 && (
          <div className="mt-10">
            <button
              onClick={() => navigate("/progress")}
              className="rounded-lg bg-sky-500 px-6 py-3 text-sm font-medium text-slate-950 hover:brightness-110 transition"
            >
              Update Today’s Progress
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodayPlan;
