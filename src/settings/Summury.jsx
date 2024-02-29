import React from 'react'
import { useLocation } from 'react-router-dom';
import User from './User';

function Summury() {
    const location = useLocation();
    const details = location.state;

  return (
    <div>
        {details && (
        details.iScreenId === 9 ? <User /> :
          
            details.iScreenId === 10 ? <TBT /> :
              null
      )}</div>
  )
}

export default Summury