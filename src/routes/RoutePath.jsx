import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "../components/Login/LoginPage";
import Home from "../components/Home/Home";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "../components/PublicRoute/PublicRoute";
import ProjectSummaryPage from "../containers/ProjectRequest/Summary/ProjectSummaryPage";
import IncidentSummaryPage from "../containers/Form/Summary/IncidentSummaryPage";
import IncidentFormDetails from "../containers/Form/Details/IncidentForm/IncidentFormDetails";

export default function RoutesPath() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      
      {/* ------------------PROJECT REQUEST----------------------------------- */}
      <Route path="/ProjectRequestSummary" element={<ProtectedRoute><ProjectSummaryPage /></ProtectedRoute>} />

      <Route path="/summary" element={<ProtectedRoute><IncidentSummaryPage /></ProtectedRoute>} />

<Route path="/incident-form/:iTransId" element={<ProtectedRoute><IncidentFormDetails /></ProtectedRoute>} />
      

    </Routes>

    
  );
}
