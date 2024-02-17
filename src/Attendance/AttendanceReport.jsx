import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import DailyProjectWiseReport from './components/DailyProjectWise/DailyProjectWise';

function AttendanceReport() {

  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = location.state?.attendanceReport;
// attendancereport
  useEffect(() => {
    if (!pageTitle) {
      navigate("/home");
    }
  }, [pageTitle, navigate]);

  return (
    
    <div>
    <>

      {pageTitle && (
        pageTitle.iScreenId === 16 ? <DailyProjectWiseReport /> :
          

              null
      )}


    </>
  </div >
  )
}

export default AttendanceReport