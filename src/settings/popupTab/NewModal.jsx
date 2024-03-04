import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import {
  Autocomplete,
  Box,
  Button,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
  Zoom,
  tooltipClasses,
  withStyles,
} from "@mui/material";

import {
  MDBRow,
  MDBCol,
  MDBInput,
  MDBBtn,
  MDBTextArea,
} from "mdb-react-ui-kit";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import BasicDateTimePicker from "../DateAndTime";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import AutoComplete2 from "../../Attendance/components/AutoComplete/AutoComplete2";
import { buttonColors, secondaryColorTheme } from "../../config";

export default function NewModal({
    isOpen,
    handleNewClose,
    formDataEdit,
    mode,
  }) {
console.log("hello yathussssssssssssss");
const iUser = Number(localStorage.getItem("userId"));

const getInitialFormData = () => {
    
    const today = dayjs().format("DD-MM-YYYY");

    // Current time in HH:mm:ss format
    const nowTime = dayjs().format("HH:mm:ss");

    return {
        iId: 0,
        UserName: "",
        LoginName: "",
        Password: "",
        Email: "",
        Phone: "",
        Web: 0,
        Mob: 0,
        iUser: iUser,
        iRole: 0,
        iEmployee: 0,
        Company: ""
      }
  };



    const [isOnline, setIsOnline] = useState(window.navigator.onLine);
    const [formData, setFormData] = useState([]);
    const [open, setOpen] = React.useState(false); //loader
    const [mode1, setMode1] = useState("");
    const [warning, setWarning] = useState(false);
    const [message, setMessage] = useState("");
    

    const modalStyle = {
        display: isOpen ? "block" : "none",
        position:"absolute"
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
      const newButtonClick = () => {
        setFormData({
          // Spread to fill in any missing fields with defaults
          ...getInitialFormData(),
        });
        setMode1("new");
      };
      const handleClose = () => {
        setOpen(false);
      };
      const handleOpen = () => {
        setOpen(true);
      };
      const buttonStyle = {
        textTransform: "none",
        color: `${buttonColors}`,
        backgroundColor: `${secondaryColorTheme}`,
        boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
      };
    
      const handleInputChange = (e) => {
        const { name, value } = e.target;
    
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
      };
    

      const handleSaveAccount = async () => {
        if (!isOnline) {
          // Swal.fire({
          //   title: "Error!",
          //   text: "No Internet Connection",
          //   icon: "error",
          //   confirmButtonText: "Ok",
          //   confirmButtonColor: secondaryColorTheme,
          // });
          handleOpenAlert();
          setMessage(
            `No Internet Connection`
          );
          return; // Return early if offline
        }
        if (!formData.iEmployee) {
          // Swal.fire({
          //   title: "Error!",
          //   text: "Employee is required",
          //   icon: "error",
          //   confirmButtonText: "Ok",
          //   confirmButtonColor: secondaryColorTheme,
          // });
          handleOpenAlert();
          setMessage(
            `Employee is required`
          );
          return;
        }
        if (!formData.iProject) {
          // Swal.fire({
          //   title: "Error!",
          //   text: "Project is required",
          //   icon: "error",
          //   confirmButtonText: "Ok",
          //   confirmButtonColor: secondaryColorTheme,
          // });
          handleOpenAlert();
          setMessage(
            `Project is required`
          );
          return;
        }
        const checkOutDate = dayjs(formData.sCheckOutDate, "DD-MM-YYYY");
      const todayDate = dayjs();


    }


    useEffect(() => {
        setMode1(mode);
      }, [mode]);
    
      //network errror
      useEffect(() => {
        const goOnline = () => {
          setIsOnline(true);
        };
    
        const goOffline = () => {
          setIsOnline(false);
        };
    
        window.addEventListener("online", goOnline);
        window.addEventListener("offline", goOffline);
    
        return () => {
          window.removeEventListener("online", goOnline);
          window.removeEventListener("offline", goOffline);
        };
      }, []);



  return (
    <div><div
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
          <div style={{marginTop:"20%"}} className="modal-dialog  modal-md">
            <div className="modal-content">
              <Stack
                direction="row"
                spacing={1}
                padding={1}
                justifyContent="flex-end"
              >
                {(mode1 === "new" || mode1 === "edit") && (
                  <>
                    <Button
                      onClick={newButtonClick}
                      variant="contained"
                      startIcon={<AddIcon />}
                      style={buttonStyle}
                    >
                      New
                    </Button>

                    <Button
                      // type="submit"
                      variant="contained"
                      startIcon={<SaveIcon />}
                      style={buttonStyle}
                      onClick={handleSaveAccount}
                    >
                      Save
                    </Button>
                  </>
                )}
                {mode1 === "editProject" && (
                  <Button
                    // type="submit"
                    variant="contained"
                    startIcon={<SaveIcon />}
                    style={buttonStyle}
                    // onClick={handleProjectUpdate}
                  >
                    Save
                  </Button>
                )}
                <Button
                  onClick={handleNewClose}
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
                {mode1 !== "editProject" && (
                  <div className="attendanceNewContainer">
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="UserName"
                        name="UserName"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="LoginName"
                        name="LoginName"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="Password"
                        name="Password"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="Mobile"
                        name="Mobile"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>

                    <MDBCol>
                      {mode1 !== "edit" && (
                        <AutoComplete2
                          formData={formData}
                          setFormData={setFormData}
                          autoId={`Email`}
                          label={"Email"}
                          // apiKey={"GetAllEmployee?"}
                          formDataName={"Email"}
                          formDataiId={"Email"}
                        />
                      )}
                      {mode1 === "edit" && (
                        <MDBInput
                          required
                          value={formData.sEmployee}
                          id="Email"
                          label="Email"
                          name="Email"
                          disabled
                          maxLength={100}
                        />
                      )}
                    </MDBCol>

                    <MDBCol>
                      <AutoComplete2
                        formData={formData}
                        setFormData={setFormData}
                        autoId={`Role`}
                        label={"Role"}
                        // apiKey={"GetProject?iStatus=1"}
                        formDataName={"Role"}
                        formDataiId={"Role"}
                      />
                    </MDBCol>

                    <MDBCol>
                      <AutoComplete2
                        formData={formData}
                        setFormData={setFormData}
                        autoId={`Supervisor`}
                        label={"Supervisor"}
                        apiKey={"GetSupervisor?"}
                        formDataName={"sSuperVisor"}
                        formDataiId={"iSupervisor"}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="Site"
                        name="sSite"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>

                    {/* <MDBCol>
                      <Box>
                        <BasicDateTimePicker
                          formData={formData}
                          setFormData={setFormData}
                          formDataName1={"sCheckInDate"}
                          formDataName2={"sCheckInTime"}
                          label={"Check IN"}
                        />
                      </Box>
                    </MDBCol>
                    <MDBCol>
                      <Box>
                        <BasicDateTimePicker
                          formData={formData}
                          setFormData={setFormData}
                          formDataName1={"sCheckOutDate"}
                          formDataName2={"sCheckOutTime"}
                          label={"Check OUT"}
                        />
                      </Box>
                    </MDBCol> */}

                    <MDBCol>
                      <MDBInput
                        required
                        id={`AttennceTotalHours`}
                        disabled
                        size="small"
                        label="No. of Hrs"
                        // value={
                        //   isNaN(parseFloat(formData.sHrs)) ? "" : formData.sHrs
                        // }
                        labelStyle={{
                          fontSize: "15px",
                        }}
                      />
                    </MDBCol>
                  </div>
                )}
                {mode1 === "editProject" && (
                  <div className="attendanceNewContainer">
                    <MDBCol>
                    <AutoComplete2
                       formData={formData}
                       setFormData={setFormData}
                       autoId={`projects`}
                       label={"Projects"}
                    //    apiKey={`GetProject_User?iUser=${iUser}`}
                       formDataName={"sProj"}
                       formDataiId={"iProject"}
                     />
                    </MDBCol>
                  </div>
                )}
              </Box>
            </div>
          </div>
        </div>
        
      </Zoom>
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
      
      </div>
  )
}

 