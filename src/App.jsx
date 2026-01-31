import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import GoalSetup from "./pages/GoalSetup";
import TopicInput from "./pages/TopicInput";
import TodayPlan from "./pages/TodayPlan";
import ProgressUpdate from "./pages/ProgressUpdate";
import QuizHome from "./pages/Quiz/QuizHome";
import QuizPlay from "./pages/Quiz/QuizPlay";
import QuizResult from "./pages/Quiz/QuizResult";
import DailyChallenge from "./pages/Challenges/DailyChallenge";
import SkillRadar from "./pages/SkillRadar/SkillRadar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/goal" element={<GoalSetup />} />
        <Route path="/topics" element={<TopicInput />} />
        <Route path="/today" element={<TodayPlan />} />
        <Route path="/progress" element={<ProgressUpdate />} />
        <Route path="/quiz" element={<QuizHome />} />
      <Route path="/quiz/play" element={<QuizPlay />} />
      <Route path="/quiz/result" element={<QuizResult />} />

      <Route path="/challenge" element={<DailyChallenge />} />
      <Route path="/radar" element={<SkillRadar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
