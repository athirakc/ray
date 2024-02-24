import React, { useEffect, useState } from "react";

import { toast } from "react-hot-toast";
import { GetBestEmployee } from "../../api/dashboardApi";
import {
  CCard,
  CCardBody,
  CCardFooter,
  CCardImage,
  CCardText,
  CCardTitle,
  CCol,
  CImage,
  CRow,
} from "@coreui/react";

export default function ProfileBox() {
  const [employeData, setEmployeData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await GetBestEmployee();
        if (response.Status === "Success") {
          const parsedData = JSON.parse(response.ResultData);
          setEmployeData(parsedData);
        } else {
          toast.error("Something Went Wrong");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);
  return (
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
                <CCardText className="text-sm">{`${employee.Employee} (${employee.EmployeeCode})`}</CCardText>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
    </CRow>
  );
}
