import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "../components/Login/LoginPage";
import Home from "../components/Home/Home";
import SummaryPage from "../components/SummaryPage/SummaryPage";
import ReportSummaryPage from "../ReportComponents/ReportSummary/SummaryPage";
import Attendance from "../Attendance/Attendance";
import AttendanceReport from "../Attendance/AttendanceReport";
import Summury from "../settings/Summury";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "../components/PublicRoute/PublicRoute";
import ProjectSummary from "../components/MasterProject/Project";

export default function RoutesPath() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/summary" element={<ProtectedRoute><SummaryPage /></ProtectedRoute>} />
      <Route path="/projectSummary" element={<ProtectedRoute><ProjectSummary /></ProtectedRoute>} />
      {/* ------------------REPORTS----------------------------------- */}

      <Route path="/Reportsummary" element={<ProtectedRoute><ReportSummaryPage /></ProtectedRoute>} />

      {/* ------------------ATTENDANCE----------------------------------- */}

      <Route path="/Attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
      <Route path="/AttendanceReport" element={<ProtectedRoute><AttendanceReport /></ProtectedRoute>} />

      {/* ------------------SETTINGS----------------------------------- */}

      <Route path="/Settings" element={<ProtectedRoute><Summury /></ProtectedRoute>} />
    </Routes>
  );
}
