import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import IncidentReport from "./IncidentReport";
import HSEreport2 from "./HSEreport2";
import StopCardReport from "./StopCardReport";
import LiftingGear from "./LiftingGear";
import QHSE from "./QHSE";
import PPE from "./PPE";
import MCC from "./MCC";
import TBT from "./TBT";
import Footer from "../../components/Footer/Footer";
import PTIC from "./PTIC";
import FEIL from "./FEIL";
import Accommodation from "./Accommodation";
import HSEInduction from "./HSEInduction";
import { getActionBasedOnuser } from "../../api/settingsApi";
import ReportLabel from "../ReportDashBoard/ReportLabel";
import LMRAReport from "./LMRAReport";

function SummaryPage() {
  const location = useLocation();
  const details = location.state;

  const iUser = localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId"))
    : "";
  const [actions, setActions] = useState([]);
  useEffect(() => {
    const fetchData2 = async () => {
      const response = await getActionBasedOnuser({
        iScreenId: details?.iScreenId,
        uId: iUser,
      });
      if (response?.Status === "Success") {
        const myObject = JSON.parse(response?.ResultData);
        setActions(myObject);
      }
    };
    fetchData2();
  }, [iUser]);
  return (
    <div>
      <>
        {details && actions?.length ?
          (details.iScreenId === 20 ? (
            <IncidentReport />
          ) : details.iScreenId === 21 ? (
            <StopCardReport />
          ) : details.iScreenId === 18 ? (
            <HSEreport2 />
          ) : details.iScreenId === 43 ? (
            <LiftingGear />
          ) : details.iScreenId === 44 ? (
            <QHSE />
          ) : details.iScreenId === 45 ? (
            <PPE />
          ) : details.iScreenId === 46 ? (
            <MCC />
          ) : details.iScreenId === 53 ? (
            <TBT />
          ) : details.iScreenId === 76 ? (
            <PTIC />
          ) : details.iScreenId === 77 ? (
            <FEIL />
          ) : details.iScreenId === 78 ? (
            <Accommodation />
          ) : details.iScreenId === 79 ? (
            <HSEInduction />
          ) : details.iScreenId === 80 ? (
            <ReportLabel actions={actions} />
          ) : details.iScreenId === 86 ? (
            <LMRAReport />
          ) : null) : null}
        <Footer />
      </>
    </div>
  );
}
export default SummaryPage;
