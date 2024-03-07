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
import { GetCompany, GetUserDetail, PostUsers } from "../../api/settingsApi";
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
  console.log(formDataEdit, "formDataEdit-----------------------------------------------------------");
  const customFormControlLabelStyle = {
    '& .MuiCheckbox-root': {
      color: '#3f51b5', // Change checkbox color as needed
    },
    '& .MuiTypography-root': {
      marginLeft: '5px', // Adjust label spacing
    },
  };
  const iUser = localStorage.getItem("userId")? Number(localStorage.getItem("userId")) : ""
  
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
  const [formData, setFormData] = useState({
    Web: 0, // Initially set as 0
    Mob: 0, // Initially set as 0
    // Add more fields as needed
  });
  const [open, setOpen] = React.useState(false); //loader
  const [mode1, setMode1] = useState("");
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");

  const [company, setCompany] = useState([])
  const [selectedCompanies, setSelectedCompanies] = useState([]); // State to hold selected companies
  const [searchTerm, setSearchTerm] = useState('');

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
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));

  };




  const handleItemToggle = (iId) => {
    setSelectedCompanies((prevItems) => {
      if (prevItems.includes(iId)) {
        return prevItems.filter((id) => id !== iId); // Deselect if already selected
      } else {
        return [...prevItems, iId]; // Select if not selected
      }
    });
  };


  const handleUsertype = (e) => {
    const { name, checked } = e.target;
    const value = checked ? 1 : 0; // If checked, set value to 1, else set to 0
    setFormData((prevData) => ({
      ...prevData,
      [name]: value, // Update the value of the respective checkbox
    }));
  }

  const handleSelectAll = () => {
    if (selectedCompanies.length === company.length) {
      setSelectedCompanies([]);
    } else {
      const allCompanyIds = company.map((companyItem) => companyItem.iId.toString());
      setSelectedCompanies(allCompanyIds);
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };


  const handleSaveAccount = async () => {
    if (!isOnline) {
      Swal.fire({
        title: "Error!",
        text: "No Internet Connection",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(
      //   `No Internet Connection`
      // );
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
      // setMessage(
      //   `UserName is required`
      // );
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
      // setMessage(
      //   `LoginName is required`
      // );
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
      // setMessage(
      //   `Password is required`
      // );
      return;
    }
    if (!formData.Phone) {
      Swal.fire({
        title: "Error!",
        text: "Mobile is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(
      //   `Mobile is required`
      // );
      return;
    }
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.Email) {
      // If email is empty
      Swal.fire({
        title: "Error!",
        text: "Email is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(`Email is required`);
      return;
    } else if (!emailRegex.test(formData.Email)) {
      // If email is not in the correct format
      Swal.fire({
        title: "Error!",
        text: "Invalid email format",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(`Invalid email format`);
      return;
    }
    if (!formData.iRole) {
      Swal.fire({
        title: "Error!",
        text: "Role is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(
      //   `Password is required`
      // );
      return;
    }
    if (!formData.iEmployee) {
      Swal.fire({
        title: "Error!",
        text: "Supervisor/Employee is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      handleOpenAlert();
      // setMessage(
      //   `Password is required`
      // );
      return;
    }

    // Function to check if at least one checkbox is selected
    const isUserTypeSelected = () => {
      return Boolean(formData.Web) || Boolean(formData.Mob);
    };
    if (!isUserTypeSelected()) {
      // If neither Web User nor Mobile User checkbox is selected
      Swal.fire({
        title: "Error!",
        text: "Please select a user type (Web User or Mobile User)",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      return; // Prevent form submission
    }

    const companies = selectedCompanies.join()
    console.log(formData, companies, "form datasssssssssssssssssssssss");


    // Function to check if at least one checkbox is selected
    const isCompanySelected = () => {
      return companies
    };
    if (!isCompanySelected()) {
      // If neither Web User nor Mobile User checkbox is selected
      Swal.fire({
        title: "Error!",
        text: "Please select a companies",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      return; // Prevent form submission
    }

    try {
      const res = await PostUsers({
        iId: 0,
        UserName: formData.UserName,
        LoginName: formData.LoginName,
        Password: formData.Password,
        Email: formData.Email,
        Phone: formData.Phone,
        Web: formData.Web,
        Mob: formData.Mob,
        iUser: iUser,
        iRole: formData.iRole,
        iEmployee: formData.iEmployee,
        Company: companies
      })
      console.log(res, "resopnse ");


      //SWAL-ALERT MESSAGES--------------------------------------------------------------------------------

      if (res.Status == "Success") {
        // Swal.fire({
        //   // title: "Success!",
        //   text: `${res.MessageDescription}`,
        //   // icon: "success",
        //   confirmButtonText: "Ok",
        //   confirmButtonColor: secondaryColorTheme,
        // })
        handleOpenAlert();
        setMessage(`${res.MessageDescription}`);
        return;
      }
      if (res.Status == "Error") {
        // Swal.fire({
        //   // title: "Error!",
        //   text: `${res.MessageDescription}`,
        //   // icon: "error",
        //   confirmButtonText: "Ok",
        //   confirmButtonColor: secondaryColorTheme,
        // })
        handleOpenAlert();
        setMessage(`${res.MessageDescription}`);
        return;
      }
      if (res.Status == "Warning") {
        // Swal.fire({
        //   // title: "Warning!",
        //   text: `${res.MessageDescription}`,
        //   // icon: "warning",
        //   confirmButtonText: "Ok",
        //   confirmButtonColor: secondaryColorTheme,
        // })
        handleOpenAlert();
                setMessage(`${res.MessageDescription}`);

        return;
      }


      handleNewClose()
    } catch (error) {
      console.log("handleSave Post Error", error);
    }
  }



  // GET COMPANY API CALLLL-----------------------------------------------------
  useEffect(() => {
    const GetCompanys = async () => {
      try {
        const res = await GetCompany()
        const data = JSON.parse(res.ResultData)
        setCompany(data)
      } catch (error) {
        console.log(error);
      }
    }
    GetCompanys()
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



  //EDITE CASE------------------------------------------------------
  useEffect(() => {
    console.log(mode1, formDataEdit, "useefetc");
    if (mode1 === "edit" && formDataEdit) {

      const editData = Array.isArray(formDataEdit)
        ? formDataEdit[0]
        : formDataEdit;

      if (typeof editData !== "object" || editData === null) {
        console.error("editData is not an object:", editData);
        return;
      }

      const GetUserDetails = async () => {
        try {
          const res = await GetUserDetail({
            iId: editData.iId
          })
          const data = JSON.parse(res.ResultData).Table[0]
          console.log(data, "responseeeeeeeeeeeeeeeeeeeeeeeeeee");
          setFormData({
            ...formData,
            UserName: data.sUserName,
            LoginName: data.sLoginName,
            Password: data.sPassword,
            Phone: data.sPhoneNo,
            Email: data.sEmail,
            iRole: data.iRole,
            Web: data.bWeb,
            Mob: data.bMob,
            iEmployee: data.iEmployee
            // Company:data.company
          })


        } catch (error) {
          console.log(error);
        }
      }
      GetUserDetails()
    } else if (mode1 === "new") {

      setFormData(getInitialFormData());
    }
  }, [mode1, formDataEdit]);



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
                {/* {(mode1 === "new" || mode1 === "edit") && ( */}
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
                {/* )} */}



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
                {/* {mode1 == "edit" && ( */}
                <div className="attendanceNewContainer">
                  <MDBCol>
                    <MDBInput
                      required
                      // value={formData.sSite}
                      id="form6Example3"
                      label="UserName"
                      name="UserName"
                      value={formData.UserName}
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
                      value={formData.LoginName}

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
                      value={formData.Password}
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
                      value={formData.Phone}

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
                      value={formData.Email}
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
                      value={formData.iRole}
                    />
                  </MDBCol>

                  <div  style={customFormGroupStyle}>
                    <Typography sx={{ fontSize: '14px' }}>
                      User Type
                    </Typography>
                    <FormGroup  sx={{  paddingBottom: '80px' }}  >
                      <FormControlLabel
                        control={<Checkbox />}
                        label="Web User"
                        name="Web"
                        // checked={formData.Web === 1} // Check if value is 1
                        checked={Boolean(formData.Web)} // Convert to boolean

                        onChange={handleUsertype}
                        value={formData.Web}
                      />
                      <FormControlLabel
                        control={<Checkbox />}
                        label="Mobile User"
                        name="Mob"
                        // checked={formData.Mob === 1} // Check if value is 1
                        checked={Boolean(formData.Mob)} // Convert to boolean
                        style={{ fontSize: '10px', }} 
                        onChange={handleUsertype}
                        value={formData.Mob}
                      />
                    </FormGroup>
                    
                   
                  </div>
                 
                 

                  <div style={customFormGroupStyle}>
                  <Typography sx={{ fontSize: '14px' }}>
                      Company
                    </Typography>
                    <input
                      placeholder="Search"
                      variant="outlined"
                      value={searchTerm}
                      onChange={handleSearchChange}
                      style={{  width: '100px',height: '20px',fontSize: '12px', }} // Adjust width and height as needed
                      sx={{  paddingBottom: '50px' ,}} // sx prop for further customization
                    />
                    <br />

                    {/* Select All Checkbox */}
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={selectedCompanies.length === company.length}
                          onChange={handleSelectAll}
                          name="select-all"
                          style={{ fontSize: '12px' }} 
                        />
                      }
                      label="Select All"
                    />

                    <FormGroup >

                      {company
                        .filter((companyItem) =>
                          companyItem.sName.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map((companyItem) => (
                          <FormControlLabel
                            key={companyItem.iId}
                            control={
                              <Checkbox
                                checked={selectedCompanies.includes(companyItem.iId.toString())}
                                onChange={() => handleItemToggle(companyItem.iId.toString())}
                                name={companyItem.sName}
                                value={formData.company}
                                style={{ fontSize: '12px' }} 

                              />
                            }
                            label={companyItem.sName}
                          />
                        ))}

                    </FormGroup>
                  </div>
                  <MDBCol sx={{ marginTop: "10px" }}>
                      <GetRoleAutocomplete
                        formData={formData}
                        setFormData={setFormData}
                        autoId={`Supervisor/Employee`}
                        label={"Supervisor/Employee"}
                        apiKey={"GetAllEmployee"}
                        formDataName={"sEmployee"}
                        formDataiId={"iEmployee"}
                        value={formData.iEmployee}

                      />
                    </MDBCol>
                </div>
                {/* )} */}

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

