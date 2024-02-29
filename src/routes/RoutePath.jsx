import React from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from '../components/Login/LoginPage';
import Home from '../components/Home/Home';
import SummaryPage from '../components/SummaryPage/SummaryPage';
import ReportSummaryPage from '../ReportComponents/ReportSummary/SummaryPage';
import Attendance from '../Attendance/Attendance';
import AttendanceReport from '../Attendance/AttendanceReport';
import Summury from '../settings/Summury';


export default function RoutesPath() {
  return (
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/home" element={<Home />} />
    <Route path="/summary" element={<SummaryPage />} />






{/* ------------------REPORTS----------------------------------- */}

    <Route path="/Reportsummary" element={<ReportSummaryPage />} />







{/* ------------------ATTENDANCE----------------------------------- */}

<Route path="/Attendance" element={<Attendance />} />
<Route path="/AttendanceReport" element={<AttendanceReport />} />






{/* ------------------SETTINGS----------------------------------- */}

<Route path="/Settings" element={<Summury />} />


    </Routes>
  )
}
