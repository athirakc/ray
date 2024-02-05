import React, { useEffect, useState } from 'react'
import Header from "../../components/Header/Header";
import { Box, Paper } from '@mui/material';
import { buttonColors, secondaryColorTheme } from "../../config";
import Stack from "@mui/material/Stack";
import { Button, ButtonGroup, TextField } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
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
import HSEreportTable from './HSEreportTable'
import { HSEReport } from '../../api/api';
function SummaryPage() {

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await HSEReport({
          DisplayLength: 0,
          DisplayStart: 0,
          FromDate: "2023-01-10",
          ToDate: "2023-12-30",
          iProject: 0,
          initiatedBy: 0,
          iActionBy: 0,
          iRisklevel: 0,
          istatus: 0,
          Search:""
  
        })
        console.log(res.data,"hseREPORT-------------40");
      } catch (error) {
        console.log(error);
      }
     
    }
    fetchData()
  })


  const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${secondaryColorTheme}`, // Set text color
    backgroundColor: `${buttonColors}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };
  const handleSave = async () => {
    // Your code goes here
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
                        // id={form3Example}
                        type="date"
                        size="small"
                        label="From Date"
                        // value={date}
                        onChange={(e) => setDate(e.target.value)}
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
                        // value={date}
                        onChange={(e) => setDate(e.target.value)}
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
                        type="text"
                        size="small"
                        label="Project"
                        // value={projectDes}
                        // onChange={(e) => setProjectDes(e.target.value)}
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
                        type="text"
                        size="small"
                        label="Initiated By"
                        // value={projectDes}
                        // onChange={(e) => setProjectDes(e.target.value)}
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
                        type="text"
                        size="small"
                        label="Action By"
                        // value={projectDes}
                        // onChange={(e) => setProjectDes(e.target.value)}
                        labelStyle={{
                          fontSize: '15px',
                        }}
                      />
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <label htmlFor="Risk level" style={{ fontSize: '15px' }}>
                        Action By
                      </label>
                      <select
                        id="actionBy"
                        className="form-control"
                        required
                        style={{ fontSize: '15px' }}
                      >
                        {/* Add your dropdown options here */}
                        <option value="option1">Option 1</option>
                        <option value="option2">Option 2</option>
                        {/* Add more options as needed */}
                      </select>
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <label htmlFor="Risk level" style={{ fontSize: '15px' }}>
                        status
                      </label>
                      <select
                        id="actionBy"
                        className="form-control"
                        required
                        style={{ fontSize: '15px' }}
                      >
                        {/* Add your dropdown options here */}
                        <option value="option1">Option 1</option>
                        <option value="option2">Option 2</option>
                        {/* Add more options as needed */}
                      </select>
                    </div>
                  </MDBCol>



                </MDBRow>

              </MDBCardBody>
            </MDBCard>

            {/* <Loader open={open} handleClose={handleClose} />*/}

          </form>



        </Box>
      </Box>
      <Box>
        <Typography
          style={{
            // color: ${buttonColors},
            margin: 20,
          }}
          variant="h6"
          component="h2"
        >
          helo
        </Typography>
        <HSEreportTable />

      </Box>
    </div >
  )
}

export default SummaryPage