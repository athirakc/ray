import React, { useEffect, useState } from "react";
import {
  MDBInput,
  MDBCol,
  MDBRow,
  MDBCard,
  MDBCardBody,
  MDBTextArea,
} from "mdb-react-ui-kit";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  styled,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import NoteAltIcon from "@mui/icons-material/NoteAlt";
import Swal from "sweetalert2";
import { buttonColors, secondaryColorTheme } from "../../../config";
import {
  crystalPrint,
  crystalPrint_Mob,
  deleteSummary,
  getDetails,
  getEmployee,
  getFormData,
  getPrev_NextDocNo,
  getProject,
  postAccommodation,
  projectDetails,
} from "../../../api/apiCall";
import AutoComplete from "../../AutoComplete/AutoComplete";
import Loader from "../../Loader/Loader";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import AutoComplete2 from "../../AutoComplete/AutoComplete2";
import ImageModal from "../ImageViewer";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";
import AccommodationTable from "./AccommodationTable";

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

const readOnlyStyle = {
  cursor: "text",
  color: "inherit",
  backgroundColor: "transparent",
  border: "none",
  borderBottom: "1px solid #ced4da",
};

const tableNames = [
    "Sleeping Accommodation",
    "Kitchen and Cooking Facilities",
    "Dining Hall",
    "Food Store",
    "Food Handlers & Personal Hygiene",
    "Sanitary Facilities",
    "Waste Disposal",
    "Pest Control",
    "Water",
    "General"
  ]

export default function AccommodationDetails({ id, action, apiName, actions }) {
 
  
  const [bodies, setBodies] = useState(Array(10).fill(0));
  const [open, setOpen] = React.useState(false);
  const [childData, setChildData] = useState([]);
  const iUser = localStorage.getItem("userId")? Number(localStorage.getItem("userId")) : ""
  const [type, setType] = useState(0);
  const [project, setProject] = useState();
  const [projectDes, setProjectDes] = useState();
  const [location, setLocation] = useState("");
  const [client, setClient] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [incharge, setInCharge] = useState("");
  const [demo, setDemo] = useState();
  const [isImageModalOpenSign, setIsImageModalOpenSign] = useState(false);
  const [transId, setTransId] = useState(id);
  const [sign, setSign] = useState("");
  const [docNo, setDocNo] = useState("");
  const [general, setGeneral] = useState("");
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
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
      if (transId !== 0 && apiName) {
        const response = await getDetails({ iTransId: transId }, apiName);
        if (response?.Status === "Success") {
          const myObject = JSON.parse(response?.ResultData);

        const updatedBodies = Array(10).fill([]);
        for (let i = 1; i <= 10; i++) {
          updatedBodies[i - 1] = myObject?.Body?.filter((item) => item.iType === i);
        }
        setBodies(updatedBodies);
        
          setDocNo(myObject?.Header[0]?.sDocNo || "");
          setTransId(myObject?.Header[0]?.iTransId || "");
          setProject({
            sName: myObject?.Header[0]?.sProjectName,
            iId: myObject?.Header[0]?.iProject,
            sCode: myObject?.Header[0]?.ProjectCode,
          });
          setLocation(myObject?.Header[0]?.sLocation);
          setDate(formatDate(myObject?.Header[0]?.sDate));
          setTime(convertTo24HourFormat(myObject?.Header[0]?.sTime) || "");
          setInCharge({
            sName: myObject?.Header[0]?.sSiteIncharge,
            iId: myObject?.Header[0]?.iSiteIncharge,
          });
          setGeneral(myObject?.Header[0]?.sGeneralComments);
          setSign(
            `${myObject?.Header[0]?.SignaturePath}${myObject?.Header[0]?.sSignature}` ||
              ""
          );
        }
      } else {
        handleClear();
      }
      handleClose();
    };
    fetchData();
  }, [transId]);

  useEffect(() => {
    const fetchData = async () => {
      if (project?.iId) {
        handleOpen();
        const response = await projectDetails({ iId: project?.iId });
        if (response?.Status === "Success") {
          const myObject = JSON.parse(response?.ResultData);
          setClient(myObject?.Table[0]?.sClient);
        }
        handleClose();
      } else {
        setClient("");
        setProjectDes("");
      }
    };
    fetchData();
  }, [project]);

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

  function convertTo24HourFormat(time12Hour) {
    const date = new Date("2000-01-01 " + time12Hour); // Set a dummy date for parsing
    const options = { hour: "numeric", minute: "numeric", hour12: false };
    const time24Hour = date.toLocaleTimeString("en-US", options);
    return time24Hour;
  }

  const handleCloseAlert = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setWarning(false);
  };

  const handleOpenAlert = () => {
    setWarning(true);
  };


  const handleSave = async (e) => {
    e.preventDefault();

    const updatedChildData = childData.flatMap((tableData) =>
        tableData.map((obj) => ({
          SlNo: obj.iSiNo,
          Items: obj.iItems,
          Compliance: obj.iCompliance,
          Remarks: obj.sRemarks,
        }))
      );
    const hasComplianceZero = updatedChildData.some(
      (item) => item.Compliance === 0
    );
    if (hasComplianceZero) {
      handleOpenAlert();
      setMessage(`Ensure complete compliance`);
      return;
    }

    let fileSign;
    if (sign) {
      const urlObject = new URL(sign);
      fileSign = urlObject.pathname.split("/").pop();
    } else {
      fileSign = "";
    }
    // // Create updatedData object
    const updatedData = {
      iTransId: transId,
      DocDate: date,
      Time:time,
      Project: project?.iId,
      ProjectDes: projectDes,
      Location: location,
      Client: client,
      SiteIncharge: incharge?.iId,
      GeneralComments: general,
      UserId: iUser,
      Signature: fileSign,
      Body: updatedChildData,
    };



    // // Create FormData
    const formData = new FormData();

    formData.append("data", JSON.stringify(updatedData));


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
          handleOpen();
          const response = await postAccommodation(formData);
          handleClose();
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
            Swal.fire({
              icon: "error",
              title: `${response?.Status}`,
              text: `${response?.MessageDescription}`,
              confirmButtonColor: "#3085d6",
            });
          }
        }
      });
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  const handleClear = async () => {
    handleOpen();
    const response = await getPrev_NextDocNo({
      iTransId: 0,
      iType: 3,
      iForm: 14,
      iUser
    });

    if (response?.Status === "Success") {
        const myObject = JSON.parse(response?.ResultData);
        setDocNo(myObject[0]?.sDocNo);
      }
    

    const updatedBodies = await Promise.all(
        tableNames.map(async (_, i) => {
          const response = await getFormData({ FormId: 14, iType: i + 1 });
          if (response?.Status === "Success") {
            return JSON.parse(response?.ResultData);
          }
          return 0;
        })
      );

      setBodies(updatedBodies);

    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    const hours = String(currentDate.getHours()).padStart(2, "0");
    const minutes = String(currentDate.getMinutes()).padStart(2, "0");
    const currentTime = `${hours}:${minutes}`;
    setTransId(0);
    setProject("");
    setLocation("");
    setDate(formattedDate);
    setTime(currentTime);
    setClient("")
    setInCharge("");
    setGeneral("");
    setSign("");
    handleClose();
  };

const handleChildData = (data, type) => {
    setChildData((prevData) => {
      const newData = [...prevData];
      newData[type - 1] = data;  // Update based on type (assuming type starts from 1)
      return newData;
    });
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
        handleOpen();
        const response = await deleteSummary(
          {
            iTransId: transId,
            UserId: iUser,
          },
          details?.sName
        );
        handleClose();
        if (response?.Status === "Success") {
          Swal.fire({
            title: "Deleted",
            text: "Your file has been deleted!",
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
      }
    });
  };

  const handlePages = async (iType, iTransId) => {
    handleOpen();
    const response = await getPrev_NextDocNo({ iTransId, iType, iForm: 14, iUser });
    if (response?.Status === "Success") {
      const myObject = JSON.parse(response?.ResultData);
      setTransId(myObject[0]?.iTransId);
    } else {
      setTransId(0);
    }
    handleClose();
  };



  const handleImageClickSign = (index) => {
    setIsImageModalOpenSign(true);
  };

  const handleCloseImagePopupSign = () => {
    setIsImageModalOpenSign(false);
  };

  const handlePrint = async (id) => {
    handleOpen();
    const response = await crystalPrint({ iTransId: id, iFormtype: 14 });
    handleClose();
    if (response?.Status === "Success") {
      window.open(response?.ResultData, "_blank");
    } else {
      handleOpenAlert();
      setMessage("Can't Reach");
    }
  };

  const renderButton = (actionId, label, onClick, icon, disabled = false,type, style = buttonStyle) => {
    return actions.some(action => action.iActionId === actionId) ? (
      <Button
        onClick={onClick}
        type={type}
        variant="contained"
        disabled={disabled}
        startIcon={icon}
        style={disabled ? buttonStyle2 : style}
      >
        {label}
      </Button>
    ) : null;
  };


  return (
    <>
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
                color: `${buttonColors}`,
                margin: 3,
              }}
              variant="h6"
              component="h2"
            >
              {details?.sScreen}
            </Typography>
          </Box>
          <Box>
          
            { renderButton(2, "New", handleClear, <AddIcon />)}
      {renderButton(8, "Save",null, <SaveIcon />,null, "submit"  )}
      {renderButton(4, "Delete", handleDelete, <DeleteIcon />, transId === 0 )}
      {renderButton(9, "Prev",()=>handlePages(1, transId), <ArrowCircleLeftIcon />,  )}
      {renderButton(10, "Next", ()=>handlePages(2, transId), <ArrowCircleRightIcon />, )}
      {renderButton(11, "Print", ()=>handlePrint(transId), <PrintIcon />, transId === 0)}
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
          className="text-center "
          style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
        >
          <Accordion defaultExpanded sx={{ padding: 0, margin: 0 }}>
            <AccordionSummary
              sx={{ paddingBottom: 0, marginLeft: 1 }}
              expandIcon={<ExpandMoreIcon />}
            >
              <MDBCol lg="3" md="4" sm="6" xs="12">
                <div>
                  <MDBInput
                    required
                    id={`form3Example`}
                    type="text"
                    size="small"
                    autoComplete="off"
                    label="Document Number"
                    value={docNo}
                    onChange={(e) => setDocNo(e.target.value)}
                    labelStyle={{
                      fontSize: "15px",
                    }}
                    readonly
                    style={readOnlyStyle}
                  />
                </div>
              </MDBCol>
              {sign ? (
                <IconButton
                  onClick={handleImageClickSign}
                  aria-label="signature"
                >
                  <NoteAltIcon
                    style={{
                      textTransform: "none",
                      color: `${secondaryColorTheme}`,
                    }}
                  />
                </IconButton>
              ) : null}
            </AccordionSummary>
            <AccordionDetails style={{ padding: 0, margin: 0 }}>
              <MDBCardBody style={{ paddingBottom: 0 }}>
                <MDBRow>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <AutoComplete
                        apiName={getProject}
                        value={project}
                        onChangeName={setProject}
                        onChangeDes={setProjectDes}
                      />
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <MDBInput
                        required
                        readOnly
                        id={`form3Example`}
                        type="text"
                        autoComplete="off"
                        size="small"
                        label="Project Details *"
                        value={projectDes}
                        onChange={(e) => setProjectDes(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        style={{
                            cursor: "text",
                            color: "inherit",
                            backgroundColor: "transparent",
                            border: "none",
                            borderBottom: "1px solid #ced4da",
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
                        label="Location *"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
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
                        autoComplete="off"
                        label="Date *"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        onKeyDown={(e) => e.preventDefault()}
                        onClick={(e) => e.target.showPicker?.()} // This line is for modern browsers
                        onFocus={(e) => e.target.showPicker?.()}
                      />
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <MDBInput
                        id={`form3Example`}
                        type="text"
                        size="small"
                        autoComplete="off"
                        label="Client"
                        readOnly
                        value={client}
                        onChange={(e) => setClient(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        style={{
                          cursor: "text",
                          color: "inherit",
                          backgroundColor: "transparent",
                          border: "none",
                          borderBottom: "1px solid #ced4da",
                        }}
                      />
                    </div>
                  </MDBCol>

                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <AutoComplete2
                        required
                        id="form6Example4"
                        value={incharge}
                        setValue={setInCharge}
                        apiName={getEmployee}
                        setValue2={setDemo}
                        field="Site Incharge"
                      />
                    </div>
                  </MDBCol>
                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <MDBInput
                        required
                        id={`form3Example`}
                        type="time"
                        size="small"
                        autoComplete="off"
                        label="Time *"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                      />
                    </div>
                  </MDBCol>

                  <MDBCol lg="3" md="4" sm="6" xs="12">
                    <div className="mb-3">
                      <MDBTextArea
                        required
                        id={`form3Example`}
                        type="text"
                        size="small"
                        autoComplete="off"
                        rows={2}
                        label="General Comments *"
                        value={general}
                        onChange={(e) => setGeneral(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        maxLength={1200}
                      />
                    </div>
                  </MDBCol>
                </MDBRow>
              </MDBCardBody>
            </AccordionDetails>
          </Accordion>
        </MDBCard>
        

<>
      {bodies.map((bodyData, index) => (
        <AccommodationTable
          key={index}
          data={bodyData}
          handleChildData={handleChildData}
          name={tableNames[index]}
        />
      ))}
    </>
        <Loader open={open} handleClose={handleClose} />
      </form>
      <ImageModal
        isOpen={isImageModalOpenSign}
        imageUrl={sign}
        handleCloseImagePopup={handleCloseImagePopupSign}
      />
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </>
  );
}

