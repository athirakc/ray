import React, { useEffect, useState } from 'react'
import Header from "../../components/Header/Header";
import { Box, Paper } from '@mui/material';
import { buttonColors, secondaryColorTheme } from "../../config";
import Stack from "@mui/material/Stack";
import { Button, ButtonGroup, TextField } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import AutoComplete from "../AutoComplete/AutocompleteGetprjct";
import AutoComplete2 from "../AutoComplete/AutoCmpltInitiateBy";
import AutoComplete3 from "../AutoComplete/ActionByAutocmplt";
import ImageIcon from '@mui/icons-material/Image';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import exportToExcel from './ExportTOexcel'

import TablePagination from '@mui/material/TablePagination';

import {
  Autocomplete,
} from "@mui/material";


import {
  MDBInput,
  MDBCol,
  MDBRow,
  MDBCard,
  MDBCardBody,

} from "mdb-react-ui-kit";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Grid';
import SearchIcon from '@mui/icons-material/Search';
import { CrystalPrint, GetAllEmployee, GetEmployee, GetProject, GetUser, GetcloseStatus, HSEReport } from '../../api/api';
import ImageModal from './ImgViewModals';
import Loader from '../../components/Loader/Loader';
import { useLocation, useNavigate } from 'react-router-dom';
import IncidentReport from './IncidentReport';
import StopCardReport from './StopCardReport';



function HSEreport({ data, name }) {
  console.log(name, "name");
  const [ProjectsList, setProjectLists] = useState([])
  const [FromDate, setFromDate] = useState("")
  const [TODate, setTodate] = useState('')
  const [Project, setProject] = useState(0)
  const [Employee, setEmployee] = useState('')
  const [Supervisor, setSupervisor] = useState('')
  const [riskLevel, setRiskLevel] = useState(0);
  const [closeStatus, setCloseStatus] = useState([])
  const [images, setImages] = useState([])
  const [openModal, setOpenModal] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [iProjects, setIproject] = useState(0)
  const [intiate, setinitiate] = useState(0)
  const [Action, setAction] = useState(0)
  const [visibleData, setVisibleData] = useState([]);
  const [visibleHeaders, setVisibleHeaders] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [PageName, setPageName] = React.useState(name);
  const [filteredRows, setFilteredRows] = React.useState([]);

  const location = useLocation();
  const details = location.state;




  const navigates = useNavigate()
  useEffect(() => {
    if (ProjectsList && ProjectsList.length > 0) {
      // Filter out unnecessary keys and set visible data and headers
      const filteredData = ProjectsList.map(row =>
        Object.fromEntries(
          Object.entries(row).filter(([key]) =>
            !["totalRows", "sPath", "iTransId", "iTransDtId"].includes(key)
          )
        )
      );
      setVisibleData(filteredData);
      // Set visible headers
      setVisibleHeaders(
        Object.keys(ProjectsList[0])
          .filter(key => !["totalRows", "sPath", "iTransId", "iTransDtId"].includes(key))
      );
    }
  }, [ProjectsList]);
  const handleExportToExcel = () => {
    if (visibleData.length>0) {
      exportToExcel(visibleData, visibleHeaders, PageName); // Pass your filtered/visibleRows data here
    }
  };




  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const handleOpenImages = (images) => {

    if (images && images.sImages && images.sPath) {
      const Image = images.sImages;
      const Path = images.sPath;
      const imageArray = images.sImages.split(";");

      const imageUrlArray = imageArray.map(image => Path + image);
      setImages(imageUrlArray);

      setOpenModal(true);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${secondaryColorTheme}`, // Set text color
    backgroundColor: `${buttonColors}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  const suggestionRistLevel = [
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
  ];

  const handleSave = async (e) => {
    e.preventDefault();
    handleOpen()
    try {
      const res = await HSEReport({
        DisplayLength: 0,
        DisplayStart: 0,
        FromDate: FromDate,
        ToDate: TODate,
        iProject: iProjects,
        initiatedBy: intiate,
        iActionBy: Action,
        iRisklevel: riskLevel,
        istatus: 0,
        Search: ""
      });
      const res1 = await Promise.all(res.map(async (item) => {
        let fileUrl;
        let fileUrl1
        if (item?.iTransId) {
          const crystalRes = await CrystalPrint({
            iTransId: item.iTransId,
            iFormtype: 1,
          });
          fileUrl = crystalRes?.ResultData;
        }

        if (item?.iTransDtId) {
          const crystalRes = await CrystalPrint({
            iTransId: item.iTransDtId,
            iFormtype: 3,
          });
          fileUrl1 = crystalRes?.ResultData;
        }

        return {
          ...item,
          fileUrl,
          fileUrl1
        };
      }));
      setProjectLists(res1);
      handleClose()
    } catch (error) {
      console.log(error);
      handleClose()
    }
  };


  useEffect(() => {
    const getProjects = async () => {
      try {
        const res = await GetProject({
          iStatus: 1,
          sSearch: ""
        })

        const data = JSON.parse(res?.ResultData)
        setProject(data.sName)

      } catch (error) {
        console.log(error);
      }
    }
    getProjects()

    const GetUsers = async () => {
      try {
        const res = await GetUser({
          sSearch: ""
        })
        const data = JSON.parse(res?.ResultData)
        setEmployee(data.sName)
      } catch (error) {
        console.log(error);
      }
    }
    GetUsers()

    const GetAllEmployees = async () => {
      try {
        const res = await GetAllEmployee({
          sSearch: ""
        })
        const data = JSON.parse(res?.ResultData)
        setSupervisor(data.sName)
      } catch (error) {
        console.log(error);
      }
    }
    GetAllEmployees()

    const GetcloseStatuss = async () => {
      try {
        const res = await GetcloseStatus()
        const data = JSON.parse(res?.ResultData)
        setCloseStatus(data)
      } catch (error) {
        console.log(error);
      }
    }
    GetcloseStatuss()

    if (data && Object.keys(data).length > 0) {
      const result = suggestionRistLevel.find(
        (item) => item.iId === data?.iRiskLevel
      );
      setRiskLevel(result)
    }

    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setFromDate(formattedDate);
    setTodate(formattedDate);




  }, [])

  const hndlPrjctChange = async (obj) => {
    setIproject(obj.iId)
  }
  const handleInitiate = async (obj) => {
    setinitiate(obj.iId)
  }
  const hndleAction = async (obj) => {
    setAction(obj.iId)
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  }; 
  console.log(searchQuery,"search");
  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  function descendingComparator(a, b, orderBy) {
    if (b[orderBy] < a[orderBy]) {
      return -1;
    }
    if (b[orderBy] > a[orderBy]) {
      return 1;
    }
    return 0;
  }


  const transformData = (rows) => {
    return rows.map((row) => {
      const transformedRow = { ...row };
      Object.keys(row).forEach((key) => {
        if (!isNaN(row[key]) && key !== "id") {
          // assuming 'id' should not be converted
          transformedRow[key] = Number(row[key]);
        }
      });
      return transformedRow;
    });
  };
  // Avoid a layout jump when reaching the last page with empty rows.

  useEffect(() => {
    if (searchQuery) {
      const filteredRows = visibleData.filter((row) =>
        Object.values(row).some((value) => {
          if (typeof value === "string") {
            return value.toLowerCase().includes(searchQuery.toLowerCase());
          }
          if (typeof value === "number") {
            return value.toString().includes(searchQuery.toLowerCase());
          }
          return false; // Ignore other types
        })
      );
      setFilteredRows(filteredRows);
    } else {
      setFilteredRows(visibleData);
    }
  }, [searchQuery, visibleData]);

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const clickClose = () => {
    navigates("/home");
  }
  return (
    <div>
      <>
        <Header />
        <Box
          sx={{
            margin: 0,
            background: `${secondaryColorTheme}`,
            height: "200px",
            boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.5)",
            marginBottom: "100px"
          }}
        >
          <Box
            sx={{
              width: "auto",
              paddingLeft: 2,
              paddingRight: 2,
              zIndex: 1,
            }}
          >

            <Box>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                padding={1}
                justifyContent="flex-end"
              >
                <Box>
                  <Typography
                    style={{
                      color: `${buttonColors}`,
                      margin: 3,
                      marginRight: 800
                    }}
                    sx={{
                      fontSize: {
                        xs: "0.875rem", // smaller font size on extra-small devices
                        sm: "1.25rem", // default h6 font size on small devices and above
                      },
                    }}
                    variant="h6"
                    component="h2"
                  >
                    {details.sScreen}
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<PrintIcon />}
                  style={buttonStyle}
                  onClick={handleExportToExcel}
                  sx={{
                    ...buttonStyle,
                    fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                    padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                  }}
                >
                  Excel
                </Button>
                <Button
                  variant="contained"
                  startIcon={<CloseIcon />}
                  style={buttonStyle}
                  onClick={clickClose}
                  sx={{
                    ...buttonStyle,
                    fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                    padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                  }}
                >
                  Close
                </Button>
              </Stack>
            </Box>




            <form onSubmit={handleSave}>
              <MDBCard
                className="text-center "
                style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
              >
                <MDBCardBody>
                  <MDBRow>
                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        <MDBInput
                          required
                          id={`form3Example`}
                          type="date"
                          size="small"
                          label="From Date"
                          value={FromDate}
                          onChange={(e) => setFromDate(e.target.value)}
                          labelStyle={{
                            fontSize: '15px',
                          }}
                        />
                      </div>
                    </MDBCol>
                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        <MDBInput
                          required
                          // id={form3Example}
                          type="date"
                          size="small"
                          label=" To Date"
                          value={TODate}
                          onChange={(e) => setTodate(e.target.value)}
                          labelStyle={{
                            fontSize: '15px',
                          }}
                        />
                      </div>
                    </MDBCol>

                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        <div className="mb-3">
                          <AutoComplete
                            apiName={GetProject}
                            value={Project}
                            onChangeName={hndlPrjctChange}
                          />
                        </div>
                      </div>
                    </MDBCol>
                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        <div className="mb-3">
                          <AutoComplete2
                            apiName={GetUser}
                            value={Employee}
                            onChangeName={handleInitiate}
                          />
                        </div>
                      </div>
                    </MDBCol>
                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        <div className="mb-3">
                          <AutoComplete3
                            apiName={GetAllEmployee}
                            value={Supervisor}
                            onChangeName={hndleAction}
                          />
                        </div>
                      </div>
                    </MDBCol>
                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <Autocomplete
                        id={`size-small-filled-assetType`}
                        size="small"
                        value={riskLevel || ""}
                        onChange={(event, newValue) => {
                          setRiskLevel(newValue.iId);
                        }}
                        options={suggestionRistLevel.map((data) => ({
                          sName: data?.sName,
                          iId: data?.iId,
                        }))}
                        filterOptions={(options, { inputValue }) => {
                          return options.filter((option) =>
                            option.sName
                              .toLowerCase()
                              .includes(inputValue.toLowerCase())
                          );
                        }}
                        autoHighlight
                        getOptionLabel={(option) =>
                          option && option.sName ? option.sName : ""
                        }
                        renderOption={(props, option) => (
                          <li {...props}>
                            <div
                              className=""
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                              }}
                            >
                              <Typography
                                style={{
                                  marginRight: "auto",
                                  fontSize: "12px",
                                  fontWeight: "normal",
                                }}
                              >
                                {option.sName}
                              </Typography>
                            </div>
                          </li>
                        )}
                        renderInput={(params) => (
                          <TextField
                            label="Risk Level"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: "new-password",
                              style: {
                                borderWidth: "1px",
                                borderColor: "#ddd",
                                borderRadius: "10px",
                                fontSize: "15px",
                                height: "20px",
                                paddingLeft: "6px",
                              },
                            }}
                          />
                        )}
                        style={{ width: `auto` }}
                      />
                    </MDBCol>


                    <MDBCol lg="3" md="4" sm="6" xs="12">
                      <div className="mb-3">
                        {/* <label htmlFor="status" style={{ fontSize: '15px' }}>
                        Status
                      </label> */}
                        <select
                          id="status"
                          className="form-control"
                          required
                          style={{ fontSize: '15px' }}
                          onChange={(e) => setCloseStatus(e.target.value)} // If you want to update the state when an option is selected
                          value={closeStatus} // If you want to control the selected value
                        >
                          {Object.values(closeStatus).map((status, index) => (
                            <option key={index} value={status.iId}>
                              {status.sName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </MDBCol>
                    <MDBCol lg="12" md="12" sm="12" xs="12">
                      <div
                        className="mb-1"
                        style={{ display: "flex", justifyContent: "flex-end" }}
                      >
                        <Button type="submit"
                          className="btn btn-primary"
                          style={buttonStyle}
                          sx={{
                            ...buttonStyle,
                            fontSize: {
                              xs: "0.60rem",
                              sm: "0.75rem",
                              md: "0.875rem",
                            }, // Adjust font size based on screen size
                            padding: {
                              xs: "1px 2px",
                              sm: "3px 6px",
                              md: "6px 12px",
                            }, // Adjust padding based on screen size
                          }}
                        >Submit</Button>
                      </div>
                    </MDBCol>

                  </MDBRow>

                </MDBCardBody>
              </MDBCard>

              <Loader open={open} handleClose={handleClose} />

            </form>



          </Box>

          <Box>
            <MDBCard
              style={{
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
                zIndex: 1,
                marginTop: 20,
              }}
            >
              {visibleData.length > 0 && (
                <Box sx={{ width: "95%", margin: "auto", marginTop: "30px" }}>

                  <Paper sx={{ width: "100%", mb: 2 }}>

                    <TableContainer sx={{ maxHeight: "40vh", overflow: "scroll" }}>
                      <Grid container alignItems="center" justifyContent="flex-start" sx={{ px: 2 }}>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            width: "100%",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Grid item sx={{ marginTop: '10px', marginBottom: '10px' }}>
                            <TextField
                              label="Search"
                              variant="outlined"
                              size="small"
                              value={searchQuery}
                              onChange={handleSearch}
                              sx={{
                                '& input': {
                                  padding: '3px 4px', // Adjust padding for input text
                                },
                              }}
                              InputProps={{
                                startAdornment: (
                                  <SearchIcon sx={{ marginRight: '8px', color: 'grey' }} />
                                ),
                              }}
                            />
                          </Grid>

                        </div>
                      </Grid>
                      <Table
                        stickyHeader
                        sx={{ minWidth: 750 }}
                        aria-labelledby="tableTitle"
                      // size={dense ? "small" : "medium"}
                      >
                        <TableHead>
                          {ProjectsList && ProjectsList.length > 0 && (
                            <TableRow>
                              {Object.keys(ProjectsList[0])
                                .filter((key) => key !== "totalRows" && key !== "sPath" && key !== "iTransId" && key !== "iTransDtId" && key !== "Observation" && key !== "ActionReq" && key !== "ProjectDes") // Exclude sPath from the keys
                                .map((key) => (
                                  <TableCell
                                    key={key}
                                    align={"left"}
                                    //sortDirection={orderBy === headCell.id ? order : false}
                                    sx={{
                                      padding: "4px",
                                      border: " 1px solid #ddd",
                                      fontWeight: "600",
                                      font: "14px",
                                      backgroundColor: secondaryColorTheme,
                                      color: "white",
                                    }}
                                    
                                  >
                                    {key === "sImages" ? "Images" :
                                      key === "fileUrl" ? "OpenPdf" :
                                        key === "fileUrl1" ? "Closed Pdf" :
                                          key === "RaisedBy" ? "InitiatedBy" :
                                            key}
                                  </TableCell>
                                ))}
                            </TableRow>

                          )}
                        </TableHead>

                        <TableBody>
                          {filteredRows && filteredRows.length > 0 && filteredRows
                            .map((row, index) => {
                              return (
                                <TableRow
                                  hover
                                  // className={`table-row `}
                                  role="checkbox"
                                  tabIndex={-1}
                                  sx={{ cursor: "pointer" }}
                                  key={row.iId} // Fix: Use row.id instead of row.iId
                                >

                                  {Object.keys(row)
                                    .filter((key) => key !== "totalRows" && key !== "sPath" && key !== "iTransId" && key !== "iTransDtId" && key !== "Observation" && key !== "ActionReq" && key !== "ProjectDes") // Exclude sPath from the keys
                                    .map((key, idx) => (
                                      <TableCell
                                        sx={{
                                          padding: "4px",
                                          border: " 1px solid #ddd",
                                          minWidth: "100px",
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                        }}
                                        style={{
                                          // width: ${columnWidths[columnKey]}px,
                                          maxWidth: "300px",
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                          borderBottom: "1px solid #ddd",
                                          borderLeft: "1px solid #ddd",
                                          borderRight: "1px solid #ddd",
                                          fontSize: "12px",
                                          // textAlign: shouldAlignRight ? "right" : "left",
                                        }}
                                        key={idx}
                                      >
                                        {key === "sImages" ? (
                                          <Button onClick={() => handleOpenImages(row)}>
                                            <ImageIcon />
                                          </Button>
                                        ) : key === "fileUrl" ? (
                                          <Button onClick={() => window.open(row[key], "_blank")}>
                                            <PictureAsPdfIcon />
                                          </Button>
                                        ) : key === "fileUrl1" ? (
                                          <Button onClick={() => window.open(row[key], "_blank")}>
                                            <PictureAsPdfIcon />
                                          </Button>
                                        ) : (
                                          row[key]
                                        )}
                                      </TableCell>
                                    ))}
                                </TableRow>
                              );
                            })}
                        </TableBody>


                      </Table>

                    </TableContainer>
                    <TablePagination
                      rowsPerPageOptions={[5, 10, 25]}
                      component="div"
                      count={visibleData.length}
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                  </Paper>
                </Box>

              )}


              <ImageModal open={openModal} handleClose={handleCloseModal} images={images} />
            </MDBCard>
          </Box>

        </Box>


      </>
    </div >
  )
}


export default HSEreport
