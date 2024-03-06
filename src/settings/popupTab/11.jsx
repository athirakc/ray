import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
  } from "react";
  import AppLogout from "../../../utilities/AppLogout";
  import { Button, Dialog, DialogActions, DialogContent, DialogContentText, FormControl, InputLabel, ListSubheader, MenuItem, Popover, Select, TextField, TextareaAutosize, Typography } from "@mui/material";
  import Autocomplete from "@mui/material/Autocomplete";
  import axios from "axios";
  import { MAX_API, buttonColor1 } from "../../../config";
  import { useSelector } from "react-redux";
  import SearchBox from "./Components/CompanyCreationSearchBox";
  import AlertBox from "../../../Component/AlertBox/AlertBox";
  import { debounce } from "lodash";
  import { styled } from '@mui/material/styles';
  import Loader from "../../../Component/Loader/Loader";
  import {
    CompanyCreationRequest_Company,
    CompanyCreationRequest_EntityList,
    CompanyCreationRequest_GetCurrency,
    CompanyCreationRequest_GetDetails,
    CompanyCreationRequest_GetExchangeRate,
    CompanyCreationRequest_PostApprove,
    CompanyCreationRequest_PostCompanyCreationRequest,
    CompanyCreationRequest_UsersList,
  } from "../../../apiHelper";
  import { useNavigate } from "react-router-dom";
  
  const CustomSelect = styled(Select)(({ theme }) => ({
    paddingLeft: "0px",
    borderRadius: "10px",
    fontSize: "12px",
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ddd',
      borderWidth: '0px',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#ddd',
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#fff',
    },
    '& .MuiInputLabel-outlined.Mui-focused, & .MuiInputLabel-outlined.MuiInputLabel-shrink': {
      fontSize: '12px',
    },
    '& .MuiSelect-select': {
      fontSize: '12px',
    },
    '& .MuiOutlinedInput-input': {
      fontSize: '12px',
    },
  }));
  
  // Define a styled version of the MenuItem component
  const CustomMenuItem = styled(MenuItem)({
    fontSize: '12px',
  });
  
  function NewCompany({ handleClose, isEditPage, userCreationiId,newOrAuthorize,PreviousPageParentId }) {
    const { iId } = useSelector((state) => state.authState);
  
    const [rejectionReason, setRejectionReason] = useState("");
    const [rejectionReasonError, setRejectionReasonError] = useState("");
    const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
    const [anchorElApprove, setAnchorElApprove] = useState(null);
    const [currency, setcurrency] = useState([]);
    const [enityType, setenityType] = useState([]);
    const [baseCompany, setbaseCompany] = useState([])
    const [userAccessList, setUserAccessList] = useState([]);
    const [userAccessListExist, setAccessListExist] = useState([]);
    const [isEditPage1, setisEditPage1] = useState(false);
    const [loading, setloading] = useState(false);
    const [iTypeF2Group, setiTypeF2Group] = useState(1);
    const [changesTriggered, setchangesTriggered] = useState(false);
    const [isOnline, setIsOnline] = useState(window.navigator.onLine);
    const [ReportingMenu, setReportingMenu] = useState([]);
    const [ReportingSearchkey, setReportingSearchkey] = useState("");
    const [BIList, setBIList] = useState([]);
    const [FocusScreenList, setFocusScreenList] = useState([]);
    const [FocusAccessList, setFocusAccessList] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState("");
    const [alertcolor, setalertcolor] = useState("#000000");
    const [savingAccount, setsavingAccount] = useState(false);
    const [reportingDate, setreportingDate] = useState("");
    const [userFocusAccess, setuserFocusAccess] = useState([]);
    const [userFocusScreen, setuserFocusScreen] = useState([]);
    const [userBiScreen, setuserBiScreen] = useState([]);
  
    const [formData, setFormData] = useState({
      iId: userCreationiId,
      sName: "",
      sCode: "",
      sShortName: "",
      fExchRate: 0,
      sCurrency: 0,
      currency: "",
      sUserAccess: "",
      iUser: iId,
      iBuType: 0,
      sButype: "",
      sStatus: "1",
      iStatus: 1,//for save
      iCompany: 0,
      sbaseCompany:"",
      sDivisionName: "",
      sDivisionCode: "",
      iApprove: 0,//for save
    }); //iId changes in edit page, sStatus one in new ,sStatus in edit change using dropdown,
  
  
    const navigate = useNavigate();
  
    const statusOptions = [
      { label: "Open", value: 1 },
      { label: "Abandon", value: 2 },
      { label: "Completed", value: 3 },
    ];
  
    const resetChangesTrigger = () => {
      setchangesTriggered(false);
    };
    // Ids selected
    const handleSelectedIds = useCallback(
      (selectedIds, params, selectedTitles) => {
        setFormData((prevFormData) => ({
          ...prevFormData,
          [params]: selectedIds.join(),
        }));
      },
      []
    );
    const UserSearch = useMemo(
      () => (
        <SearchBox
          initialItems={userAccessList}
          search={true}
          handleSelectedIds={handleSelectedIds}
          params={"sUserAccess"}
          changeTriggered={changesTriggered}
          setchangesTriggered={resetChangesTrigger}
          initialCheckedIds={userAccessListExist}
          disabled={formData.iApprove === 1}
        />
      ),
      [userAccessList, handleSelectedIds, changesTriggered, userAccessListExist,formData.iApprove]
    );
    
  
    
  
    //New button Click
    const handleNewButtonClick = () => {
      setFormData({
        ...formData,
        iId: 0,
      sName: "",
      sCode: "",
      sShortName: "",
      // fExchRate: 0,
      // sCurrency: 0,
      // currency: "",
      sUserAccess: "",
      iUser: iId,
      iBuType: 0,
      sButype: "",
      sStatus: "1",
      iStatus: 1,
      iCompany: 0,
      sbaseCompany:"",
      sDivisionName: "",
      sDivisionCode: "",
      iApprove: 0,
      });
      setchangesTriggered(true);
      setsavingAccount(false);
      setisEditPage1(false);
    };
  
    //Other Input Fields
    const handleFormInputChange = (e) => {
      if (!isOnline) {
        setAlertMessage("Check your connection.");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return; // Return early if offline
      }
      const { name, value } = e.target;
      if (name === "sName" && value.length === 101) {
        setAlertMessage("Maximum limit reached");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 1000);
        return;
      }
      if (name === "sShortName" && value.length === 51) {
        setAlertMessage("Maximum limit reached");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 1000);
        return;
      }
      if (name === "sCode" && value.length === 101) {
        setAlertMessage("Maximum limit reached");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 1000);
        return;
      }
      if (name === "sDivisionName" && value.length === 51) {
        setAlertMessage("Maximum limit reached");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 1000);
        return;
      }
      if (name === "sDivisionCode" && value.length === 51) {
        setAlertMessage("Maximum limit reached");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 1000);
        return;
      }
  
      setFormData({
        ...formData,
        [name]: value,
      });
    };
  
    //close new
    const handleCloseButton = () => {
      handleClose();
    };
  
    //Save Account
  
    const handleSaveAccount = async () => {
      
     
      if (!isOnline) {
        setAlertMessage("Cannot save while offline. Check your connection.");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return; // Return early if offline
      }
      if (!formData.sShortName) {
        setAlertMessage("Company ShortName Required");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (!formData.sName) {
        setAlertMessage("Company FullName Required");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (!formData.sCurrency) {
        setAlertMessage("Please Select Currency");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (!formData.fExchRate) {
        setAlertMessage("Please Enter Exchange Rate");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (!formData.iBuType) {
        setAlertMessage("Entity Type Required");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      
      if (!formData.iCompany) {
        setAlertMessage("Base Company Required");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
  
     
      if (!formData.sUserAccess) {
        setAlertMessage("Please Select UserAccess");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (formData.iApprove === 0 && formData.iStatus === 3 ) {//pending cant make completed
        setAlertMessage("Can't Save");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (formData.iApprove === 1 && formData.iStatus === 1 ) {//appoved cant make open
        setAlertMessage("Can't Save");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      if (formData.iApprove === 2 && formData.iStatus === 3 ) {//rejected cant make completed
        setAlertMessage("Can't Save");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
        return;
      }
      
    
      try {
        
        
        setsavingAccount(true)
        const response = await CompanyCreationRequest_PostCompanyCreationRequest(formData)
        
        
        if (response.MessageDescription === "Inserted successfully") {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#28a745"); //green
          setTimeout(() => {
            setShowAlert(false);
            if(newOrAuthorize ===2){
              navigate("/CompanyReq/New", { state: { iMaster: "NA",PreviousPageParentId:PreviousPageParentId } });
            }
            handleClose();
            setsavingAccount(false);
          }, 2000);
        }
        else if (response.MessageDescription === "Updated successfully") {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#28a745"); //green
          setTimeout(() => {
            setShowAlert(false);
            if(newOrAuthorize ===2){
              navigate("/CompanyReq/New", { state: { iMaster: "NA",PreviousPageParentId:PreviousPageParentId } });
            }
            handleClose();
            setsavingAccount(false);
          }, 2000);
        }
        else if (response.MessageDescription) {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#ffcc00");
          setTimeout(() => {
            setShowAlert(false);
            if(newOrAuthorize ===2){
              navigate("/CompanyReq/New", { state: { iMaster: "NA",PreviousPageParentId:PreviousPageParentId } });
            }
            handleClose();
            setsavingAccount(false);
          }, 2000);
        }
        else{
          setsavingAccount(false);
        }
        
      } catch (error) {
        console.log(error);
        setsavingAccount(false);
        
      }
    };
  
  
    //handle approve 
    const handleApprove = async () => {
     
  
      const formDataDelete = {
        iIds: formData.iId,
        iStatus: 1,
        remarks: "",//no need
        iUser: iId,
      };
      
      try {
        //setloading(true)
        setsavingAccount(true)
        // Logic to delete selected rows
        // This might involve calling an API or updating your data source
        const config = {
          headers: {
            "Content-Type": "application/json",
          },
        };
        const response = await CompanyCreationRequest_PostApprove(formDataDelete)
        
        if (response.MessageDescription === "Saved Successfully.") {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#28a745"); 
          setTimeout(() => {
            setShowAlert(false);
            navigate("/CompanyReq/New", { state: { iMaster: "NA",PreviousPageParentId:PreviousPageParentId } });
            handleClose();
            setsavingAccount(false);
            
          }, 2000);
        }
        else if (response.MessageDescription) {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#ffcc00"); 
          setTimeout(() => {
            setShowAlert(false);
            handleClose();
            setsavingAccount(false);
            
          }, 2000);
        }
        
        setchangesTriggered(true);
        //setloading(false)
        setAnchorElApprove(null);
        
        
      } catch (error) {
        console.log(error);
        
        setchangesTriggered(true);
        setAnchorElApprove(null);
        //setloading(false)
        setsavingAccount(false);
      }
    };
    const handleApproveClick = (event) => {
      
        setAnchorElApprove(event.currentTarget);
      
    };
    const handleApproveClose = () => {
      setAnchorElApprove(null);
    }
  
  
    //Handle Reject
  
  
    const handleReject = async () => {
      
  
     
  
      const formDataDelete = {
        iIds: formData.iId,
        iStatus: 2,
        remarks: rejectionReason,
        iUser: iId,
      };
      
      try {
        //setloading(true)
        setsavingAccount(true);
        // Logic to delete selected rows
        // This might involve calling an API or updating your data source
        const config = {
          headers: {
            "Content-Type": "application/json",
          },
        };
        const response = await CompanyCreationRequest_PostApprove(formDataDelete);
        if (response.MessageDescription === "Saved Successfully.") {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#28a745"); 
          setTimeout(() => {
            setShowAlert(false);
            navigate("/CompanyReq/New", { state: { iMaster: "NA",PreviousPageParentId:PreviousPageParentId } });
            handleClose();
            setsavingAccount(false);
          }, 2000);
        }
        else if (response.MessageDescription) {
          setAlertMessage(response.MessageDescription);
          setShowAlert(true);
          setalertcolor("#ffcc00"); 
          setTimeout(() => {
            setShowAlert(false);
            handleClose();
            setsavingAccount(false);
            
          }, 2000);
        }
        
        setchangesTriggered(true);
        setRejectionReason("");
        //setloading(false)
        
        
      } catch (error) {
        console.log(error);
        
        setchangesTriggered(true);
        setRejectionReason("");
        setloading(false)
        setsavingAccount(false);
      }
    };
  
    const handleRejectClick = () => {
     
        setRejectionDialogOpen(true);
      
    };
  
    const handleRejectionDialogClose = () => {
      setRejectionDialogOpen(false);
      setRejectionReason("");
      setRejectionReasonError("");
    };
    const handleRejectionDialogOk = () => {
      const trimmedRejectionReason = rejectionReason.trim();
      if (!trimmedRejectionReason) {
        setRejectionReasonError("Remarks cannot be empty.");
        return;
      }
      if (trimmedRejectionReason.length > 200) {
        setRejectionReasonError("Remarks cannot exceed 200 characters.");
        return;
      }
      handleReject()
      
      
      handleRejectionDialogClose();
      setRejectionReasonError("");
    };
    
    useEffect(() => {
      setisEditPage1(isEditPage)
    
    }, [])
    //GetCurrency
    useEffect(() => {
      const fetchData = async () => {
        setloading(true)
        try {
          const response = await CompanyCreationRequest_GetCurrency({
            searchKey: "0",
          });
          const ResultData = JSON.parse(response.ResultData);
          setcurrency(ResultData);
          const response1 = await CompanyCreationRequest_GetExchangeRate({
            iId: ResultData[0].iId,
          });
          const ResultData1 = JSON.parse(response1.ResultData);
          const fexcRate = ResultData1[0]?.fExcRate;
  
          setFormData((currentFormData) => ({
            ...currentFormData,
            sCurrency: ResultData[0].iId,
            currency: ResultData[0].sName,
            fExchRate: fexcRate,
          }));
          setloading(false)
        } catch (error) {
          console.log(error);
          setloading(false)
        }
      };
      fetchData();
    }, []);
  
    //EntityList
    useEffect(() => {
      const fetchData = async () => {
        setloading(true)
        try {
          const response = await CompanyCreationRequest_EntityList();
          const ResultData = JSON.parse(response.ResultData);
          setenityType(ResultData);
          setloading(false)
          // setFormData(currentFormData => ({
          //   ...currentFormData,
          //   sButype: ResultData[0].sName,
          //   iBuType: ResultData[0].iId,
          // }));
        } catch (error) {
          console.log(error);
          setloading(false)
        }
      };
      fetchData();
    }, []);
  
    //BaseCompany
    useEffect(() => {
      const fetchData = async () => {
        setloading(true)
        try {
          const response = await CompanyCreationRequest_Company({iId});
         
          const ResultData = JSON.parse(response.ResultData);
        
             
          setbaseCompany(ResultData);
          setloading(false)
          
        } catch (error) {
          console.log(error);
          setloading(false)
        }
      };
      fetchData();
    }, []);
  
    //UsersList
    useEffect(() => {
      const fetchData = async () => {
        try {
          setloading(true)
          const response = await CompanyCreationRequest_UsersList();
         
          const ResultData = JSON.parse(response.ResultData);
          if (ResultData.length > 0) {
          const formattedData = ResultData.map((item) => ({
            title: item.sName,
            iId: item.iId,
          }));
          
          
          setUserAccessList(formattedData);
          setloading(false)
          return;
        }else{
          setUserAccessList([])
          setloading(false)
          return
  
        }   
          
        } catch (error) {
          console.log(error);
          setUserAccessList([])
        }
      };
      fetchData();
    }, []);
  
   
   //edit api
   useEffect(() => {
        
    if(isEditPage1){
    
    const fetchData = async () => {
      
  
     
      try {
        setloading(true)
        const config = {
          headers: {
            "Content-Type": "application/json",
          },
        };
        const response = await CompanyCreationRequest_GetDetails({userCreationiId})
        
        
        if (response.ResultData !== "[]") {
          const data = JSON.parse(response.ResultData);
          
          if(data){
  
          const userData = data[0]
          
  
          const matchingBaseCompany = baseCompany.find(company => company.iId ===userData.iCompany);
          
          const sbaseCompany1 = matchingBaseCompany ? matchingBaseCompany.sName : ""
          
          const matchingStatus = statusOptions.find(status => status.value === String(userData.iStatus));
          const statusLabel = matchingStatus ? matchingStatus.label : ""; // Fallback to an empty string if no match is found
          
          const companyIds = userData.sUserAccess ? userData.sUserAccess.split(",") : [];
          setAccessListExist(companyIds)
          setFormData({
            iId: userData.iId,
            sName: userData.sName,
            sCode: userData.sCode,
            sShortName: userData.sShortName,
            fExchRate: userData.fExchRate,
            sCurrency:  userData.iCurrency,
            currency:  userData.sCurrencyname,
            sUserAccess: userData.sUserAccess,
            iUser: iId,
            iBuType: userData.iButype,
            sButype: userData.sButype,
            sStatus: statusLabel,
            iStatus: userData.iStatus,//for save
            iCompany: userData.iCompany,
            sbaseCompany:sbaseCompany1,// sometimes not loading so gave extra useEffect 
            sDivisionName: userData.sDivisionName,
            sDivisionCode: userData.sDivisionCode,
            iApprove: userData.iApprove !== 1 ? 0 : 1,
            
          });
         
         
        }
         
        } 
        setloading(false)
      } catch (error) {
        console.log(error);
        setloading(false)
        
      }
    };
    fetchData();
  }
   
  }, [isEditPage1,userCreationiId])
    
  useEffect(() => {
    if (baseCompany.length > 0 && formData.iCompany) {
      // Only proceed if baseCompany is loaded and formData.iCompany is set
      const matchingBaseCompany = baseCompany.find(company => company.iId === formData.iCompany);
      const sbaseCompany1 = matchingBaseCompany ? matchingBaseCompany.sName : "";
  
      setFormData(prevFormData => ({
        ...prevFormData,
        sbaseCompany: sbaseCompany1,
      }));
    }
  }, [baseCompany, formData.iCompany]); 
    //network errror
    useEffect(() => {
      const goOnline = () => {
        setIsOnline(true);
        // Optionally, reload the page
        //window.location.reload();
        setAlertMessage("Connected");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
      };
  
      const goOffline = () => {
        setIsOnline(false);
        setAlertMessage("Check Connection");
        setShowAlert(true);
        setalertcolor("#ffcc00");
        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
      };
  
      window.addEventListener("online", goOnline);
      window.addEventListener("offline", goOffline);
  
      return () => {
        window.removeEventListener("online", goOnline);
        window.removeEventListener("offline", goOffline);
      };
    }, []);
  
  
    const handleStatusChange = async (event) =>{
      const selectedStatus = statusOptions.find(
        (c) => c.value === event.target.value
      );
      if(selectedStatus){
        setFormData({
          ...formData,
          sStatus: selectedStatus.label,
          iStatus: selectedStatus.value,
        });
      }
    }
  
    const handleCurrencySelectChange = async (event) => {
      // Find the selected currency object from the currency array
      const selectedCurrency = currency.find(
        (c) => c.sName === event.target.value
      );
      if (selectedCurrency) {
        const response1 = await CompanyCreationRequest_GetExchangeRate({
          iId: selectedCurrency.iId,
        });
        const ResultData1 = JSON.parse(response1.ResultData)[0].fExcRate;
  
        // Update the formData state with the new selected currency values
  
        setFormData({
          ...formData,
          sCurrency: selectedCurrency.iId,
          currency: selectedCurrency.sName,
          fExchRate: ResultData1,
        });
      }
    };
    const handleEntitySelectChange = async (event) => {
      // Find the selected currency object from the currency array
      const selectedEntity = enityType.find(
        (c) => c.sName === event.target.value
      );
      if (selectedEntity) {
        // Update the formData state with the new selected currency values
  
        setFormData({
          ...formData,
          sButype: selectedEntity.sName,
          iBuType: selectedEntity.iId,
        });
      }
    };
    const handleBaseCompanySelectChange = async (event) => {
      // Find the selected currency object from the currency array
      const selectedEntity = baseCompany.find(
        (c) => c.sName === event.target.value
      );
      if (selectedEntity) {
        // Update the formData state with the new selected currency values
  
        setFormData({
          ...formData,
          sbaseCompany: selectedEntity.sName,
          iCompany: selectedEntity.iId,
        });
      }
    };
    return (
      <AppLogout>
        <AlertBox message={alertMessage} show={showAlert} color={alertcolor} />
        {loading ? (
          // Render loader or loading message when loading is true
          <Loader />
        ) : (
          <div className="UserCreationMain">
            <div className="CCNPMS1">
              <Typography sx={{ fontSize: "18px", fontWeight: "600" }}>
                Company Register Request
              </Typography>
              <div className="CCNPMS1D1">
                {newOrAuthorize === 1 &&
                <Button
                  style={{ backgroundColor: buttonColor1 }}
                  onClick={handleNewButtonClick}
                  disabled={savingAccount}
                >
                  New
                </Button>
                }
  
                {/* {savingAccount && (
                  <Button style={{ backgroundColor: buttonColor1 }}>Saving</Button>
                )} */}
               
                  <Button
                    style={{ backgroundColor: buttonColor1 }}
                    onClick={handleSaveAccount}
                    disabled={savingAccount}
                  >
                    Save
                  </Button>
                
                {newOrAuthorize === 2 &&
                <>
                <Button
                  style={{ backgroundColor: buttonColor1 }}
                  onClick={handleApproveClick}
                  disabled={savingAccount}
                >
                  Approve
                </Button>
                <Button
                  style={{ backgroundColor: buttonColor1 }}
                  onClick={handleRejectClick}
                  disabled={savingAccount}
                >
                  Reject
                </Button>
                </>
                }
  
                <Button
                  style={{ backgroundColor: buttonColor1 }}
                  onClick={handleCloseButton}
                >
                  Close
                </Button>
              </div>
            </div>
            <div className="CCNPMS2TM">
              <div className="CCNPMS2">
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">
                    Company ShortName
                  </Typography>
                  <input
                    disabled={formData.iApprove === 1}
                    type="text"
                    name="sShortName"
                    value={formData.sShortName}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="51"
                    style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">
                    Company Full Name
                  </Typography>
                  <input
                    disabled={formData.iApprove === 1}
                    type="text"
                    name="sName"
                    value={formData.sName}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="101"
                    style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
  
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">Code</Typography>
                  <input
                  disabled={formData.iApprove === 1}
                    type="text"
                    name="sCode"
                    value={formData.sCode}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="101"
                    //style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">Currency</Typography>
                  <CustomSelect
                  disabled={formData.iApprove === 1}
                      value={formData.currency}
                      onChange={handleCurrencySelectChange}
                      displayEmpty
                      MenuProps={{
                        PaperProps: {
                          style: {
                            maxHeight: 200, // Set the maximum height to 200px
                          },
                        },
                      }}
                      className="CCNCurrencySelect"
                      
                    >
                      {currency.map((currencyItem) => (
                        <CustomMenuItem key={currencyItem.iId} value={currencyItem.sName}>
                          {currencyItem.sName}
                        </CustomMenuItem>
                      ))}
                    </CustomSelect>
                </div>
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">Exchange Rate</Typography>
                  <input
                  disabled={formData.iApprove === 1}
                    type="number"
                    name="fExchRate"
                    value={formData.fExchRate}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="51"
                    //style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
                {/* <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">Entity Type</Typography>
                  <select
                    className="CCNCurrencySelect"
                    value={formData.sButype}
                    onChange={handleEntitySelectChange}
                  >
                    <option
                      value=""
                      disabled
                      style={{ height: "0px", padding: "0px" }}
                    ></option>
                    {enityType &&
                      enityType.length > 1 &&
                      enityType.map((enity, index) => (
                        <>
                          <option key={enity.iId} value={enity.sName}>
                            {enity.sName}
                          </option>
                        </>
                      ))}
                  </select>
                </div> */}
                <div className="CCNPMS2CDM">
                <Typography className="CCNPMS2CDMT1">Entity Type</Typography>
                 
                    
                    <CustomSelect
                      
                      disabled={formData.iApprove === 1}
                      className="CCNCurrencySelect"
                      value={formData.sButype}
                      MenuProps={{
                        PaperProps: {
                          style: {
                            maxHeight: 200,  // Set the maximum height to 200px
                          },
                        },
                      }}
                      onChange={handleEntitySelectChange}
                      displayEmpty
                      sx={{
                        borderRadius: "10px",
                        fontSize: "12px",
                        border: '1px solid #ddd', // Set the border color to light grey
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'transparent', // Set to transparent
                          borderWidth: '1px',
                          borderLeftColor: 'red', // Apply red color to the left border
                          borderLeftWidth: '3px', // Set the width of the left border
                          borderLeftRadius: '10px', // Apply border-radius to the left border
                          borderTopLeftRadius: '10px',
                          borderBottomLeftRadius: '10px',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#ddd', // Set to light grey on hover
                        },
                        // Other styles you might need
                      }}
                      
                    >
                      {enityType.map((entity) => (
                        <CustomMenuItem key={entity.iId} value={entity.sName}>
                          {entity.sName}
                        </CustomMenuItem>
                      ))}
                    </CustomSelect>
                  
                </div>
                <div className="CCNPMS2CDM">
                <Typography className="CCNPMS2CDMT1">Base Company</Typography>
                 
                    
                    <CustomSelect
                      
                      disabled={formData.iApprove === 1}
                      className="CCNCurrencySelect"
                      value={formData.sbaseCompany}
                      MenuProps={{
                        PaperProps: {
                          style: {
                            maxHeight: 200,  // Set the maximum height to 200px
                          },
                        },
                      }}
                      onChange={handleBaseCompanySelectChange}
                      displayEmpty
                      sx={{
                        borderRadius: "10px",
                        fontSize: "12px",
                        border: '1px solid #ddd', // Set the border color to light grey
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'transparent', // Set to transparent
                          borderWidth: '1px',
                          borderLeftColor: 'red', // Apply red color to the left border
                          borderLeftWidth: '3px', // Set the width of the left border
                          borderLeftRadius: '10px', // Apply border-radius to the left border
                          borderTopLeftRadius: '10px',
                          borderBottomLeftRadius: '10px',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#ddd', // Set to light grey on hover
                        },
                        // Other styles you might need
                      }}
                     
                    >
                      {baseCompany.map((company) => (
                        <CustomMenuItem key={company.iId} value={company.sName}>
                          {company.sName}
                        </CustomMenuItem>
                      ))}
                    </CustomSelect>
                  
                </div>
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">
                    Division Name
                  </Typography>
                  <input
                  disabled={formData.iApprove === 1}
                    type="text"
                    name="sDivisionName"
                    value={formData.sDivisionName}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="51"
                    // style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
                <div className="CCNPMS2CDM">
                  <Typography className="CCNPMS2CDMT1">
                  Division Code
                  </Typography>
                  <input
                  disabled={formData.iApprove === 1}
                    type="text"
                    name="sDivisionCode"
                    value={formData.sDivisionCode}
                    onChange={handleFormInputChange}
                    className="CCNPMS2CDMI1"
                    maxLength="51"
                    // style={{ borderLeft: "3px solid red" }}
                    autoComplete="new-name"
                  />
                </div>
               
            
              </div>
              { isEditPage1 && newOrAuthorize === 1 && 
              <div className="CCNPMS2">
              <div className="CCNPMS2CDM">
                <Typography className="CCNPMS2CDMT1">Status</Typography>
                 
                    
                    <CustomSelect
                      
                     
                      className="CCNCurrencySelect"
                      value={formData.iStatus}
                      MenuProps={{
                        PaperProps: {
                          style: {
                            maxHeight: 200,  // Set the maximum height to 200px
                          },
                        },
                      }}
                      onChange={handleStatusChange}
                      displayEmpty
                     disabled={formData.iStatus===3}
                     
                    >
                      {statusOptions.map((status) => (
                        <CustomMenuItem key={status.value} value={status.value}>
                          {status.label}
                        </CustomMenuItem>
                      ))}
                    </CustomSelect>
                  
                </div>
                </div>
                }
              {userAccessList.length>0 &&
              <div className="CCNPMS3D1">
                <div className="CCNPMS3D1C">
                  <Typography className="CCNPMS3D1CI1">User Access</Typography>
                  <div className="CCNPCompanySearchBoxM">
                    <div
                      style={{ borderLeft: "red 3px solid" }}
                      className="CCNPCompanySearchBoxMS"
                    >
                      {UserSearch}
                    </div>
                  </div>
                </div>
              </div>
              }
                {/*Approve PopUp  */}
            <Popover
              open={Boolean(anchorElApprove)}
              anchorEl={anchorElApprove}
              onClose={handleApproveClose}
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
                  Are you sure you want to Approve the request ?
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button
                  
                  onClick={handleApprove}
                  style={{
                    textTransform: "none",
                    backgroundColor: buttonColor1,
                    color: "white",
                  }}
                >
                  Approve
                </Button>
                <Button
                  onClick={handleApproveClose}
                  style={{
                    textTransform: "none",
                    backgroundColor: buttonColor1,
                    color: "white",
                  }}
                >
                  Cancel
                </Button>
              </DialogActions>
            </Popover>
            {/* Rejection Dialog */}
            <Dialog
              open={rejectionDialogOpen}
              onClose={handleRejectionDialogClose}
            >
              <DialogContent>
                <DialogContentText>Please enter Remarks</DialogContentText>
                <TextareaAutosize
                  margin="dense"
                  id="rejectionReason"
                  style={{
                    width: "100%",
                    minHeight: "100px",
                    maxHeight: "150px",
                    minWidth: "250px",
                    maxWidth: "250px",
                    padding: "5px",
                  }} // Set minimum height and full width
                  value={rejectionReason}
                  onChange={(e) => {
                    setRejectionReason(e.target.value);
                    setRejectionReasonError(""); // Reset error message when user starts typing
                  }}
                  maxLength={200}
                  aria-label="maximum height"
                  error={rejectionReasonError ? true : undefined}
                  // Note: TextareaAutosize does not have a helperText prop
                />
                {rejectionReason.length === 200 && (
                  <p style={{ color: "red" }}>Maximum length reached</p> // Display max length message
                )}
                {rejectionReasonError && (
                  <p style={{ color: "red" }}>{rejectionReasonError}</p>
                )}
                {/* Display error message below the textarea */}
              </DialogContent>
              <DialogActions>
                <Button
                  style={{
                    textTransform: "none",
                    backgroundColor: buttonColor1,
                    color: "white",
                  }}
                  onClick={handleRejectionDialogOk}
                >
                  OK
                </Button>
                <Button
                  style={{
                    textTransform: "none",
                    backgroundColor: buttonColor1,
                    color: "white",
                  }}
                  onClick={handleRejectionDialogClose}
                >
                  Cancel
                </Button>
              </DialogActions>
            </Dialog>
             
            </div>
          </div>
        )}
      </AppLogout>
    );
  }
  
  export default NewCompany;