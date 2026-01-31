// src/services/api.js

// Simulate network delay (optional)
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

/**
 * getTodayPlan()
 * Mock API call for today's adaptive plan
 * Used in TodayPlan.jsx
 */
export async function getTodayPlan() {
  await wait(500);

  return {
    date: new Date().toDateString(),
    progress: 0.76,
    tasksCompleted: 12,
    totalTasks: 15,
    confidenceTrend: 0.62,
    focusTitle: "Adaptive study timeline",
    tasks: [
      { id: 1, title: "DSA: Arrays & Prefix Sum", duration: "45 min", status: "done" },
      { id: 2, title: "DBMS: Normalization Quiz", duration: "20 min", status: "pending" },
      { id: 3, title: "OS: Deadlock Notes", duration: "30 min", status: "pending" },
      { id: 4, title: "Aptitude: Time & Work Practice", duration: "25 min", status: "pending" },
    ],
  };
}
