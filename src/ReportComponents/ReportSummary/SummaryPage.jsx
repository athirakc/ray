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
import AutoComplete3 from "../../ReportComponents/AutoComplete/ActionByAutocmplt";
import {
  Autocomplete,
  IconButton,
  Tooltip,
  Zoom,
  tooltipClasses,
  withStyles,
} from "@mui/material";


import {
  MDBInput,
  MDBCol,
  MDBRow,
  MDBCard,
  MDBCardBody,
  MDBCardHeader,
  MDBTabs,
  MDBTabsItem,
  MDBTabsLink,
  MDBCheckbox,
} from "mdb-react-ui-kit";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Grid from '@mui/material/Grid';
import SearchIcon from '@mui/icons-material/Search';
import Checkbox from '@mui/material/Checkbox';

import { CrystalPrint, GetEmployee, GetProject, GetSupervisor, GetcloseStatus, HSEReport } from '../../api/api';
import { json } from 'react-router-dom';
function SummaryPage({ data }) {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(12);

  const [ProjectsList, setProjectLists] = useState([])
  const [FromDate, setFromDate] = useState("")
  const [TODate, setTodate] = useState('')
  const [Project, setProject] = useState('')
  const [Employee, setEmployee] = useState('')
  const [Supervisor, setSupervisor] = useState('')
  const [riskLevel, setRiskLevel] = useState();
  const [closeStatus, setCloseStatus] = useState([])
  const [images, setImages] = useState()

  const [print, setPrint] = useState()

console.log(ProjectsList,"ProjectsList------------------------66");
const Image = ProjectsList.sImages;
const Path = ProjectsList;

// Split the sImages string by comma (assuming each image is separated by a comma)
const imageArray = sImages.split(",");

// Add the sPath to each image in the array
const imageUrlArray = imageArray.map(image => sPath + image);

console.log(imageUrlArray);


const handleOpenImages = (images) => {
  setImages(images);
  // You can implement the logic to open a modal or another component to display the images here
  // Example: setOpenImagesModal(true);
};
  const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${secondaryColorTheme}`, // Set text color
    backgroundColor: `${buttonColors}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };


//   const formatDate = (inputDate) => {
//     if (!inputDate) return ""; // handle empty date
// console.log(inputDate,"inputDate");
//     const parts = inputDate.split("-");
//     if (parts.length === 3) {
//       const [day, month, year] = parts;
//       return `${year}-${month}-${day}`;
//     } else {
//       // handle invalid date format
//       console.error(`Invalid date format: ${inputDate}`);
//       return "";
//     }
//   };

  const suggestionRistLevel = [
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HSEReport({
          DisplayLength: 0,
          DisplayStart: 0,
          FromDate: FromDate,
          ToDate: TODate,
          iProject: 0,
          initiatedBy: 0,
          iActionBy: 0,
          iRisklevel: 0,
          istatus: 0,
          Search: ""
        });
    console.log(res,"hse report table---------------------------------------------");
        const res1 = await Promise.all(
          res.map(async (item) => {
            let fileUrl;
    
            if (item.iTransId) {
              const crystalRes = await CrystalPrint({
                iTransId: item.iTransId,
                iFormtype: 1,
              });
              // console.log(crystalRes, "CrystalPrints------------");
    
              fileUrl = crystalRes.ResultData;
            }
    
            return {
              ...item,
              fileUrl,
            };
          })
        );
    
        console.log(res1, "hes,,,,,,,,,,,,,,,,,,,,----------------------");
        setProjectLists(res1);

      } catch (error) {
        console.log(error);
      }
    };
    
    fetchData();
    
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

    const getEmployees = async () => {
      try {
        const res = await GetEmployee({
          sSearch: ""
        })
        const data = JSON.parse(res?.ResultData)
        setEmployee(data.sName)
      } catch (error) {
        console.log(error);
      }
    }
    getEmployees()

    const GetSupervisors = async () => {
      try {
        const res = await GetSupervisor({
          sSearch: ""
        })
        const data = JSON.parse(res?.ResultData)
        setSupervisor(data.sName)
      } catch (error) {
        console.log(error);
      }
    }
    GetSupervisors()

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

    // const CrystalPrints = async () => {
    //   try {
    //     const res = await CrystalPrint({
    //       iTransId: 0,
    //       iFormtype: 1,
    //     })
    //     console.log(res.ResultData, "CrystalPrints------------");

    //   } catch (error) {
    //     console.log("CrystalPrint", error);
    //   }
    // }
    // CrystalPrints()
  }, [0])


  const handleSave = async (e) => {
    e.preventDefault();
//     const FromDate1 = formatDate(FromDate)
//     const TODate1 = formatDate(TODate)
// console.log(FromDate1,TODate1,"date------------------------------------231");
    try {
      const res = await HSEReport({
        DisplayLength: 0,
        DisplayStart: 0,
        FromDate:FromDate,
        ToDate:TODate,
        iProject: 0,
        initiatedBy: 0,
        iActionBy: 0,
        iRisklevel: 0,
        istatus: 0,
        Search: ""

      })
      setProjectLists(res)
      console.log(res, "response");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <Header />
      <Box
        sx={{
          margin: 0,
          background: `${secondaryColorTheme}`,
          height: "200px",
          boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.5)",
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
          <Stack
            direction="row"
            spacing={1}
            padding={1}
            justifyContent="flex-end"
          >



            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              style={buttonStyle}
            >
              Print
            </Button>
            <Button
              variant="contained"
              startIcon={<CloseIcon />}
              style={buttonStyle}
            >
              Close
            </Button>
          </Stack>



          <form onSubmit={handleSave}>
            <Stack
              direction="row"
              spacing={1}
              padding={1}
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  style={{
                    // color: ${buttonColors},
                    margin: 3,
                  }}
                  variant="h6"
                  component="h2"
                >
                </Typography>
              </Box>
              <Box>




              </Box>
            </Stack>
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
                          onChangeName={setProject}
                        />
                      </div>
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <div className="mb-3">
                        <AutoComplete2
                          apiName={GetEmployee}
                          value={Employee}
                          onChangeName={setEmployee}
                        />
                      </div>
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <div className="mb-3">
                        <AutoComplete3
                          apiName={GetSupervisor}
                          value={Supervisor}
                          onChangeName={setSupervisor}
                        />
                      </div>
                    </div>
                  </MDBCol>
                  <MDBCol>
                    <Autocomplete
                      id={`size-small-filled-assetType`}
                      size="small"
                      value={riskLevel || ""}
                      onChange={(event, newValue) => {
                        setRiskLevel(newValue);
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
                      <label htmlFor="status" style={{ fontSize: '15px' }}>
                        Status
                      </label>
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




                </MDBRow>
                <button type="submit" className="btn btn-primary">Submit</button>

              </MDBCardBody>
            </MDBCard>

            {/* <Loader open={open} handleClose={handleClose} />*/}

          </form>



        </Box>
      </Box>
      <Box>
        <Box>
          <Typography
            style={{
              marginRight: "auto",
              fontSize: "120px",
              fontWeight: "normal",
            }}
          >
            helooooooo
          </Typography>
        </Box>


        <TableContainer>
          <Grid container alignItems="center" justifyContent="flex-start" sx={{ px: 2 }}>
            <Grid item sx={{ marginTop: '5px' }}>
              <TextField
                label="Search"
                variant="outlined"
                size="small"
                // value={searchTerm}
                // onChange={handleSearch}
                sx={{
                  height: '1px', // Adjust the height as needed
                  '& input': {
                    padding: '3px 4px', // Adjust padding for input text
                  },
                }} InputProps={{
                  startAdornment: (
                    <SearchIcon sx={{ marginRight: '8px', color: 'grey' }} />
                  ),
                }}
              />
            </Grid>

          </Grid>


          <Table
            sx={{ minWidth: 550 }}
          >
            <TableHead>
              {ProjectsList && ProjectsList.length > 0 && (
                <TableRow>
                  <TableCell padding='checkbox'>

                  </TableCell>
                  {Object.keys(ProjectsList[0])
                    .filter((key) => key !== "totalRows")
                    .map((key) => (
                      <TableCell
                        key={key}
                        align='left'
                        padding='normal'
                        id='tableHRtext'
                      >
                        {key === "DocNo"
                          ? "DocNo" :
                          key === "Date" ? "Date" :
                            key === "Project" ? "Project" :
                              key === "ProjectDes" ? "ProjectDes" :
                                key === "Location" ? "Location" :
                                  key === "Observation" ? "Observation" :
                                    key === "RiskLevel" ? "RiskLevel" :
                                      key === "ActionReq" ? "ActionReq" :
                                        key === "ActionBy" ? "ActionBy" :
                                          key === "TargetDate" ? "TargetDate" :
                                            key === "RaisedBy" ? "RaisedBy" :
                                              key === "Status" ? "Status" :
                                              // key === "iTransId" ? "pdf" :
                                              // key === "iTransId" ? "Status" :
                                                key}
                      </TableCell>
                    ))}
                </TableRow>
              )}
            </TableHead>

            <TableBody>
              {ProjectsList && ProjectsList.length > 0 && ProjectsList
                .map((row, index) => {

                  const isAlternateRow = index % 2 === 1;

                  return (
                    <TableRow

                      key={row.iId} // Fix: Use row.id instead of row.iId
                      sx={{
                        cursor: 'pointer',
                        backgroundColor: isAlternateRow
                          ? "#E6E8F3"
                          : "inherit",
                        padding: "0",
                      }}
                    >

                      {Object.keys(row)
                        .filter((key) => key !== "totalRows") // Exclude specific keys
                        .map((key, idx) => (
                          <TableCell
                            sx={{ padding: "0" }}
                            key={idx}
                            align="left"
                          >
                            {key === "sImages" ? (
                          <Button onClick={() => handleOpenImages(row[key])}>
                            View Images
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

      </Box>
    </div >
  )
}


export default SummaryPage
