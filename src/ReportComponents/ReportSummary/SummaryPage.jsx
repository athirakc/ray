import React from 'react'

import { useLocation, useNavigate } from 'react-router-dom';
import IncidentReport from './IncidentReport';
import HSEreport from './HSEreport';
import StopCardReport from './StopCardReport';
import LiftingGear from './LiftingGear';
import QHSE from './QHSE';
import PPE from './PPE';
import MCC from './MCC';
import TBT from './TBT';



function SummaryPage() {


  const location = useLocation();
  const details = location.state;

  console.log(details, "details");

  return (
    <div>
      <>

        {details && (
          details.iScreenId === 20 ? <IncidentReport /> :
            details.iScreenId === 21 ? <StopCardReport /> :
              details.iScreenId === 18 ? <HSEreport name={details.sScreen} /> :
              details.iScreenId === 43 ? <LiftingGear /> :
              details.iScreenId === 44 ? <QHSE /> :
              details.iScreenId === 45 ? <PPE /> :
              details.iScreenId === 46 ? <MCC /> :
              details.iScreenId === 53 ? <TBT /> :

                null
        )}


      </>
    </div >
  )
}


export default SummaryPage
