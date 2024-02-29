import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import "./BarChart.css";
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { getModalApi } from "../../../api/dashboardApi";
import { barTable } from "../../../config";
import ModalTable from "../Modal/ModalTable";
import Loader from "../../Loader/Loader";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";

export default function BarChart({ data, id }) {
  const [open, setOpen] = React.useState(false);
  const [modalData, setModalData] = useState(null);
  const [chartType, setChartType] = useState();
  const [values, setValues] = useState();
  const [status, setStatus] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Add any side effects here if needed.
  }, [status]);

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const handleCloseAlert = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setWarning(false);
  };

  const handleOpenAlert = () => {
    setWarning(true);
  };

  const handleAction = async (value, graphKey) => {
    try {
      let response;
      const commonParams = {
        path: foundData.pathName,
        DisplayLength: 0,
        DisplayStart: 0,
        iType: foundData.iType,
        iGraphType: statusByGraphKey[graphKey],
      };
       handleOpen()
      if (value?.sProject && statusByGraphKey[graphKey]) {
        response = await getModalApi({
          ...commonParams,
          iProject: value.iProject,
          iEmployee: 0,
        });
        setModalData(response);
        handleOpenModal()
      } else if (value?.sEmployee && statusByGraphKey[graphKey]) {
        response = await getModalApi({
          ...commonParams,
          iProject: 0,
          iEmployee: value.iEmployee,
        });
        setModalData(response);
        handleOpenModal()
      }else{
        handleCloseModal()
        setModalData([])
        setMessage("Please try again")
        handleOpenAlert()
      }
      handleClose()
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
        (item) => item?.sEmployee || item?.sProject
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

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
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

      <ModalTable
        isOpen={isModalOpen}
        data={modalData}
        handleCloseModal={handleCloseModal}
        values={values}
        chartType={chartType}
        status={status}
        foundData={foundData}
      />
        <Loader open={open} handleClose={handleClose} />
        <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </div>
  );
}
