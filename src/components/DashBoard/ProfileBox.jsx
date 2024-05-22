import React, { useEffect, useState } from "react";
import { GetBestEmployee } from "../../api/dashboardApi";
import {
  CCard,
  CCardBody,
  CCardText,
  CCol,
  CImage,
  CRow,
} from "@coreui/react";
import Loader from "../Loader/Loader";

export default function ProfileBox() {
  const [employeData, setEmployeData] = useState(null);
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        handleOpen()
        const response = await GetBestEmployee();
        if (response.Status === "Success") {
          const parsedData = JSON.parse(response.ResultData);
          setEmployeData(parsedData);
          
        } 
        handleClose()
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);
  return (
    <>
    <CRow className="m-1">
      {employeData &&
        employeData.map((employee, index) => (
          <CCol xs key={index} className="p-1">
            <CCard style={{ boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)", height: "320px"  }}>
              <div className="text-center">
                <CImage
                  rounded
                  src={employee.EmployeePhoto}
                  width={150}
                  height={150}
                  className="rounded-circle"
                />
              </div>
              <CCardBody className="text-center">
                <CCardText className="text-md p-0 mb-1">{` ${employee.Category}`}</CCardText>
                <CCardText className="text-md p-0 mb-1">{` ${employee.sMonth}-${employee.sYear}`}</CCardText>
                <CCardText className="text-lg p-0 mb-1">{` ${employee.CompanyName}`}</CCardText>
                <CCardText className="text-sm">{`${employee.Employee} (${employee.EmployeeCode})`}</CCardText>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
    </CRow>
    <Loader open={open} handleClose={handleClose} />
    </>
  );
}
