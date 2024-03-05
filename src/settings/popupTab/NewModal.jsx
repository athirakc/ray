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
import { GetCompany, PostUsers } from "../../api/settingsApi";
import GetRoleAutocomplete from "../autoComplete/GetRoleAutocomplete";




export default function NewModal({
  isOpen,
  handleNewClose,
  formDataEdit,
  mode,
}) {
  const customFormGroupStyle = {
    border: '1px solid #ccc',
    borderRadius: '10px',
    maxHeight: '150px', // Adjust as needed
    overflowY: 'auto', // Hide vertical overflow
    // overflowX: 'hidden', // Allow horizontal scrolling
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

  const [company, setCompany] = useState([])
  const [selectedCompanies, setSelectedCompanies] = useState([]); // State to hold selected companies
  console.log(company, "companmyyyyyyyyyyyyyyyyyyy")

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

    console.log(name, value, "name ,value");

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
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
        iId: 0,
        UserName: "eeeeeee",
        LoginName: "eeeeeeeeeefffffffffff",
        Password: "ffffffff",
        Email: "dddddddd",
        Phone: "wwwwq",
        Web: 0,
        Mob: 0,
        iUser: 0,
        iRole: 0,
        iEmployee: 0,
        Company: "qqqqq"
      })
      console.log(res, "resopnse ");
    } catch (error) {
      console.log("handleSave Post Error", error);
    }


  }
  // GET COMPANY API CALLLL-----------------------------------------------------
  useEffect(() => {
    const GetCompanys = async () => {
      try {
        const res = await GetCompany()
        const data=JSON.parse(res.ResultData)
        console.log(data, "company .................");

        setCompany(data)
      } catch (error) {
        console.log(error);
      }
    }
    GetCompanys()
  }, [])

  const handlecheckChange = (event) => {
    const companyName = event.target.name;
    if (event.target.checked) {
      // If checkbox is checked, add the company to selectedCompanies state
      setSelectedCompanies([...selectedCompanies, companyName]);
    } else {
      // If checkbox is unchecked, remove the company from selectedCompanies state
      setSelectedCompanies(selectedCompanies.filter(company => company !== companyName));
    }
  };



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
                        name="Phone"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        // value={formData.sSite}
                        id="form6Example3"
                        label="Email"
                        name="Email"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>



                    <MDBCol>
                      <GetRoleAutocomplete
                        formData={formData}
                        setFormData={setFormData}
                        autoId={`Role`}
                        label={"Role"}
                        apiKey={"GetRoles"}
                        formDataName={"sRole"}
                        formDataiId={"iRole"}
                      />
                    </MDBCol>

                    <div>
                      <Typography>
                        User Type
                      </Typography>
                      <FormGroup style={customFormGroupStyle} label="FormGroup Labe0000000000000l">
                        <FormControlLabel
                          style={customFormControlLabelStyle}
                          control={<Checkbox />}
                          label="Web User"
                          name="Web" // Set the name attribute
                          onChange={handleInputChange}
                        />
                        <FormControlLabel
                          style={customFormControlLabelStyle}
                          control={<Checkbox />}
                          label="Mobile User"
                          name="Mob"
                          onChange={handleInputChange}

                        />
                        {/* Add more checkboxes as needed */}
                      </FormGroup>
                      <MDBCol sx={{ marginTop: "10px" }}>
                        <GetRoleAutocomplete
                          formData={formData}
                          setFormData={setFormData}
                          autoId={`Supervisor/Employee`}
                          label={"Supervisor/Employee"}
                          apiKey={"GetAllEmployee"}
                          formDataName={"sEmployee"}
                          formDataiId={"iEmployee"}
                        />
                      </MDBCol>
                    </div>
                    <div>
                      <Typography>
                        Company
                      </Typography>
                      <FormGroup>
                        {company && company.length > 0 && company.map((companyItem) => (
                          <FormControlLabel
                            key={companyItem.iId} // Use a unique key for each checkbox
                            control={<Checkbox
                              checked={selectedCompanies.includes(companyItem.sName)} // Check if company is selected
                              onChange={handlecheckChange}
                              name={companyItem.sName} // Set the name attribute as the company name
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

