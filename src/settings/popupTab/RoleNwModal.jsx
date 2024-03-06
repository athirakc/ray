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

import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
// import { FormGroup, FormControlLabel, Checkbox } from '@material-ui/core';
import { styled } from '@mui/system';
// import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import BasicDateTimePicker from "../DateAndTime";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import AutoComplete2 from "../../Attendance/components/AutoComplete/AutoComplete2";
import { buttonColors, secondaryColorTheme } from "../../config";
import { GetCompany, GetScreens, PostUsers } from "../../api/settingsApi";
import GetRoleAutocomplete from "../autoComplete/GetRoleAutocomplete";




export default function RoleNwModal({
  isOpen,
  handleNewClose,
  formDataEdit,
  mode,
}) {
  console.log("helooo rolee");

  const customFormGroupStyle = {
    border: '1px solid #ccc',
    borderRadius: '10px',
    maxHeight: '150px', // Adjust as needed
    overflowY: 'auto', // Hide vertical overflow
    overflowX: 'auto', // Allow horizontal scrolling
    padding: '10px',
  };

  const customFormControlLabelStyle = {
    '& .MuiCheckbox-root': {
      color: '#3f51b5', // Change checkbox color as needed
    },
    '& .MuiTypography-root': {
      marginLeft: '5px', // Adjust label spacing
    },
  };
  const iUser = Number(localStorage.getItem("userId"));

  const getInitialFormData = () => {


    return {
      sRoleName: "",
      iRoleId: 0,
      iUser: iUser,
      RoleDetails: [
        {
          iScreenId:0
        }
      ],
    }
  };



  const [isOnline, setIsOnline] = useState(window.navigator.onLine);
  const [formData, setFormData] = useState([]);
  const [open, setOpen] = React.useState(false); //loader
  const [mode1, setMode1] = useState("");
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");

  const [company, setCompany] = useState([])
  const [selectedCompanies, setSelectedCompanies] = useState([]); // State to hold selected companies

  const modalStyle = {
    display: isOpen ? "block" : "none",
    position: "absolute"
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

    console.log(name, value, "name ,value-------------------------");

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

    if (e.target.checked) {
      // If checkbox is checked, add the company to selectedCompanies state
      setSelectedCompanies([...selectedCompanies, name]);
    } else {
      // If checkbox is unchecked, remove the company from selectedCompanies state
      setSelectedCompanies(selectedCompanies.filter(company => company !== name));
    }
  };


  const handleSaveAccount = async () => {
    console.log("helloo save");
    if (!isOnline) {
      Swal.fire({
        title: "Error!",
        text: "No Internet Connection",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      setMessage(
        `No Internet Connection`
      );
      return; // Return early if offline
    }
    if (!formData.UserName) {
      Swal.fire({
        title: "Error!",
        text: "UserName is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      setMessage(
        `UserName is required`
      );
      return;
    }
    if (!formData.LoginName) {
      Swal.fire({
        title: "Error!",
        text: "LoginName is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      setMessage(
        `LoginName is required`
      );
      return;
    }
    if (!formData.Password) {
      Swal.fire({
        title: "Error!",
        text: "Password is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      setMessage(
        `Password is required`
      );
      return;
    }
    // if (!formData.Phone) {
    //   Swal.fire({
    //     title: "Error!",
    //     text: "Mobile is required",
    //     icon: "error",
    //     confirmButtonText: "Ok",
    //     confirmButtonColor: secondaryColorTheme,
    //   });
    //   handleOpenAlert();
    //   setMessage(
    //     `Mobile is required`
    //   );
    //   return;
    // }
    // if (!formData.Email) {
    //   Swal.fire({
    //     title: "Error!",
    //     text: "Email is required",
    //     icon: "error",
    //     confirmButtonText: "Ok",
    //     confirmButtonColor: secondaryColorTheme,
    //   });
    //   handleOpenAlert();
    //   setMessage(
    //     `Email is required`
    //   );
    //   return;
    // }

    console.log(formData, "form datasssssssssssssssssssssss");



    try {
      const res = await PostUsers({
        sRoleName: "mmmm",
        iRoleId: 0,
        iUser: iUser,
        RoleDetails: [
          {
            iScreenId:0
          }
        ],
      })
      console.log(res, "resopnse ");
    } catch (error) {
      console.log("handleSave Post Error", error);
    }


  }
  // GET COMPANY API CALLLL-----------------------------------------------------
  useEffect(() => {
    const GetScreen = async () => {
      try {
        const res = await GetScreens()
        const data = JSON.parse(res.ResultData)
        console.log(data, "role response");

        setCompany(data)
      } catch (error) {
        console.log(error);
      }
    }
    GetScreen()
  }, [])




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
          <div style={{ marginTop: "10%" }} className="modal-dialog  modal-md">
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
                        label="Name"
                        name="sRoleName"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>




                    <div>
                      <Typography>
                        Screens
                      </Typography>
                      <FormGroup style={customFormGroupStyle}>
                        {company && company.length > 0 && company.map((companyItem) => (
                          <FormControlLabel
                            key={companyItem.iId} // Use a unique key for each checkbox
                            control={<Checkbox
                              checked={selectedCompanies.includes(companyItem.sName)} // Check if company is selected
                              onChange={handleInputChange}
                              name={companyItem.iId} // Set the name attribute as the company name
                              value={companyItem.iId} // Set the value attribute as the company iId

                            />}
                            label={companyItem.sName} // Display company name as label
                          />
                        ))}
                      </FormGroup>
                    </div>





                  </div>
                )}
                {mode1 === "editProject" && (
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

                    <div>
                      <Typography>
                        Screens
                      </Typography>
                      <FormGroup style={customFormGroupStyle}>
                        {company && company.length > 0 && company.map((companyItem) => (
                          <FormControlLabel
                            key={companyItem.iId} // Use a unique key for each checkbox
                            control={<Checkbox
                              checked={selectedCompanies.includes(companyItem.sName)} // Check if company is selected
                              onChange={handleInputChange}
                              name={companyItem.iId} // Set the name attribute as the company name
                            />}
                            label={companyItem.sName} // Display company name as label
                          />
                        ))}
                      </FormGroup>
                    </div>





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

