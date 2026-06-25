import { Routes, Route, Navigate } from "react-router-dom";

import Profile from "../pages/Profile/Profile";
// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Landing from "../pages/Landing/Landing";

// Public Pages
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";
import Settings from "../pages/Settings/Settings";


// Preparation
import AIInterview from "../pages/Interview/Preparation/AIInterview";
import ReadinessReport from "../pages/Interview/Preparation/Report";
import ResumeReview from "../pages/Interview/Preparation/ResumeReview";
import TechnicalPractice from "../pages/Interview/Preparation/TechnicalPractice";

// Live Interview
import BookHRInterview from "../pages/Interview/LiveInterview/BookHRInterview";
import FinalFeedback from "../pages/Interview/LiveInterview/FinalFeedback";
import JoinInterview from "../pages/Interview/LiveInterview/JoinInterview";
import LiveInterviewRoom from "../pages/Interview/LiveInterview/LiveInterviewRoom";
import UpcomingInterview from "../pages/Interview/LiveInterview/UpcomingInterview";
import InterviewHistory from "../pages/Interview/LiveInterview/InterviewHistory";
import BookMark from "../pages/Interview/LiveInterview/BookMark";


// Roadmap
import InterviewRoadmap from "../pages/Interview/interviewRoadmap";

function AppRoutes() {
  return (
    <Routes>

      {/* Redirect Home → Dashboard
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      /> */}

      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/interview" element={<InterviewRoadmap />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/interview/ai" element={<AIInterview />} />
        <Route path="/interview/technical" element={<TechnicalPractice />} />
        <Route path="/interview/resume" element={<ResumeReview />} />
        <Route path="/interview/readiness" element={<ReadinessReport />} />

        <Route path="/interview/book-hr" element={<BookHRInterview />} />
        <Route path="/interview/upcoming" element={<UpcomingInterview />} />
        <Route path="/interview/join" element={<JoinInterview />} />
        <Route path="/interview/live" element={<LiveInterviewRoom />} />
        <Route path="/interview/final-feedback" element={<FinalFeedback />}/>
        <Route path="/interview/history" element={<InterviewHistory />} />
        <Route path="/interview/bookmarks" element={<BookMark />} />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
            404 - Page Not Found
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;