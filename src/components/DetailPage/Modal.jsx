import React, { useState, useEffect, useRef } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { Box, Button, Stack, Zoom } from "@mui/material";
import { buttonColors, secondaryColorTheme } from "../../config";
import {
  MDBRow,
  MDBCol,
  MDBInput,
  MDBCheckbox,
  MDBBtn
} from 'mdb-react-ui-kit';
const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

export default function Modal({
  isOpen,
  handleCloseModal,
}) {
  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  const buttonStyle = {
    textTransform: "none",
    color: `${buttonColors}`,
    backgroundColor: `${secondaryColorTheme}`,
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  return (
    <div>
      {/* Backdrop */}
      <div
        className={`modal-backdrop fade ${isOpen ? "show" : ""}`}
        style={{
          display: isOpen ? "block" : "none",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      ></div>

      {/* Modal */}
      <Zoom in={isOpen}>
        <div className={`modal ${isOpen ? "modal-open" : ""}`} style={modalStyle}>
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
          >
            <div className="modal-content">
              <Stack direction="row" spacing={1} padding={2} justifyContent="flex-end">
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  style={buttonStyle}
                >
                  New
                </Button>
                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  style={buttonStyle}
                >
                  Save
                </Button>
                <Button
                  onClick={handleCloseModal}
                  variant="contained"
                  startIcon={<CloseIcon />}
                  style={buttonStyle}
                >
                  Close
                </Button>
              </Stack>
              <Box
                sx={{
                  width: "auto",
                  marginTop: 1,
                  padding: 3,
                  zIndex: 1,
                  backgroundColor: "#ffff",
                  borderRadius: 2,
                }}
              >
                 <form>
      <MDBRow className='mb-4'>
        <MDBCol>
          <MDBInput id='form6Example1' label='Observations / Findings' />
        </MDBCol>
        <MDBCol>
          <MDBInput id='form6Example2' label='Rist Level' />
        </MDBCol>
      </MDBRow>
      <MDBRow className='mb-4'>
        <MDBCol>
          <MDBInput id='form6Example3' label='Action Required' />
        </MDBCol>
        <MDBCol>
          <MDBInput id='form6Example4' label='Action By' />
        </MDBCol>
      </MDBRow>
      <MDBRow className='mb-4'>
        <MDBCol>
          <MDBInput id='form6Example5' label='Employee Code' />
        </MDBCol>
        <MDBCol>
          <MDBInput id='form6Example6' label='Target Date' />
        </MDBCol>
      </MDBRow>
      {/* <MDBInput wrapperClass='mb-4' id='form6Example3' label='Company name' />
      <MDBInput wrapperClass='mb-4' id='form6Example4' label='Address' />
      <MDBInput wrapperClass='mb-4' type='email' id='form6Example5' label='Email' />
      <MDBInput wrapperClass='mb-4' type='tel' id='form6Example6' label='Phone' /> */}

     


      {/* <MDBBtn className='mb-4' type='submit' block>
        Place order
      </MDBBtn> */}
    </form>
              </Box>
            </div>
          </div>
        </div>
      </Zoom>
    </div>
  );
}
