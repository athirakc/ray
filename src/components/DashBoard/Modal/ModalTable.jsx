import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Zoom,
} from "@mui/material";

import {
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
} from "mdb-react-ui-kit";
import PrintIcon from "@mui/icons-material/Print";
import { buttonColors, secondaryColorTheme } from "../../../config";
import { generateExcelData, getCurrentDate } from "../ExcelFunction/ExcelFunction";

const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${buttonColors}`, // Set text color
    backgroundColor: `${secondaryColorTheme}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
    fontSize: "12px",
    padding: "6px 10px",
  };

const columns = [
  { id: "docNo", label: "DocNo", minWidth: 170 },
  { id: "date", label: "Date", minWidth: 100 },
  {
    id: "location",
    label: "Location",
    minWidth: 170,
    align: "right",
    format: (value) => value.toLocaleString("en-US"),
  },
  {
    id: "createdBy",
    label: "InitialedBy",
    minWidth: 170,
    align: "right",
    format: (value) => value.toFixed(2),
  },
];

export default function ModalTable({
  isOpen,
  data,
  handleCloseModal,
  status,
  chartType,
  values,
  foundData,
}) {
  const modalStyle = {
    display: isOpen ? "block" : "none",
  };
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const rows =
    data &&
    data.map((item) => ({
      docNo: item.DocNo,
      date: item.Date,
      location: item.Location,
      createdBy: item.CreatedBy,
    }));

  const filteredRows =
    rows &&
    rows.filter((row) =>
      Object.values(row).some((value) =>
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );



  useEffect(()=>{
    setPage(0)
  },[data])

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleExcel = async () => {
    if (data) {
      try {
        const excelBuffer = generateExcelData(data);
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
      }
    }
  };

  return (
    <div>
      <div
        className={`modal-backdrop fade ${isOpen ? "show" : ""}`}
        style={{
          display: isOpen ? "block" : "none",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      ></div>

      <Zoom in={isOpen} timeout={isOpen ? 400 : 300}>
        <div
          className={`modal ${isOpen ? "modal-open" : ""}`}
          style={modalStyle}
        >
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content">
              <MDBModalContent sx={{ maxHeight: "150px" }}>
                <MDBModalHeader>
                  <MDBModalTitle>
                    {/* Conditional title based on 'status' */}
                    {status === 1 && (
                      <h6
                        style={{
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {foundData.chartName} CURRENT MONTH
                      </h6>
                    )}
                    {status === 2 && (
                      <h6
                        style={{
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {foundData.chartName} CURRENT YEAR
                      </h6>
                    )}
                    {status === 3 && (
                      <h6
                        style={{
                          fontWeight: "bold",
                          textTransform: "uppercase",
                        }}
                      >
                        {foundData.chartName} TILL DATE
                      </h6>
                    )}
                  </MDBModalTitle>
                  <div className="modal-buttons">
                   

                    <Button
                  onClick={handleExcel }
                  variant="contained"
                  sx={{mr:1}}
                  startIcon={<PrintIcon />}
                  style={buttonStyle}
                >
                   Excel
                </Button>
                <Button
                  onClick={handleCloseModal}
                  variant="contained"
                  startIcon={<CloseIcon />}
                  style={buttonStyle}
                >
                  Close
                </Button>
                  </div>
                </MDBModalHeader>
                <MDBModalBody>
                  {values && (values.sProject || values.sEmployee) ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <h5>
                          <h2
                            style={{
                              fontSize: "12px",
                              transform: "none",
                            }}
                          >
                            Project : {values.sProject || values.sEmployee}
                          </h2>
                          {values.ProjectCode || values.iEmployee ? (
                            <h2
                              style={{
                                fontSize: "12px",
                                transform: "none",
                              }}
                            >
                              Code : {values.ProjectCode || values.iEmployee}
                            </h2>
                          ) : null}
                        </h5>
                        <TextField
                          label="Search"
                          size="small"
                          autoComplete="off"
                          variant="outlined"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          sx={{ margin: "10px" }}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <h2
                        style={{
                          fontSize: "12px",
                          textAlign: "left",
                        }}
                      >
                        Project : N/A
                      </h2>
                      <h2
                        style={{
                          fontSize: "12px",
                          textAlign: "left",
                        }}
                      >
                        Code : N/A
                      </h2>
                    </>
                  )}

                  {/* Render a table component with 'modalData' */}

                  <Paper sx={{ width: "100%" }}>
                    <TableContainer
                      style={{ maxHeight: "calc(100vh - 370px)" }}
                    >
                      <Table
                        stickyHeader
                        aria-label="sticky table"
                        sx={{ border: "1px solid rgba(224, 224, 224, 1)" }}
                      >
                        <TableHead >
                          <TableRow >
                            {columns.map((column) => (
                              <TableCell
                                key={column.id}
                                sx={{
                                  padding: "4px",
                                  border: "1px solid #ddd",
                                  whiteSpace: "nowrap",
                                  width: "calc(100% / 4)",
                                  color:"#fff",
                                  background: `${secondaryColorTheme}`
                                }}
                                align="center" // Set the alignment to left
                                padding="normal"
                              >
                                {column.label}
                              </TableCell>
                            ))}
                          </TableRow>
                        </TableHead>
                        {filteredRows && filteredRows?.length ? (
                          <TableBody>
                            {filteredRows
                              .slice(
                                page * rowsPerPage,
                                page * rowsPerPage + rowsPerPage
                              )
                              .map((row) => (
                                <TableRow
                                  hover
                                  role="checkbox"
                                  tabIndex={-1}
                                  key={row.docNo}
                                >
                                  {columns.map((column) => {
                                    const value = row[column.id];
                                    return (
                                      <TableCell
                                        sx={{
                                          padding: "4px",
                                          border: "1px solid #ddd",
                                          whiteSpace: "nowrap",
                                          width: "calc(100% / 4)",
                                        }}
                                        key={column.id}
                                        component="th"
                                        scope="row"
                                        padding="normal"
                                        align="center"
                                      >
                                        {column.format &&
                                        typeof value === "number"
                                          ? column.format(value)
                                          : value}
                                      </TableCell>
                                    );
                                  })}
                                </TableRow>
                              ))}
                          </TableBody>
                        ) : null}
                      </Table>
                    </TableContainer>
                    <TablePagination
                      rowsPerPageOptions={[10, 25, 100]}
                      component="div"
                      count={filteredRows?.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                  </Paper>
                </MDBModalBody>
              </MDBModalContent>
            </div>
          </div>
        </div>
      </Zoom>
    </div>
  );
}
