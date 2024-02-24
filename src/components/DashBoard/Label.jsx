import React, { useState } from "react";
import { GetCountGraph } from "../../api/dashboardApi";
import { barTable, buttonColors, secondaryColorTheme } from "../../config";
import { Box } from "@mui/material";
import { MDBCard } from "mdb-react-ui-kit";
import { CButton } from "@coreui/react";
import PieChart from "./PieChart/PieChart";
import BarChart from "./BarChart/BarChart";

export default function Label() {
  const [id, setId] = useState();
  const [chartType, setChartType] = useState();
  const [data, setData] = useState();

  const handleButtonClick = async (value, type) => {
    try {
      setId(value);
      setChartType(type);
      const response = await GetCountGraph(value);
      if (response.Status === "Success") {
        const parsedData = JSON.parse(response.ResultData);
        setData(parsedData);
      } else {
        toast.error("Something Went Wrong");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Error fetching data");
    }
  };

  return (
    <MDBCard
      className="text-center "
      style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
    >
      <div className="button-container pb-2">
        <div className="button-group m-2 ">
          {barTable &&
            barTable.map((barData) => (
              <CButton
                key={barData.Id}
                onClick={() => handleButtonClick(barData.Id, barData.chartType)}
                className={`dashboard-button ${
                  id === barData.Id ? "active" : ""
                }`}
                color="primary"
                shape="rounded-pill"
                style={{ marginRight: "10px", height: "40px", width: "150px",     textTransform: "none", }}
              >
                {" "}
                {barData.chartName}
              </CButton>
            ))}
        </div>
      </div>
      <div className="chart-container" style={{ minHeight: "50vh" }}>
        {chartType === "PIE" ? (
          <PieChart id={id} data={data} />
        ) : chartType === "BAR" ? (
          <BarChart id={id} data={data} /> 
        ) : null}
      </div>
    </MDBCard>
  );
}
