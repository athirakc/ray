import React, { useEffect, useState } from "react";
import "./ProfileBox.css";
import { toast } from "react-hot-toast";
import { GetBestEmployee } from "../../api/dashboardApi";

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
    <div className="card-container">
      {employeData &&
        employeData.map((employee, index) => (
          <div className="card ml-2 mb-2" key={index}>
            <div className="flex flex-col items-center ">
              <img
                className="w-32 h-32 object-cover rounded-full shadow-lg mb-2"
                src={employee.EmployeePhoto}
              />
            </div>
            <h1 className="title">Best {employee.Category}</h1>
            <p className="title">
              {employee.sMonth}-{employee.sYear}
            </p>
            <p>
              {employee.Employee} (${employee.EmployeeCode})
            </p>
          </div>
        ))}
    </div>
  );
}
