import React, { useEffect, useState } from "react";
import { GetCountGraph, GetCountReportGraph } from "../../api/dashboardApi";
import { MDBCard, MDBCol, MDBInput, MDBRow } from "mdb-react-ui-kit";
import { CButton } from "@coreui/react";
import { barTable, buttonColors, reportBarTable, secondaryColorTheme } from "../../config";
import { Box, Button } from "@mui/material";
import Loader from "../../components/Loader/Loader";
import Header from "../../components/Header/Header";
import ReportBarChart from "./ReportBarChart";
import PieChart from "../../components/DashBoard/PieChart/PieChart";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function ReportLabel({ actions }) {

  const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${secondaryColorTheme}`, // Set text color
    backgroundColor: `${buttonColors}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
    fontSize: "12px",
    padding: "6px 10px",
  };
  const getInitialFormData = () => {
    const initialToDate = new Date();
    const initialFromDate = new Date();
    initialFromDate.setDate(initialToDate.getDate() - 7);
    // initialFromDate.setDate(1);

    return {
      FromDate: initialFromDate.toISOString().split("T")[0],
      ToDate: initialToDate.toISOString().split("T")[0],
    };
  };

  const [formData, setFormData] = useState(getInitialFormData);
  const [id, setId] = useState(null);
  const [chartType, setChartType] = useState(null);
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(false);
  const [filterData, setFilterData] = useState([]);

  const direction = useNavigate();


  const handleDateChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleButtonClick = async (value, type, formData) => {
    try {
      setId(value);
      setChartType(type);
      handleOpen();
      const response = await GetCountReportGraph(value, formData.FromDate, formData.ToDate);
      if (response.Status === "Success") {
        const parsedData = JSON.parse(response.ResultData);
        setData(parsedData);
      }
      handleClose();
    } catch (error) {
      console.error("Error fetching data:", error);
      handleClose();
    }
  };



  useEffect(() => {
    const filterBarTable = (barTable, actions) => {
      return barTable.filter(barItem =>
        actions.some(action => action.iScreenId === barItem.iScreenId)
      );
    };
    const filteredBarTable = filterBarTable(reportBarTable, actions);
    setFilterData(filteredBarTable);
    if (filteredBarTable.length > 0) {
      handleButtonClick(filteredBarTable[0].Id, filteredBarTable[0].chartType, formData);
    }
  }, [actions]);

  return (
    <>
      <Header />
      
      <MDBCard
        className="text-center mb-5"
        style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <Box sx={{display:'flex',justifyContent:'end',p:1}}>
      <Button
                  onClick={() => direction("/home")}
                  variant="contained"
                  startIcon={<CloseIcon />}
                  style={buttonStyle}
                >
                  Close
                </Button>
      </Box>
        <Box  >
          <MDBRow style={{ display: 'flex', justifyContent: 'center' }}>
            <MDBCol lg="3" md="4" sm="6" xs="12">
              <div className="mb-3">
                <MDBInput
                  required
                  id={`form3Example`}
                  type="date"
                  size="small"
                  label="From Date"
                  value={formData.FromDate}
                  onChange={(e) =>
                    handleDateChange("FromDate", e.target.value)
                  }
                  labelStyle={{
                    fontSize: "15px",
                  }}
                  onKeyDown={(e) => e.preventDefault()}
                  onClick={(e) => e.target.showPicker?.()} // This line is for modern browsers
                  onFocus={(e) => e.target.showPicker?.()} // Fallback for when the field is focused
                />
              </div>
            </MDBCol>
            <MDBCol lg="3" md="4" sm="6" xs="12">
              <div className="mb-3">
                <MDBInput
                  required
                  id={`form3Example`}
                  type="date"
                  size="small"
                  label="To Date"
                  value={formData.ToDate}
                  onChange={(e) =>
                    handleDateChange("ToDate", e.target.value)
                  }
                  labelStyle={{
                    fontSize: "15px",
                  }}
                  onKeyDown={(e) => e.preventDefault()}
                  onClick={(e) => e.target.showPicker?.()}
                  onFocus={(e) => e.target.showPicker?.()}
                />
              </div>
            </MDBCol>
          </MDBRow>
        </Box>
        <div
          className="button-container pb-2"
          style={{
            overflowX: "auto",
            whiteSpace: "nowrap",
            paddingTop: "20px",
            scrollbarWidth: "thin", // Firefox
            scrollbarColor: "#888 #f5f5f5", // Firefox
          }}
        >
          <div
            className="button-group m-2"
            style={{
              display: "inline-flex",
            }}
          >


            {filterData.map((barData) => (
              <CButton
                key={barData.Id}
                onClick={() => handleButtonClick(barData.Id, barData.chartType, formData)}
                className={`dashboard-button  ${id === barData.Id ? "active" : ""
                  }`}
                shape="rounded-pill"
                color="white"
                style={{
                  marginRight: "10px",
                  height: "40px",
                  width: "auto",
                  minWidth: "85px",
                  textTransform: "none",
                  backgroundColor: `${barData?.colorBg}`,
                  color: "white",
                }}
              >
                {barData.chartName}
              </CButton>
            ))}

          </div>
        </div>
        <div className="chart-container" style={{ minHeight: "auto" }}>
          {chartType === "PIE" && data ? (
            <PieChart id={id} data={data} />
          ) : chartType === "BAR" && data ? (
            <ReportBarChart id={id} data={data} />
          ) : null}
        </div>
        <Loader open={open} handleClose={handleClose} />
      </MDBCard>
    </>
  );
}
