import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import "./BarChart.css";
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
} from "mdb-react-ui-kit";
import { getModalApi } from "../../../api/dashboardApi";
import {
  generateExcelData,
  getCurrentDate,
} from "../ExcelFunction/ExcelFunction";
import { barTable } from "../../../config";
import ModalTable from "../Modal/ModalTable";

export default function BarChart({ data, id }) {
  const [optSmModal, setOptSmModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [chartType, setChartType] = useState();
  const [values, setValues] = useState();
  const [status, setStatus] = useState();
  const [clickedBarIndex, setClickedBarIndex] = useState();

  useEffect(() => {
    // Add any side effects here if needed.
  }, [status]);

  const toggleModal = () => {
    setOptSmModal(!optSmModal);
  };

  const closeModal = () => {
    setOptSmModal(false);
    setClickedBarIndex(null);
  };
  console.log(optSmModal,'----');
  const handleAction = async (value, graphKey) => {
    try {
      setOptSmModal(true);
      let response;
      const commonParams = {
        path: foundData.pathName,
        DisplayLength: 0,
        DisplayStart: 0,
        iType: foundData.iType,
        iGraphType: statusByGraphKey[graphKey],
      };

      if (value.sProject && statusByGraphKey[graphKey]) {
        response = await getModalApi({
          ...commonParams,
          iProject: value.iProject,
          iEmployee: 0,
        });
      } else if (value.sEmployee && statusByGraphKey[graphKey]) {
        response = await getModalApi({
          ...commonParams,
          iProject: 0,
          iEmployee: value.iEmployee,
        });
      }

      setModalData(response);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Find the relevant data for the given id from the barTable array
  const foundData = barTable.find((item) => item.Id === id);

  // Define the order in which the charts should be rendered
  const chartOrder = [
    "M_Project",
    "Y_Project",
    "A_Project",
    "M_Employee",
    "Y_Employee",
    "A_Employee",
  ];

  // Initialize an empty object to store status for each key
  const statusByGraphKey = {};

  // Define a mapping between key names and status values
  const keyToStatusMapping = {
    M_Project: 1,
    Y_Project: 2,
    A_Project: 3,
    M_Employee: 1,
    Y_Employee: 2,
    A_Employee: 3,
  };

  // Initialize an empty array to store the charts
  const charts = [];

  // Iterate through the keys in the specified order and create charts
  for (const key of chartOrder) {
    if (data && typeof data === "object" && data.hasOwnProperty(key)) {
      const chartData = data[key];

      // Check if chartData, chartLabels, and chartValues are defined
      if (!chartData) {
        charts.push(<div key={key}></div>);
        continue; // Skip this iteration if data is missing
      }
      const chartLabels = chartData.map(
        (item) => item.sEmployee || item.sProject
      );

      // Dynamically select the countName based on the key
      const countName =
        key === "M_Project" || key === "M_Employee"
          ? foundData.M_countName
          : key === "Y_Project" || key === "Y_Employee"
          ? foundData.Y_countName
          : key === "A_Project" || key === "A_Employee"
          ? foundData.A_countName
          : null; /* Default value when none of the conditions match */

      const chartValues = chartData.map((item) => {
        if (item && item[countName] !== undefined) {
          return item[countName];
        } else {
          return 0; // or any default value that makes sense in your context
        }
      });

      // Define the title text based on the key
      let titleText = "";
      if (key === "M_Project" || key === "M_Employee") {
        titleText = "CURRENT MONTH";
      } else if (key === "Y_Project" || key === "Y_Employee") {
        titleText = "CURRENT YEAR";
      } else if (key === "A_Project" || key === "A_Employee") {
        titleText = "TILL DATE";
      }

      const options = {
        chart: {
          type: "bar",
          height: 350,
          toolbar: {
            show: false, // Hide the default toolbar
          },
          animations: {
            enabled: false, // Disable animations if needed
          },
          events: {
            click: function (chart, w, e) {
              closeModal();
              const clickedDataPointIndex = e.dataPointIndex;
              const clickedValue = chartData[clickedDataPointIndex];
              if (foundData) {
                const graphKey = key; // Capture the current graph key
                setChartType(graphKey);
                setValues(clickedValue);
                handleAction(clickedValue, graphKey); // Pass the key as a parameter
                setStatus(keyToStatusMapping[key]);
              }
            },
          },
        },
        title: {
          text: titleText, // Set the title text dynamically
          align: "center",
          style: {
            fontSize: "16px",
            color: "#000",
            offsetY: -10,
            fontWeight: "normal",
          },
        },
        legend: {
          position: "top",
          show: false, // Combine legend properties into a single legend object
        },
        xaxis: {
          categories: chartLabels,
          labels: {
            style: {
              fontSize: "12px",
            },
          },
        },
        plotOptions: {
          bar: {
            columnWidth: "45%",
            distributed: true,
          },
        },
        dataLabels: {
          enabled: false,
        },
      };

      const series = [
        {
          name: foundData.A_countName.slice(2),
          data: chartValues,
        },
      ];

      // Store the status for this graph key
      statusByGraphKey[key] = keyToStatusMapping[key];

      charts.push(
        <div
          key={key}
          className="chart-container"
          style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)" }}
        >
          <div className="chart">
            <ReactApexChart options={options} series={series} type="bar" />
          </div>
        </div>
      );
    } else {
      // If the property is missing, you can render a placeholder or a message
    }
  }

  const handleExcel = async () => {
    if (modalData) {
      try {
        const excelBuffer = generateExcelData(modalData);
        const blob = new Blob([excelBuffer], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        const excelDate = getCurrentDate();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;

        const chartTypeWithoutFirstTwoLetters = chartType.substring(2);
        const timePeriodMap = {
          M_Project: "Current Month",
          Y_Project: "Current Year",
          A_Project: "Till Date",
          M_Employee: "Current Month",
          Y_Employee: "Current Year",
          A_Employee: "Till Date",
        };

        const timePeriod = timePeriodMap[chartType] || "Unknown"; // Default to "Unknown" if not found in the map

        a.download = `${foundData.chartName} ${chartTypeWithoutFirstTwoLetters} Wise ${timePeriod} ${excelDate}.xlsx`;
        a.click();
      } catch (error) {
        console.error("Error generating Excel:", error);
        toast.error("Error generating Excel");
      }
    }
  };

  return (
    <div>
      {/* Charts container */}
      {data ? (
        <>
          <div className="charts-group">
            <div className="group-header">
              <h5
                className="p-3 text-normal"
                style={{ fontWeight: "bold", textTransform: "uppercase" }}
              >
                {foundData.chartName} PROJECT WISE
              </h5>
            </div>
            <div className="charts-container">
              {charts.slice(0, 3).map((chart, index) => (
                <div key={index} className="chart-container">
                  <div className="chart">{chart}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Second Group of Charts */}
          {charts && charts.length > 3 ? (
            <div className="charts-group">
              <div className="group-header">
                <h5
                  className="p-3 text-normal"
                  style={{ fontWeight: "bold", textTransform: "uppercase" }}
                >
                  {foundData.chartName} EMPLOYEE WISE
                </h5>
              </div>
              <div className="charts-container">
                {charts.slice(3).map((chart, index) => (
                  <div key={index} className="chart-container">
                    <div className="chart">{chart}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : null}

      {/* Modal */}
      {modalData && (
        <MDBModal show={optSmModal} tabIndex="-1" onHide={closeModal}>
          <MDBModalDialog size="xl">
            <MDBModalContent>
              <MDBModalHeader>
                <MDBModalTitle>
                  {/* Conditional title based on 'status' */}
                  {status === 1 && (
                    <h2 style={{ fontWeight: "bold" }}>
                      {foundData.chartName} CURRENT MONTH
                    </h2>
                  )}
                  {status === 2 && (
                    <h2 style={{ fontWeight: "bold" }}>
                      {foundData.chartName} CURRENT YEAR
                    </h2>
                  )}
                  {status === 3 && (
                    <h2 style={{ fontWeight: "bold" }}>
                      {foundData.chartName} TILL DATE
                    </h2>
                  )}
                </MDBModalTitle>
                <div className="modal-buttons">
                  <MDBBtn
                    className="btn-primary"
                    color="blue"
                    onClick={handleExcel}
                  >
                    Excel
                  </MDBBtn>
                  <MDBBtn
                    className="btn-danger"
                    color="red"
                    onClick={closeModal}
                  >
                    Close
                  </MDBBtn>
                </div>
              </MDBModalHeader>
              <MDBModalBody>
                {values && (values.sProject || values.sEmployee) ? (
                  <>
                    <h5>
                      <h2
                        className="p-1"
                        style={{
                          fontSize: "15px",
                          fontFamily: "Verdana, sans-serif",
                        }}
                      >
                        Project : {values.sProject || values.sEmployee}
                      </h2>
                      {values.ProjectCode || values.iEmployee ? (
                        <h2
                          className="p-1"
                          style={{
                            fontSize: "15px",
                            fontFamily: "Verdana, sans-serif",
                          }}
                        >
                          Code : {values.ProjectCode || values.iEmployee}
                        </h2>
                      ) : null}
                    </h5>
                  </>
                ) : (
                  <>
                    <h2
                      className="p-1"
                      style={{
                        fontSize: "15px",
                        fontFamily: "Verdana, sans-serif",
                      }}
                    >
                      Project : N/A
                    </h2>
                    <h2
                      className="p-1"
                      style={{
                        fontSize: "15px",
                        fontFamily: "Verdana, sans-serif",
                      }}
                    >
                      Code : N/A
                    </h2>
                  </>
                )}

                {/* Render a table component with 'modalData' */}
                <ModalTable data={modalData} />
              </MDBModalBody>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      )}
    </div>
  );
}
