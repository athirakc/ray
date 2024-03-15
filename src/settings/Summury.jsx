import React from 'react'
import { useLocation } from 'react-router-dom';
import User from './User';
import Role from './Role';
import Footer from '../components/Footer/Footer';
// import NewCompany from './NewCompany';


function Summury() {
    const location = useLocation();
    const details = location.state;

  return (
    <div>
        {details && (
        details.iScreenId === 9 ? <User /> :
          
            details.iScreenId === 10 ? <Role /> :
              null
      )}
                    <Footer/>

      </div>
  )
}

export default Summury