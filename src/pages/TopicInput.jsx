import React from "react";
import { useNavigate } from "react-router-dom";

function TopicInput() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      
      {/* Top Section */}
      <section className="w-full px-6 py-10 border-b border-slate-800">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-sky-400/80">
            Smart Study Planner
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold text-slate-50">
            Add your study topics
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Tell the system what you plan to study and how confident you feel.
            Topics with lower confidence will automatically get higher priority.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full px-6 py-12">
        <div className="mx-auto max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Input Area */}
            <div className="lg:col-span-2 bg-slate-900/70 border border-slate-800 backdrop-blur-xl rounded-xl p-8">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Topic Name */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Topic name
                  </label>
                  <input
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
                    placeholder="e.g. Integration, React Hooks"
                  />
                </div>

                {/* Confidence */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Confidence level <span className="text-slate-500">(1–5)</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/40"
                    placeholder="1 = low, 5 = very confident"
                  />
                </div>

                {/* Actions */}
                <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="button"
                    className="flex-1 rounded-lg border border-sky-500/70 bg-sky-500/10 px-4 py-3 text-sm font-medium text-sky-100 transition hover:bg-sky-500 hover:text-slate-950"
                  >
                    + Add topic
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/today")}
                    className="flex-1 rounded-lg bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                  >
                    Generate today’s plan →
                  </button>
                </div>
              </form>
            </div>

            {/* Guidance Panel */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-sm text-slate-400">
              <h3 className="text-slate-200 font-medium mb-3">
                How this works
              </h3>
              <ul className="space-y-2 list-disc list-inside">
                <li>Lower confidence topics get higher priority</li>
                <li>Plans adapt daily based on your progress</li>
                <li>Missed days are auto-adjusted</li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default TopicInput;
