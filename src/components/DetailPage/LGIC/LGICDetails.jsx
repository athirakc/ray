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
  MDBTextArea,
} from "mdb-react-ui-kit";
import {
  Autocomplete,
  Box,
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import NoteAltIcon from "@mui/icons-material/NoteAlt";
import { Details } from "@mui/icons-material";
import Swal from "sweetalert2";
import { buttonColors, secondaryColorTheme } from "../../../config";
import {
  PostHSE,
  deleteSummary,
  getDetails,
  getEmployee,
  getPrev_NextDocNo,
  getProject,
  projectDetails,
} from "../../../api/apiCall";
import AutoComplete from "../../AutoComplete/AutoComplete";
import AutoComplete3 from "../../AutoComplete/AutoComplete3";
import Loader from "../../Loader/Loader";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import AutoComplete2 from "../../AutoComplete/AutoComplete2";

const buttonStyle = {
  textTransform: "none", // Set text transform to none for normal case
  color: `${secondaryColorTheme}`, // Set text color
  backgroundColor: `${buttonColors}`, // Set background color
  boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  margin: 3,
  fontSize: "12px",
  padding: "6px 10px",
};

export default function LGICDetails({ id, action, apiName }) {
  const [body, setBody] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [childData, setChildData] = useState([]);
  const iUser = Number(localStorage.getItem("userId"));
  const [type, setType] = useState(0);
  const [project, setProject] = useState();
  const [projectDes, setProjectDes] = useState();
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [client, setClient] = useState("");
  const [incharge, setInCharge] = useState("");
  const [demo, setDemo] = useState();
  const [detailsLifting, setDetailsLifting] = useState("");
  const [slNo, setSlNo] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [transId, setTransId] = useState(id);
  const [sign, setSign] = useState("");
  const [docNo, setDocNo] = useState("");
  const locations = useLocation();
  const details = locations?.state;

  const suggestionType = [
    { iId: 1, sName: "Stop Card" },
    { iId: 2, sName: "Near MIss" },
  ];
  const handleCloseImagePopup = () => {
    setIsImageModalOpen(false);
  };
  const handleImageClick = (index) => {
    setIsImageModalOpen(true);
  };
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
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
          console.log(myObject);
          setDocNo(myObject?.Header[0]?.sDocNo || "");
          setTransId(myObject?.Header[0]?.iTransId || "");
          setProject({
            sName: myObject?.Header[0]?.ProjectName,
            iId: myObject?.Header[0]?.iProject,
            sCode: myObject?.Header[0]?.ProjectCode,
          });
          setLocation(myObject?.Header[0]?.sLocation);
          setDate(formatDate(myObject?.Header[0]?.sDate));
          setInCharge({
            sName: myObject?.Header[0]?.sSiteIncharge,
            iId: myObject?.Header[0]?.iSiteIncharge,
          });
          setDetailsLifting(myObject?.Header[0]?.sDetailsOfLG);
          setSlNo(myObject?.Header[0]?.sSlNoOfLG);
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
        const response = await projectDetails({ iId: project?.iId });
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
          setClient(myObject?.Table[0]?.sClient);
        }
      } else {
        setClient("");
        setProjectDes("");
      }
    };
    fetchData();
  }, [project]);

  function convertTo24HourFormat(time12Hour) {
    const date = new Date("2000-01-01 " + time12Hour); // Set a dummy date for parsing
    const options = { hour: "numeric", minute: "numeric", hour12: false };
    const time24Hour = date.toLocaleTimeString("en-US", options);
    return time24Hour;
  }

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

  const handleSave = async (e) => {
    e.preventDefault();
    console.log(childData);
    // Map and transform childData
    const updatedChildData = childData.map((obj, index) => {
      return {
        ...obj,
        iResponsible: obj.iActionBy,
        sCloseDate: obj.sActionReq,
        iAction: obj.sObservation,
        sAction_Des: obj.iRiskLevel,
        sExtraDetails: obj.sImages,
      };
    });

    // // Create updatedData object
    // const updatedData = {
    //   DocDate: date,
    //   Project: project?.iId,
    //   ProjectDes: projectDes,
    //   Location: location,
    //   UserId: iUser,
    //   iTransId: transId,
    //   Signature: "",
    //   Body: updatedChildData,
    // };
    // // Create FormData
    // const formData = new FormData();

    // // Append JSON data to FormData
    // formData.append("data", JSON.stringify(updatedData));

    // // Append files to FormData
    // updatedChildData.forEach((obj, index) => {
    //   if (Array.isArray(obj.imageFiles)) {
    //     // If imageFiles is an array of File objects
    //     obj.imageFiles.forEach((file, fileIndex) => {
    //       formData.append(`imageFiles[${index}][${fileIndex}]`, file);
    //     });
    //   } else if (typeof obj.imageFiles === "string") {
    //     // If imageFiles is a string (image URL)
    //     formData.append(`imageFiles[${index}]`, obj.imageFiles);
    //   }
    // });

    // try {
    //   // Make the API call with FormData
    //   const response = await PostHSE(formData);
    //   if (response.Status === "Success") {
    //     handleClear;
    //   } else {
    //     Swal.fire({
    //       icon: "error",
    //       title: "Oops...",
    //       text: "Something went wrong!",
    //       confirmButtonColor: "#3085d6",
    //     });
    //   }
    // } catch (error) {
    //   console.error("Error posting data:", error);
    // }
  };

  const handleClear = async () => {
    const response = await getPrev_NextDocNo({ iTransId: 0, iType: 3 });
    if (response.Status === "Success") {
      const myObject = JSON.parse(response.ResultData);
      setDocNo(myObject[0].sDocNo);
    }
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
    setInCharge("");
    setDetailsLifting("");
    setSlNo("");
  };

  const handleChildData = (data) => {
    setChildData(data);
  };

  const handleDelete = async () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't to delete this!",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.value) {
        const response = await deleteSummary(
          {
            iTransId: transId,
            UserId: iUser,
          },
          details?.sName
        );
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
    console.log(iType, iTransId);
    const response = await getPrev_NextDocNo({ iTransId, iType, iForm: 2 });
    if (response.Status === "Success") {
      const myObject = JSON.parse(response.ResultData);
      setTransId(myObject[0]?.iTransId);
    } else {
      setTransId(0);
    }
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
            {sign ? (
              <IconButton onClick={handleImageClick} aria-label="signature">
                <NoteAltIcon
                  style={{
                    textTransform: "none", // Set text transform to none for normal case
                    color: `${buttonColors}`, // Set text color
                    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
                    margin: 3,
                  }}
                />
              </IconButton>
            ) : null}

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
              onClick={handleDelete}
              variant="contained"
              startIcon={<DeleteIcon />}
              style={buttonStyle}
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
              variant="contained"
              startIcon={<PrintIcon />}
              style={buttonStyle}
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
          className="text-center "
          style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
        >
          <MDBCardBody style={{ paddingBottom: 0 }}>
            <MDBRow>
              <MDBCol lg="3" md="4" sm="6" xs="12">
                <div className="mb-3">
                  <MDBInput
                    required
                    id={`form3Example`}
                    type="text"
                    size="small"
                    label="Document Number"
                    value={docNo}
                    onChange={(e) => setDocNo(e.target.value)}
                    labelStyle={{
                      fontSize: "15px",
                    }}
                  />
                </div>
              </MDBCol>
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
                    id={`form3Example`}
                    type="text"
                    size="small"
                    label="Project Details"
                    value={projectDes}
                    onChange={(e) => setProjectDes(e.target.value)}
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
                    label="Location"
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
                    label="Date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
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
                    label="Client"
                    readOnly
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    labelStyle={{
                      fontSize: "15px",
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
                    type="text"
                    size="small"
                    label="Detail of Lifting Gear"
                    value={detailsLifting}
                    onChange={(e) => setDetailsLifting(e.target.value)}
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
                    label="Sl.No of Lifting Gear"
                    value={slNo}
                    onChange={(e) => setSlNo(e.target.value)}
                    labelStyle={{
                      fontSize: "15px",
                    }}
                  />
                </div>
              </MDBCol>
            </MDBRow>
          </MDBCardBody>
        </MDBCard>

        <Loader open={open} handleClose={handleClose} />
      </form>
    </>
  );
}
