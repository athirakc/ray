import React, { useEffect, useRef, useState } from "react";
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
import {
  Autocomplete,
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogContentText,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { buttonColors, secondaryColorTheme } from "../../../../src/config";
import NoteAltIcon from "@mui/icons-material/NoteAlt";
import { Details } from "@mui/icons-material";
import Swal from "sweetalert2";

import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import Header from "../../components/Header/Header";
import EnhancedTable from "../bestEmployee/BestEmployeeTable";
import { BestEmployeeSummary, DeleteBestEmployee, PostBestEmployee } from "../../api/apiHelper";
import Loader from "../../components/Loader/Loader";

const buttonStyle = {
  textTransform: "none", // Set text transform to none for normal case
  color: `${secondaryColorTheme}`, // Set text color
  backgroundColor: `${buttonColors}`, // Set background color
  boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  margin: 3,
};

function ChatBox() {
  const currentYear = new Date().getFullYear(); // Get the current year
  const currentMonth = new Date().getMonth() + 1; // Get the current month (getMonth() returns 0-11)
  const years = Array.from({ length: currentYear - 2019 }, (v, k) => currentYear - k);
  const getInitialFormData = () => {
    const initialToDate = new Date();
    const initialFromDate = new Date();
    // initialFromDate.setDate(initialToDate.getDate() - 30);
    initialFromDate.setDate(1);

    return {
      sStartDate: initialFromDate.toISOString().split("T")[0],
      sEndDate: initialToDate.toISOString().split("T")[0],
      sEmployee: "",
      iEmployee: 0,
      M_Y_Type:0,
      Category:0,
      iId:0
     
    };
  };

  const [isOnline, setIsOnline] = useState(window.navigator.onLine);
  const [formData, setFormData] = useState(getInitialFormData);
  const [displayLength, setdisplayLength] = useState(10);
  const [displayStart, setdisplayStart] = useState(0);
  const [sortCol, setsortCol] = useState(0);
  const [sortDir, setsortDir] = useState(0); //asc or desc
  const [searchKey, setsearchKey] = useState("");
  const [data, setdata] = useState([]);
  const [newOpen, setnewOpen] = useState(false); //new modal
  const [open, setOpen] = React.useState(false); //loader
  const [changesTriggered, setchangesTriggered] = useState(false);
  const [selectedDatas, setselectedDatas] = useState([]);
  const [selectediIds, setselectediIds] = useState("");
  const [anchorElDelete, setAnchorElDelete] = useState(null);
  const [editOpen, seteditOpen] = useState(false);
  const [mode, setMode] = useState("new");
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");


  const iUser = localStorage.getItem("userId")? Number(localStorage.getItem("userId")) : ""
  const location = useLocation();
  const pageTitle = location.state

  const prevPageTitleRef = useRef(pageTitle?.iScreenId);
  


  const handleDateChange = (field, value) => {

    setFormData({
      ...formData,
      [field]: value,
    });
  
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  const handleOpenAlert = () => {
    setWarning(true);
  };
  const handleCloseAlert = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setWarning(false);
  };
  const navigate = useNavigate();

  const resetChangesTrigger = () => {
    setchangesTriggered(false);
  };

  
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClear = () => {
    const resetFormData = getInitialFormData();
    setFormData(resetFormData);
    setdisplayLength(10);
    setdisplayStart(0);
    setsearchKey("");
    setchangesTriggered(true);
    
    // As we want to fetch data only when pageTitle changes,
    // we call the fetchData function directly in this effect.
    //fetchData(resetFormData);
  };
  const handleDisplayLengthChange = (newDisplayLength) => {
    setdisplayLength(newDisplayLength);
  };

  const handleDisplayStartChange = (newDisplayStart) => {
    setdisplayStart(newDisplayStart);
  };

  const handleSortChange = (newSortCol, newSortDir) => {
    setsortCol(newSortCol);
    setsortDir(newSortDir);
  };

  const handleSelectedRowsChange = (selectedRowsData) => {console.log(selectedRowsData);
    setselectedDatas(selectedRowsData);
  };
  const handleRowDoubleClick = (row) => {
    if (row === null) {
    } else {
      console.log(selectedDatas[0]);
      const newData ={
       ...formData,
       Month:selectedDatas[0].iMonth,
       year:selectedDatas[0].iYear,
       sEmployee: selectedDatas[0].sEmployee,
       iEmployee:selectedDatas[0].iEmployee,
       M_Y_Type:selectedDatas[0].iM_Y_Type,
       Category:selectedDatas[0].iCategory,
       iId:selectedDatas[0].iId

      }
      setFormData(newData)
     
    
   }
  };
  const handleSearchKeyChange = (newSearchKey) => {
    setsearchKey(newSearchKey);
  };
  const handleNewClick = () => {
    handleClear()
  };
  const handleEdit = () => {
   
    if (selectedDatas.length === 0) {
      Swal.fire({
        title: "Error!",
        text: "Select Row To Edit",
        icon: "error",
        confirmButtonText: "OK",
      });
    } else {
       console.log(selectedDatas[0]);
       const newData ={
        ...formData,
        Month:selectedDatas[0].iMonth,
        year:selectedDatas[0].iYear,
        sEmployee: selectedDatas[0].sEmployee,
        iEmployee:selectedDatas[0].iEmployee,
        M_Y_Type:selectedDatas[0].iM_Y_Type,
        Category:selectedDatas[0].iCategory,
        iId:selectedDatas[0].iId

       }
       setFormData(newData)
      
     
    }
  };
  const handleDeleteClick = (event) => {
    console.log(selectedDatas);
    const iIds = selectedDatas.map((row) => [
      row.iId,
      
    ]);
    setselectediIds(iIds);
    if (iIds.length === 0) {
      Swal.fire({
        title: "Error!",
        text: "Select Row To Delete",
        icon: "error",
        confirmButtonText: "OK",
      });
    } else {
      setAnchorElDelete(event.currentTarget);
    }
  }
  const handleDeleteClose = () => {
    setAnchorElDelete(null);
  };
  const handleDelete = async () => {
    const stringWithComma = selectediIds.join(",");
    
    // if(!iUser){
    //   navigate("/")
    // }
    
    const iIds = stringWithComma;
  
    
    console.log(iIds);
    try {
     

      const response = await DeleteBestEmployee({iIds,iUser});
      console.log(response);
      if (response?.Status === "Success") {
        Swal.fire({
          title: "Deleted",
          text: response.MessageDescription,
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          handleClear();
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          confirmButtonColor: "#3085d6",
        });
      }
      setselectedDatas([]);
      setselectediIds([]);
      setchangesTriggered(true);
      setAnchorElDelete(null);
    } catch (error) {
      console.log(error);
      setchangesTriggered(true);
      setAnchorElDelete(null);
    }
  };
  const handleSearch = async () => {
   
   

    try {
      handleOpen();
      const Month = formData.Month;
      const year = formData.year;
      const iEmployee = formData.iEmployee;
      const M_Y_Type = formData.M_Y_Type;
      const Category = formData.Category
     

      const response = await BestEmployeeSummary({
        displayLength,
        displayStart,
        Month,
        year,
        iEmployee,
        searchKey,
        M_Y_Type,
        Category
       
      });
  
      const resultTable = response
      const updatedData = resultTable.map(({ ...rest }) => rest);

      setdata(updatedData);

      setchangesTriggered(true);
      handleClose();
    } catch (error) {
      console.log(error);
      setchangesTriggered(true);
      handleClose();
    }
  };
  const handleSave = async () =>{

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
    if (formData.M_Y_Type===0) {
      Swal.fire({
        title: "Error!",
        text: "Invalid Type",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      // handleOpenAlert();
      // setMessage(
      //   `Project is required`
      // );
      return;
    }
    if (formData.Category===0) {
      Swal.fire({
        title: "Error!",
        text: "Invalid Category",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      // handleOpenAlert();
      // setMessage(
      //   `Project is required`
      // );
      return;
    }
    if (formData.iEmployee===0) {
      Swal.fire({
        title: "Error!",
        text: "Employee/Supervisor is required",
        icon: "error",
        confirmButtonText: "Ok",
        confirmButtonColor: secondaryColorTheme,
      });
      // handleOpenAlert();
      // setMessage(
      //   `Project is required`
      // );
      return;
    }
    if (!iUser) {
     
      navigate("/")
    }
    try {
      const updatedFormData = {
        iId:formData.iId,
        iMonth:formData.Month,
        iYear:formData.year,
        iEmployee:formData.iEmployee,
        iM_Y_Type:formData.M_Y_Type,
        iCategory:formData.Category,
        iUser:iUser


       };
      const response = await PostBestEmployee(updatedFormData);
      console.log(response);
      if (response.MessageDescription === "Inserted successfully") {
        Swal.fire({
          title: "Saved",
          text: "Inserted successfully",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          handleClear();
        });
      } else if (response.MessageDescription === "Updated successfully") {
        Swal.fire({
          title: "Updated",
          text: "Updated successfully",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          handleClear();
        });
      } else {
        Swal.fire({
          title: "Error!",
          text: response.MessageDescription,
          icon: "error",
          showConfirmButton: false,
          timer: 1500,
        });
      }
      setchangesTriggered(true)
    } catch (error) {
      console.log(error);
      setchangesTriggered(true)
    }
    
  }

  useEffect(() => {
    if (!pageTitle) {
      navigate("/home");
    }
  }, [pageTitle, navigate]);

  useEffect(() => {
    // Check if pageTitle has changed
    if (pageTitle && prevPageTitleRef.current !== pageTitle) {
      prevPageTitleRef.current = pageTitle; // Update the ref to the current title

      // Reset formData
      const resetFormData = getInitialFormData();
      setFormData(resetFormData);
      setdisplayLength(10);
      setdisplayStart(0);
      setsearchKey("");
      setchangesTriggered(true);

      // As we want to fetch data only when pageTitle changes,
      // we call the fetchData function directly in this effect.
      //fetchData(resetFormData);
    }
  }, [pageTitle]);

  const fetchData = async (formDataToUse) => {
    
    // handleOpen(); // Show loader
    try {
        const Month = formDataToUse.Month;
        const year = formDataToUse.year;
        const iEmployee = formDataToUse.iEmployee;
        const M_Y_Type = formData.M_Y_Type;
        const Category = formData.Category
  
        const response = await BestEmployeeSummary({
          displayLength,
          displayStart,
          Month,
          year,
          iEmployee,
          searchKey,
          M_Y_Type,
          Category
         
      
      });
     
      const resultTable = response;
      const updatedData = resultTable.map(({ ...rest }) => rest);
     
      // Set the state with the updated data
      setdata(updatedData);
      // handleClose(); // Hide loader
    } catch (error) {
      console.error(error);
      // handleClose(); // Hide loader
    }
  };

  

  
  
  useEffect(() => {
    
    
      // Only fetch data if pageTitle hasn't changed, implying searchKey triggered the update
     // fetchData(formData);
    
  }, [displayLength,
      displayStart,
      sortCol,
      sortDir,
      searchKey,
      newOpen,
      anchorElDelete,
      editOpen]);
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
      
  return pageTitle ? (
    <>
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
            paddingBottom:"50px"
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            padding={1}
            justifyContent="space-between"
          >
            <Box>
              <Typography
                style={{
                  color: `${buttonColors}`,
                  margin: 3,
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
                {pageTitle.sName}
              </Typography>
            </Box>
            <Box>
              
            <Button
                  onClick={handleNewClick}
                  variant="contained"
                  startIcon={<AddIcon />}
                  style={buttonStyle}
                  sx={{
                    ...buttonStyle,
                    fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                    padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                  }}
                >
                  New
                </Button>
                <Button
                  onClick={handleEdit}
                  variant="contained"
                  startIcon={<EditIcon />}
                  style={buttonStyle}
                  sx={{
                    ...buttonStyle,
                    fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                    padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                  }}
                >
                  Edit
                </Button>
                <Button
                  onClick={handleDeleteClick}
                  variant="contained"
                  startIcon={<DeleteIcon />}
                  style={buttonStyle}
                  sx={{
                    ...buttonStyle,
                    fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                    padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                  }}
                >
                  Delete
                </Button>
              <Button
                onClick={() => navigate("/home")}
                variant="contained"
                startIcon={<CloseIcon />}
                style={buttonStyle}
                sx={{
                  ...buttonStyle,
                  fontSize: { xs: "0.60rem", sm: "0.75rem", md: "0.875rem" }, // Adjust font size based on screen size
                  padding: { xs: "1px 2px", sm: "3px 6px", md: "6px 12px" }, // Adjust padding based on screen size
                }}
              >
                Close
              </Button>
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
                      label="Start Date"
                      value={formData.sStartDate}
                      onChange={(e) =>
                        handleDateChange("sStartDate", e.target.value)
                      }
                      labelStyle={{
                        fontSize: "15px",
                      }}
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
                      label="End Date"
                      value={formData.sEndDate}
                      onChange={(e) =>
                        handleDateChange("sEndDate", e.target.value)
                      }
                      labelStyle={{
                        fontSize: "15px",
                      }}
                      
                    />
                  </div>
                </MDBCol>
                <MDBCol>
                      <MDBInput
                        required
                        value={formData.sSubject}
                        id="form6Example3"
                        label="Subject"
                        name="sSubject"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        value={formData.sMessage}
                        id="form6Example3"
                        label="Message"
                        name="sMessage"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                    </MDBCol>
                
               
                <MDBCol lg="12" md="12" sm="12" xs="12">
                  <div
                    className="mb-1"
                    style={{ display: "flex", justifyContent: "flex-end" }}
                  >
                    <Button
                    //onClick={handleSave}
                    variant="contained"
                    startIcon={<SaveIcon />}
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
                    style={buttonStyle}
                  >
                    Save
                  </Button>
                    <Button
                      //onClick={handleSearch}
                      variant="contained"
                      startIcon={<SearchIcon />}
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
                    >
                      Search
                    </Button>
                    <Button
                      onClick={handleClear}
                      variant="contained"
                      startIcon={<ClearAllIcon />}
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
                    >
                      Clear
                    </Button>
                  </div>
                </MDBCol>
              </MDBRow>
            </MDBCardBody>
          </MDBCard>

         

          <MDBCard
            style={{
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              zIndex: 1,
              marginTop: 20,
            }}
          >
            <Loader open={open} handleClose={handleClose} />
            
            <EnhancedTable
              key={pageTitle.iScreenId}
              rows={data}
              //onExportData={handleExportData}
              onDisplayLengthChange={handleDisplayLengthChange}
              onDisplayStartChange={handleDisplayStartChange}
              onSortChange={handleSortChange}
              onSearchKeyChange={handleSearchKeyChange}
              pageTitle={pageTitle.iScreenId}
              changesTriggered={changesTriggered}
              setchangesTriggered={resetChangesTrigger}
              onSelectedRowsChange={handleSelectedRowsChange}
              onRowDoubleClick={handleRowDoubleClick}
            />
          </MDBCard>
        </Box>
        <Popover
          open={Boolean(anchorElDelete)}
          anchorEl={anchorElDelete}
          onClose={handleDeleteClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
        >
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete {selectediIds.length} row ?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleDelete}
              style={{
                textTransform: "none",
                backgroundColor: secondaryColorTheme,
                color: "white",
              }}
            >
              Delete
            </Button>
            <Button
              onClick={handleDeleteClose}
              style={{
                textTransform: "none",
                backgroundColor: secondaryColorTheme,
                color: "white",
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Popover>
        <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
      </Box>
    </>
  ) : null;
}

export default ChatBox;
