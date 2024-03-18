import React, { useEffect, useState } from "react";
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
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Loader from "../Loader/Loader";
import SaveIcon from "@mui/icons-material/Save";
import { buttonColors, secondaryColorTheme } from "../../config";
import {
  PostHSE,
  crystalPrint,
  deleteSummary,
  getDetails,
  getPrev_NextDocNo,
  getProject,
} from "../../api/apiCall";
import AutoComplete from "../AutoComplete/AutoComplete";
import NoteAltIcon from "@mui/icons-material/NoteAlt";
import { Details } from "@mui/icons-material";
import Swal from "sweetalert2";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import {
  getCompany,
  getPayGroup,
  getProjectDelete,
  getProjectDetails,
  getSupervisor,
  postProject,
} from "../../api/projectApi";
import AutoComplete4 from "../AutoComplete/AutoComplete4";
import AutoComplete5 from "../AutoComplete/AutoComplete5";
import AutoComplete3 from "../AutoComplete/AutoComplete3";
import ProjectMap from "./ProjectMap";
import MapComponent from "./ProjectMap";

const buttonStyle = {
  textTransform: "none", // Set text transform to none for normal case
  color: `${secondaryColorTheme}`, // Set text color
  backgroundColor: `${buttonColors}`, // Set background color
  boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  margin: 3,
  fontSize: "12px",
  padding: "6px 10px",
};

const buttonStyle2 = {
  textTransform: "none", // Set text transform to none for normal case
  color: ` ${buttonColors}`, // Set text color
  backgroundColor: `${secondaryColorTheme}`, // Set background color
  boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  fontSize: "12px",
  margin: 3,
  padding: "6px 10px",
};

export default function ProjectDetails({ id, action }) {
  const [open, setOpen] = React.useState(false);
  const [childData, setChildData] = useState([]);
  const iUser = localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId"))
    : "";
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [payGroup, setPayGroup] = useState("");
  const [supervisor, setSupervisor] = useState("");
  const [appDate, setAppDate] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [checked, setChecked] = useState(false)
  const [status, setStatus] = useState("");
  const [client, setClient] = useState("");
  const [transId, setTransId] = useState(id);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
  const [mapLocation, setMapLocation] = useState(null);
  const locations = useLocation();
  const details = locations?.state;

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      handleOpen();
      if(id){
        const response = await getProjectDetails({ iId: transId });
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
          console.log(myObject);
          setName(myObject?.Table[0]?.sCompany);
          setCode(myObject?.Table[0]?.sCode);
          setDescription(myObject?.Table[0]?.sDescription);
          setPayGroup(
            myObject?.Table[0]?.iPayGroup
              ? {
                  sName: myObject?.Table[0]?.sPayGroup,
                  iId: myObject?.Table[0]?.iPayGroup,
                }
              : ""
          );
          setSupervisor(
            myObject?.Table[0]?.iSupervisor
              ? {
                  sName: myObject?.Table[0]?.sSupervisor,
                  iId: myObject?.Table[0]?.iSupervisor,
                }
              : ""
          );
          setAppDate(formatDate(myObject?.Table[0]?.sApplicabledate));
          setEmail(myObject?.Table[0]?.sEmail);
          setCompany(
            myObject?.Table[0]?.iCompany
              ? {
                  sName: myObject?.Table[0]?.sCompany,
                  iId: myObject?.Table[0]?.iCompany,
                }
              : ""
          );
          setStatus({ iId: myObject?.Table[0]?.iStatus });
          setClient(myObject?.Table[0]?.sClient);
          setMapLocation(myObject?.Table[0]?.Lat_Long || null);
        }
      }else{
        handleClear()
      }
     

      handleClose();
    };
    fetchData();
  }, [transId]);

  const formatDate = (inputDate) => {
    if (!inputDate) return ""; // handle empty date

    const parts = inputDate.split("-");
    if (parts.length === 3) {
      const [day, month, year] = parts;
      return `${year}-${month}-${day}`;
    } else {
      // handle invalid date format
      console.error(`Invalid date format: ${inputDate}`);
      return "";
    }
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
  const handleCheckboxChange = (event) => {
    // Update state based on checkbox status
    setChecked(event.target.checked);
  };


  const handleSave = async (e) => {
    e.preventDefault();

    const updatedData = {
      iId: transId,
      sName:name,
      sCode:code,
      sDescription:description,
      iStatus:status?.iId,
      icompany:company?.iId,
      iUser,
      iSupervisor:supervisor?.iId,
      sEmail:email,
      sApplicableDate:appDate,
      iChecked:checked,
      sClient:client,
      iPayGroup:payGroup?.iId,
      Lan_Long:`${childData}`
    };
    console.log(updatedData);
    try {
      Swal.fire({
        title: "Are you sure?",
        text: "You want to Save this!",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
      }).then(async (result) => {
        if (result.value) {
          const response = await postProject(updatedData);
          console.log(response);
          if (response?.Status === "Success") {
            Swal.fire({
              title: "Saved",
              text: "Your file has been Saved!",
              icon: "success",
              showConfirmButton: false,
              timer: 1500,
            }).then(() => {
              handleClear();
            });
          } else {
         setMessage(response?.MessageDescription)
         handleOpenAlert()
          }
        }
      });
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  const handleClear = async () => {
    handleOpen();
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setName("");
    setCode("");
    setDescription("");
    setPayGroup("");
    setSupervisor("");
    setAppDate(formattedDate);
    setEmail("");
    setCompany("");
    setStatus("");
    setClient("");
    setTransId(0);
    setMapLocation(null);
  };

  const handleChildData = (data) => {
    setChildData(data);
  };

  const handleDelete = async () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this!",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.value) {
        const response = await getProjectDelete(
          {
            iId: transId,
            iUser,
          },
          details?.sName
        );
        console.log(response);
        if (response?.Status === "Success") {
          Swal.fire({
            title: "Deleted",
            text: "Your file has been deleted!",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          });
          setSelected([]);
        } else {
          setMessage(response?.MessageDescription);
          handleOpenAlert();
        }
      }
    });
  };

  const handlePages = async (iType, iTransId) => {
    const response = await getPrev_NextDocNo({ iTransId, iType, iForm: 1 });
    if (response.Status === "Success") {
      const myObject = JSON.parse(response.ResultData);
      setTransId(myObject[0]?.iTransId);
    } else {
      setTransId(0);
    }
  };

  const handlePrint = async (id) => {
    const response = await crystalPrint({ iTransId: id, iFormtype: 1 });
    handleOpen();
    if (response.Status === "Success") {
      window.open(response?.ResultData, "_blank");
    } else {
      handleOpenAlert();
      setMessage("Can't Reach");
    }
    handleClose();
  };

  return (
    <>
      <form onSubmit={handleSave}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          padding={1}
          justifyContent="space-between"
        >
          <Box></Box>
          <Box>
            {/* Buttons */}
            <Button
              onClick={handleClear}
              variant="contained"
              startIcon={<AddIcon />}
              style={buttonStyle}
            >
              New
            </Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={<SaveIcon />}
              style={buttonStyle}
            >
              Save
            </Button>
            <Button
              disabled={transId === 0}
              onClick={handleDelete}
              variant="contained"
              startIcon={<DeleteIcon />}
              style={transId !== 0 ? buttonStyle : buttonStyle2}
            >
              Delete
            </Button>
            <Button
              onClick={() => handlePages(1, transId)}
              variant="contained"
              startIcon={<ArrowCircleLeftIcon />}
              style={buttonStyle}
            >
              Prev
            </Button>
            <Button
              onClick={() => handlePages(2, transId)}
              variant="contained"
              startIcon={<ArrowCircleRightIcon />}
              style={buttonStyle}
            >
              Next
            </Button>
            <Button
              disabled={transId === 0}
              onClick={() => handlePrint(transId)}
              variant="contained"
              startIcon={<PrintIcon />}
              style={transId !== 0 ? buttonStyle : buttonStyle2}
            >
              Print
            </Button>
            <Button
              onClick={action}
              variant="contained"
              startIcon={<CloseIcon />}
              style={buttonStyle}
            >
              Close
            </Button>
          </Box>
        </Stack>
        <MDBCard
          className="text-center"
          style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
        >
          <>
            <div>
              <Accordion defaultExpanded sx={{ padding: 0, margin: 0 }}>
                <AccordionSummary
                  sx={{ paddingBottom: 0, marginLeft: 1 }}
                  expandIcon={<ExpandMoreIcon />}
                >
                  <Typography variant="h6" component="h2">
                    Project Details
                  </Typography>
                </AccordionSummary>
                <AccordionDetails style={{ padding: 0, margin: 0 }}>
                  <MDBCardBody>
                    <MDBRow className="g-2">
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <MDBInput
                            required
                            id={`form3Example`}
                            type="text"
                            size="small"
                            autoComplete="off"
                            label="Name *"
                            maxLength={100}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            type="text"
                            size="small"
                            autoComplete="off"
                            label="Code *"
                            maxLength={100}
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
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
                            type="text"
                            autoComplete="off"
                            label="Description *"
                            maxLength={100}
                            size="small"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            labelStyle={{
                              fontSize: "15px",
                            }}
                          />
                        </div>
                      </MDBCol>
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <AutoComplete5
                            id="form6Example4"
                            value={payGroup}
                            setValue={setPayGroup}
                            apiName={getPayGroup}
                            field="PayGroup"
                          />
                        </div>
                      </MDBCol>
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <AutoComplete5
                            id="form6Example4"
                            value={supervisor}
                            setValue={setSupervisor}
                            apiName={getSupervisor}
                            field="Supervisor"
                          />
                        </div>
                      </MDBCol>
                     
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <MDBInput
                            id={`form3Example`}
                            type="date"
                            autoComplete="off"
                            label="Applicable Date *"
                            maxLength={80}
                            size="small"
                            value={appDate}
                            onChange={(e) => setAppDate(e.target.value)}
                            labelStyle={{
                              fontSize: "15px",
                            }}
                          />
                        </div>
                      </MDBCol>
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <MDBInput
                            id={`form3Example`}
                            type="email"
                            autoComplete="off"
                            label="Email *"
                            maxLength={80}
                            size="small"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            labelStyle={{
                              fontSize: "15px",
                            }}
                          />
                        </div>
                      </MDBCol>

                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <AutoComplete4
                            id="form6Example4"
                            value={company}
                            setValue={setCompany}
                            apiName={getCompany}
                            field="Company"
                          />
                        </div>
                      </MDBCol>
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <AutoComplete3
                            label="Status"
                            value={status}
                            onChangeName={setStatus}
                          />
                        </div>
                      </MDBCol>
                      <MDBCol lg="3" md="4" sm="6" xs="12">
                        <div className="mb-3">
                          <MDBInput
                            id={`form3Example`}
                            type="text"
                            autoComplete="off"
                            label="Client *"
                            maxLength={100}
                            size="small"
                            value={client}
                            onChange={(e) => setClient(e.target.value)}
                            labelStyle={{
                              fontSize: "15px",
                            }}
                          />
                        </div>
                      </MDBCol>
                      <MDBCol
                        lg="3"
                        md="4"
                        sm="6"
                        xs="12"
                        style={{
                          display: "flex",
                          justifyContent: "center", // Use camelCase for CSS properties
                        }}
                      >
                        <FormGroup>
                          <FormControlLabel  style={{ color: "gray" }}
                        
                            control={<Checkbox checked={checked} onChange={handleCheckboxChange} />}
                            label="Do you want to change email"
                          />
                        </FormGroup>
                      </MDBCol>
                    </MDBRow>
                  </MDBCardBody>
                </AccordionDetails>
              </Accordion>
            </div>
          </>
        </MDBCard>

        <Loader open={open} handleClose={handleClose} />
      </form>
      <MapComponent location={mapLocation} handleLocation={handleChildData} />
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </>
  );
}
