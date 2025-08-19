import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useLocation } from "react-router-dom";
import {
  TextField,
  Grid,
  MenuItem,
  Typography,
  Button,
  IconButton,
  Stack,
  Paper,
  Box,
  AccordionSummary,
  Accordion,
  AccordionDetails,
  Tooltip,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import {
  crystalPrint,
  getPrev_NextDocNo,
  getProject,
} from "../../../../api/apiCall";
import ImageModal from "../../../../components/ImageModal/ImageViewer";
import Swal from "sweetalert2";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { buttonColors, secondaryColorTheme } from "../../../../config";
import {
  getIncidentDetails,
  getProjects,
  deleteIncident,
  PostIncident,
} from "../../../../api/formApi";
import UploadIcon from "@mui/icons-material/CloudUpload";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import { toast } from "react-toastify";
import IncidentFormTable from "./IncidentFormTable";
import Loader from "../../../../components/Loader/Loader";
import ErrorMessage from "../../../../components/ErrorMessage/ErrorMessage";
import AutoComplete3 from "../../../../components/AutoComplete/AutoComplete3";
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCol,
  MDBInput,
  MDBRow,
  MDBTextArea,
} from "mdb-react-ui-kit";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AutoComplete from "../../../../components/AutoComplete/AutoComplete";
import styled from "styled-components";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const IncidentFormDetails = ({ action, actions, iTransId, screenName }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState(0);
  const iUser = localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId"))
    : "";
  const [confirm, setConfirm] = useState(1);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [docNo, setDocNo] = useState("");
  const [transId, setTransId] = useState(iTransId);
  const details = location?.state;
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [date, setDate] = useState("");
  const [childData, setChildData] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState([]);
  const [warning, setWarning] = useState(false);
  const [narration, setNarration] = useState("");
  const [project, setProject] = useState("");
  const [setLocation] = useState("");
  const [time, setTime] = useState("");
  const [incidentType, setIncidentType] = useState("");
  const [severityRate, setSeverityRate] = useState("");
  const [potentialRate, setPotentialRate] = useState("");
  const [description, setDescription] = useState("");
  const [damage, setDamage] = useState("");
  const [injuredCount, setInjuredCount] = useState("");
  const [injuredName, setInjuredNames] = useState("");
  const [immediateCause, setImmediateCause] = useState("");
  const [underlyingCause, setUnderlyingCause] = useState("");
  const [type, setType] = useState(0);

  const [status, setStatus] = useState(1);

  const HtmlTooltip = styled((props) => (
    <Tooltip {...props} classes={{ popper: props.className }} />
  ))({
    tooltip: {
      backgroundColor: "#f5f5f9",
      maxWidth: "auto",
    },
  });

  const [formData, setFormData] = useState({
    iTransId: "",
    documentNumber: "",
    project: "",
    locationOfIncident: "",
    incidentDate: null,
    time: dayjs().format("HH:mm"),
    incidentType: "",
    severityRate: "",
    potentialRate: "",
    descriptionOfIncident: "",
    descriptionOfDamage: "",
    numberOfPersonsInjured: "",
    namesOfInjured: "",
    immediateCauses: "",
    underlyingCauses: "",
    imageFile: "",
    imagePath: "",
  });

  const [tableData, setTableData] = useState([]);
  const [originalData, setOriginalData] = useState(null);

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");

  const handleGenerateDocNo = async () => {
    const payload = {
      iTransId: 0,
      iType: 3,
      iForm: 2,
      iUser: 132, 
    };

    try {
      const res = await getPrev_NextDocNo(payload);
      console.log(res);
      const parsed = JSON.parse(res?.ResultData || "[]");

      if (parsed.length > 0) {
        const docNo = parsed[0]?.sDocNo || "";
        setFormData((prev) => ({
          ...prev,
          documentNumber: docNo,
        }));
      }
    } catch (err) {
      console.error("Error generating doc no", err);
    }
  };

  const handleImageClick = (index, types) => {
    setType(types);
    setSelectedImageIndex(index);
    setIsImageModalOpen(true);
  };

  const handleCloseImagePopup = () => {
    setSelectedImageIndex(null);
    setIsImageModalOpen(false);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  useEffect(() => {
    const fetchProjectsAndInitialize = async () => {
      handleOpen();

      try {
        const projectList = await getProjects();
        setProjects(projectList); 

        if (!transId) {
          const response = await getPrev_NextDocNo({
            iTransId: 0,
            iType: 3,
            iForm: 1,
            iUser,
          });

          if (response?.Status === "Success") {
            const myObject = JSON.parse(response.ResultData);
            const newDocNo = myObject[0]?.sDocNo;

            const currentDate = new Date();
            const formattedDate = dayjs(currentDate);

            setFormData({
              iTransId: 0,
              documentNumber: newDocNo,
              project: "",
              locationOfIncident: "",
              incidentDate: formattedDate,
              time: dayjs().format("HH:mm"),
              incidentType: "",
              severityRate: "",
              potentialRate: "",
              descriptionOfIncident: "",
              descriptionOfDamage: "",
              numberOfPersonsInjured: "",
              namesOfInjured: "",
              immediateCauses: "",
              underlyingCauses: "",
              imageFile: "",
              imagePath: "",
            });

            setTableData([]);
          } else {
            toast.error("Failed to generate new document number");
          }
        } else {
          const res = await getIncidentDetails(
            { iTransId: transId },
            screenName
          );
          console.log("Incident API response:", res);
          const parsed = JSON.parse(res?.ResultData || "{}");
          const header = parsed.Header?.[0];
          const body = parsed.Body || [];
          console.log("head", header);
          console.log("Date fields:", { Date: header.Date, dDate: header.dDate });
          console.log("body", body);
          if (body.length > 0) {
            console.log("First body item fields:", Object.keys(body[0]));
            console.log("First body item:", body[0]);
          }

          if (header) {
            setIncidentType({ iId: header.iIncidentType });
            setSeverityRate({ iId: header.iSeverity_Rate });
            setPotentialRate({ iId: header.iPotential_Rate });
            const matchedProject = projectList.find(
              (p) => p.iId === header.iProject
            );

            setProject(matchedProject || null);
            console.log("API Time value:", header.Time);
            console.log("All header fields:", Object.keys(header));
            console.log("Full header:", header);
            setFormData({
              iTransId: header.iTransId,
              documentNumber: header.sDocNo,
              project: header.iProject,
              locationOfIncident: header.sLocation,
              incidentDate: dayjs(header.Date, "DD-MM-YYYY"),
              time: header.sTime || "00:00",
              incidentType: header.iIncidentType,
              severityRate: header.iSeverity_Rate,
              potentialRate: header.iPotential_Rate,
              descriptionOfIncident: header.sDes_incident,
              descriptionOfDamage: header.sDes_Damage,
              numberOfPersonsInjured: header.iInjured_Person,
              namesOfInjured: header.sDetails_Persons,
              immediateCauses: header.sImmediateCauses,
              underlyingCauses: header.sUnderlyingCauses,
              imageFile: header.sImage,
              imagePath: header.sPath,
            });

            const transformedBody = body.map((item, index) => ({
              iSlNo: index + 1,
              sCloseDate: item.CloseDate,
              sActionBy_Code: item.ResponsibleCode,
              sResponsible: item.Responsible,
              sResponsibleCode: item.ResponsibleCode,
              sAction_Des: item.sAction_Des,
              iAction: item.iAction,
              iResponsible: item.iResponsible
            }));
            console.log("Transformed body:", transformedBody);
            setTableData(transformedBody);
            
            // Store original data for change detection
            setOriginalData({
              formData: {
                iTransId: header.iTransId,
                documentNumber: header.sDocNo,
                project: header.iProject,
                locationOfIncident: header.sLocation,
                incidentDate: dayjs(header.Date, "DD-MM-YYYY"),
                time: header.sTime || "00:00",
                incidentType: header.iIncidentType,
                severityRate: header.iSeverity_Rate,
                potentialRate: header.iPotential_Rate,
                descriptionOfIncident: header.sDes_incident,
                descriptionOfDamage: header.sDes_Damage,
                numberOfPersonsInjured: header.iInjured_Person,
                namesOfInjured: header.sDetails_Persons,
                immediateCauses: header.sImmediateCauses,
                underlyingCauses: header.sUnderlyingCauses,
                imageFile: header.sImage,
                imagePath: header.sPath,
              },
              project: matchedProject,
              incidentType: { iId: header.iIncidentType },
              severityRate: { iId: header.iSeverity_Rate },
              potentialRate: { iId: header.iPotential_Rate },
              tableData: transformedBody
            });
          }
        }
      } catch (err) {
        console.error("Error initializing form:", err);
        toast.error("Something went wrong during initialization");
      } finally {
        handleClose();
      }
    };

    console.log("iTransId in useEffect:", iTransId);

    fetchProjectsAndInitialize();
  }, [iTransId, iUser, transId]);

  const buttonStyle = {
    textTransform: "none", 
    color: `${secondaryColorTheme}`, 
    backgroundColor: `${buttonColors}`, 
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
    margin: 3,
    fontSize: "12px",
    padding: "6px 10px",
  };
  const buttonStyle2 = {
    textTransform: "none", 
    color: ` ${buttonColors}`, 
    backgroundColor: `${secondaryColorTheme}`, 
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
    fontSize: "12px",
    margin: 3,
    padding: "6px 10px",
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

  const handleSave = async (e) => {
    e.preventDefault();

    const emptyFields = [];
    console.log("childData before save:", childData);
    console.log("tableData:", tableData);
    
    // Check if it's a new form (no iTransId) and has no table data
    if (!formData.iTransId && !childData.length) {
      emptyFields.push("Add at least one action in table");
    }
    
    console.log(" Child data: ", childData);

    if (emptyFields.length > 0) {
      handleOpenAlert();
      setMessage(` ${emptyFields.join(", ")}.`);
      return;
    }

    // Check if editing existing data without changes
    if (originalData && formData.iTransId) {
      const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(originalData.formData) ||
                            JSON.stringify(project) !== JSON.stringify(originalData.project) ||
                            JSON.stringify(incidentType) !== JSON.stringify(originalData.incidentType) ||
                            JSON.stringify(severityRate) !== JSON.stringify(originalData.severityRate) ||
                            JSON.stringify(potentialRate) !== JSON.stringify(originalData.potentialRate);
      
      const hasTableChanges = JSON.stringify(childData) !== JSON.stringify(originalData.tableData);
      
      if (!hasFormChanges && !hasTableChanges && !selectedFiles.length) {
        Swal.fire({
          // title: "No Changes",
          text: "add atleast one action in table",
          icon: "info",
          confirmButtonColor: "#3085d6",
        });
        return;
      }
    }

    let fileNames = "";
    if (selectedImage?.length) {
      fileNames = selectedImage
        .map((url) => url.substring(url.lastIndexOf("/") + 1))
        .join(";");
    }

    const newImageEntries = [];
    const newImageNames = [];

    if (selectedFiles?.length) {
      selectedFiles.forEach((file) => {
        const originalName = file?.file?.name;
        if (!originalName) return;

        const extension = originalName.split(".").pop();
        const shortName = `${Date.now()}_${Math.random()
          .toString(36)
          .substring(2, 8)}.${extension}`;

        newImageEntries.push({ file, shortName });
        newImageNames.push(shortName);
      });
    }

    const allImageNames = [
      ...(fileNames ? fileNames.split(";") : []),
      ...newImageNames,
    ].join(";");

    const updatedChildData = childData?.map((obj) => ({
      iResponsible: obj.iResponsible,
      sCloseDate: obj.sCloseDate,
      iAction: obj.iAction?.iId || obj.iAction,
      sAction_Des: obj.sAction_Des || "",
      sExtraDetails: obj.sExtraDetails || "",
    }));

    console.log("form", formData);

    const updatedData = {
      iTransId: formData.iTransId || 0,
      Project: project?.iId || "",
      Location: formData.locationOfIncident || "",
      Date: dayjs(formData.incidentDate).format("YYYY-MM-DD"),
      Time: formData.time || "",
      IncidentType: incidentType?.iId || "",
      Severity_Rate: severityRate?.iId || "",
      Potential_Rate: potentialRate?.iId || "",
      IncidentDescription: formData.descriptionOfIncident || "",
      DamageDescription: formData.descriptionOfDamage || "",
      No_Injured_Person: formData.numberOfPersonsInjured || "",
      DetailsOfPersons: formData.namesOfInjured || "",
      ImmediateCauses: formData.immediateCauses || "",
      UnderlyingCauses: formData.underlyingCauses || "",
      UserId: iUser,
      Images: allImageNames,
      sPath: "", 
      Others: "", 
      Body: updatedChildData,
    };

    const formDataToSend = new FormData();
    formDataToSend.append("data", JSON.stringify(updatedData));

    newImageEntries.forEach(({ file, shortName }, index) => {
      formDataToSend.append(`imageFiles[${index}]`, file.file, shortName);
    });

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
          const response = await PostIncident(formDataToSend);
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
              title: "Oops...",
              text: response.MessageDescription || "Save failed",
              confirmButtonColor: "#3085d6",
            });
          }
        }
      });
    } catch (error) {
      console.error("Error posting data:", error);
      toast.error("Something went wrong during saving");
    }
  };

  const handleFileChange = (e) => {
    const filesArray = Array.from(e.target.files);

    const formattedFiles = filesArray.map((file) => {
      const isImage = file.type.startsWith("image/");
      return {
        file,
        type: isImage ? "image" : "doc",
      };
    });

    setSelectedFiles((prevFiles) => {
      const newFiles = [...prevFiles, ...formattedFiles];

      const uniqueFiles = newFiles.filter(
        (file, index, self) =>
          index === self.findIndex((f) => f.file.name === file.file.name)
      );

      return uniqueFiles;
    });

    e.target.value = null;
  };

  const handleRemoveImage = () => {
    setSelectedFiles([]);
    setFormData((prev) => ({
      ...prev,
      imageFile: "",
    }));
  };

  const handleClear = async () => {
    try {
      handleOpen();

      const response = await getPrev_NextDocNo({
        iTransId: 0,
        iType: 3,
        iForm: 1,
        iUser,
      });

      if (response?.Status === "Success") {
        const myObject = JSON.parse(response.ResultData);
        const newDocNo = myObject[0].sDocNo;

        const currentDate = new Date();
        const formattedDate = dayjs(currentDate);

        setFormData({
          iTransId: 0,
          documentNumber: newDocNo,
          project: "",
          locationOfIncident: "",
          incidentDate: formattedDate,
          time: dayjs().format("HH:mm"),
          incidentType: "",
          severityRate: "",
          potentialRate: "",
          descriptionOfIncident: "",
          descriptionOfDamage: "",
          numberOfPersonsInjured: "",
          namesOfInjured: "",
          immediateCauses: "",
          underlyingCauses: "",
          imageFile: "",
          imagePath: "",
        });

        setProject("");
        setIncidentType("");
        setSeverityRate("");
        setPotentialRate("");
        setDescription("");
        setDamage("");
        setInjuredCount("");
        setInjuredNames("");
        setImmediateCause("");
        setUnderlyingCause("");
        setChildData([]);
        setBody((prevBody) => (prevBody === -1 ? 0 : -1));
        setNarration("");
        setTransId(0);
        setSelectedFiles([]);
        setSelectedImage([]);
        setTableData([]); 
        
      } else {
        toast.error("Failed to generate new document number");
      }
    } catch (err) {
      console.error("Clear error:", err);
      toast.error("Something went wrong while resetting the form");
    } finally {
      handleClose();
    }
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
        const response = await deleteIncident(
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
    const response = await getPrev_NextDocNo({
      iTransId,
      iType,
      iForm: 2,
      iUser,
    });
    if (response.Status === "Success") {
      const myObject = JSON.parse(response.ResultData);
      setTransId(myObject[0]?.iTransId);
    } else {
      setTransId(0);
    }
  };

  const handlePrint = async (id) => {
    const response = await crystalPrint({ iTransId: id, iFormtype: 2 });
    handleOpen();
    if (response.Status === "Success") {
      window.open(response?.ResultData, "_blank");
    } else {
      handleOpenAlert();
      setMessage("Can't Reach");
    }
    handleClose();
  };

  const renderButton = (
    actionId,
    label,
    onClick,
    icon,
    disabled = false,
    type,
    style = buttonStyle
  ) => {
    return actions.some((action) => action.iActionId === actionId) ? (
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

  const handleConfirm = () => {
    setConfirm(0);
  };

  return (
    <form onSubmit={handleSave}>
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
            variant="h6"
            component="h2"
          >
            {details?.sScreen}
          </Typography>
        </Box>
        <Box>
          {renderButton(2, "New", handleClear, <AddIcon />)}
          {renderButton(
            8,
            "Submit",
            handleConfirm,
            <FactCheckIcon />,
            status == 0,
            "submit"
          )}
          {renderButton(
            15,
            "Draft",
            null,
            <SaveIcon />,
            status !== 0,
            "submit"
          )}
          {renderButton(
            4,
            "Delete",
            handleDelete,
            <DeleteIcon />,
            transId === 0
          )}
          {renderButton(
            9,
            "Prev",
            () => handlePages(1, transId),
            <ArrowCircleLeftIcon />
          )}
          {renderButton(
            10,
            "Next",
            () => handlePages(2, transId),
            <ArrowCircleRightIcon />
          )}
          {renderButton(11, "Print", () => handlePrint(transId), <PrintIcon />)}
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

      <MDBCard style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)" }}>
        <MDBCardBody>
          <AccordionSummary
            sx={{ paddingBottom: 0, marginLeft: 1 }}
            expandIcon={<ExpandMoreIcon />}
          >
            <MDBCol lg="3" md="4" sm="6" xs="12">
              <div style={{ display: "flex", alignItems: "center" }}>
                <MDBInput
                  required
                  id={`form3Example`}
                  type="text"
                  autoComplete="off"
                  label="Document Number"
                  value={formData.documentNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      documentNumber: e.target.value,
                    }))
                  }
                  labelStyle={{
                    fontSize: "15px",
                  }}
                  readOnly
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
          </AccordionSummary>

          <Typography variant="subtitle2" gutterBottom>
            Report Originated By:
          </Typography>
          <MDBRow className="g-3">
            <MDBCol lg="4" md="6">
              <div className="mb-3">
                <AutoComplete
                  apiName={getProject}
                  value={project}
                  onChangeName={setProject}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      project: e.target.value,
                    }))
                  }
                />
              </div>
            </MDBCol>
            <MDBCol lg="4" md="6">
              <MDBInput
                label="Location of Incident"
                value={formData.locationOfIncident}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    locationOfIncident: e.target.value,
                  })
                }
                
              />
            </MDBCol>
            <MDBCol lg="4" md="6">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Date"
                  value={formData.incidentDate}
                  onChange={(newDate) =>
                    setFormData((prev) => ({ ...prev, incidentDate: newDate }))
                  }
                  slotProps={{ textField: { fullWidth: true, size: "small" } }}
                />
              </LocalizationProvider>
            </MDBCol>

            <MDBCol lg="4" md="6">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  label="Time of Incident"
                  ampm
                  value={
                    formData.time
                      ? dayjs(`2000-01-01T${formData.time}`)
                      : null
                  }
                  onChange={(newTime) =>
                    setFormData((prev) => ({
                      ...prev,
                      time: newTime ? dayjs(newTime).format("HH:mm") : "00:00",
                    }))
                  }
                  slotProps={{ textField: { fullWidth: true, size: "small" } }}
                />
              </LocalizationProvider>
            </MDBCol>
            <MDBCol lg="4" md="6">
              <AutoComplete3
                label="Incident Type"
                value={incidentType}
                onChangeName={setIncidentType}
              />
            </MDBCol>

            <MDBCol lg="2" md="6">
              <AutoComplete3
                label="Severity rate"
                value={severityRate}
                onChangeName={setSeverityRate}
              />
            </MDBCol>
            <MDBCol lg="2" md="6">
              <AutoComplete3
                label="Potential rate"
                value={potentialRate}
                onChangeName={setPotentialRate}
              />
            </MDBCol>
          </MDBRow>
          <Typography variant="subtitle2" className="mt-3" gutterBottom>
            Details:
          </Typography>

          <MDBRow className="g-3">
            <MDBCol lg="4">
              <MDBTextArea
                label="Description of Incident"
                value={formData.descriptionOfIncident}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    descriptionOfIncident: e.target.value,
                  })
                }
              />
            </MDBCol>

            <MDBCol lg="4">
              <MDBTextArea
                label="Description of Damage"
                value={formData.descriptionOfDamage}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    descriptionOfDamage: e.target.value,
                  })
                }
              />
            </MDBCol>

            <MDBCol lg="4">
              <MDBInput
                type="number"
                label="Number of person injured"
                value={formData.numberOfPersonsInjured}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    numberOfPersonsInjured: e.target.value,
                  })
                }
              />
            </MDBCol>

            <MDBCol size="4">
              <MDBTextArea
                label="Names of injured people and details of injuries"
                value={formData.namesOfInjured}
                onChange={(e) =>
                  setFormData({ ...formData, namesOfInjured: e.target.value })
                }
              />
            </MDBCol>
          </MDBRow>

          <Typography variant="subtitle2" className="mt-3" gutterBottom>
            The following for low potential incidents:
          </Typography>

          <MDBRow className="g-3">
            <MDBCol md="6">
              <MDBInput
                label="Immediate Causes"
                value={formData.immediateCauses}
                onChange={(e) =>
                  setFormData({ ...formData, immediateCauses: e.target.value })
                }
              />
            </MDBCol>
            <MDBCol md="6">
              <MDBInput
                label="Underlying Causes"
                value={formData.underlyingCauses}
                onChange={(e) =>
                  setFormData({ ...formData, underlyingCauses: e.target.value })
                }
              />
            </MDBCol>
            <>
              {selectedImage.map((fileUrl, index) => {
                const isImage = /\.(jpg|jpeg|png|gif|bmp)$/i.test(fileUrl);
                const isFile = /\.(pdf|doc|docx|xls|xlsx|txt)$/i.test(fileUrl);

                return (
                  <HtmlTooltip
                    key={index}
                    title={
                      <Tooltip title="Remove">
                        <IconButton
                          onClick={() => handleRemoveImage(index)}
                          size="small"
                          style={{
                            color: `${buttonColors}`,
                            backgroundColor: `${secondaryColorTheme}`,
                            marginRight: 2,
                          }}
                        >
                          <DeleteIcon style={{ fontSize: "16px" }} />
                        </IconButton>
                      </Tooltip>
                    }
                  >
                    <MDBCol xl="1" lg="2" md="3" sm="4" xs="5">
                      {isImage ? (
                        <img
                          onClick={() => handleImageClick(index, 2)}
                          src={fileUrl}
                          alt={`uploaded-${index}`}
                          style={{
                            height: "50px",
                            width: "70px",
                            margin: 2,
                            cursor: "pointer",
                          }}
                        />
                      ) : isFile ? (
                        <Box
                          onClick={() => window.open(fileUrl, "_blank")}
                          sx={{
                            height: "50px",
                            width: "70px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "#f0f0f0",
                            borderRadius: "4px",
                            padding: "2px",
                            cursor: "pointer",
                            margin: 0.5,
                          }}
                        >
                          <DescriptionIcon
                            fontSize="small"
                            style={{ color: "#e53935" }}
                          />
                        </Box>
                      ) : (
                        <Box>
                          <Typography variant="caption">
                            Unsupported format
                          </Typography>
                        </Box>
                      )}
                    </MDBCol>
                  </HtmlTooltip>
                );
              })}
              {selectedFiles.map(({ file, type }, index) => (
                <HtmlTooltip
                  key={index}
                  title={
                    <Tooltip title="Remove">
                      <IconButton
                        onClick={() => handleRemoveImage(index)}
                        size="small"
                        style={{
                          color: `${buttonColors}`,
                          backgroundColor: `${secondaryColorTheme}`,
                          marginRight: 2,
                        }}
                      >
                        <DeleteIcon style={{ fontSize: "16px" }} />
                      </IconButton>
                    </Tooltip>
                  }
                >
                  <MDBCol xl="1" lg="2" md="3" sm="4" xs="5">
                    {type === "image" ? (
                      <img
                        onClick={() => handleImageClick(index, 1)}
                        src={URL.createObjectURL(file)}
                        alt={`uploaded-${index}`}
                        style={{
                          height: "50px",
                          width: "70px",
                          cursor: "pointer",
                          marginRight: 2,
                        }}
                      />
                    ) : (
                      <Box
                        onClick={() =>
                          window.open(URL.createObjectURL(file), "_blank")
                        }
                        sx={{
                          height: "50px",
                          width: "70px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          backgroundColor: "#f0f0f0",
                          borderRadius: "4px",
                          textAlign: "center",
                          margin: 0.5,
                        }}
                      >
                        <DescriptionIcon
                          fontSize="small"
                          style={{ color: "#e53935" }}
                        />
                      </Box>
                    )}
                  </MDBCol>
                </HtmlTooltip>
              ))}
            </>
            <MDBCol xl="1" lg="2" md="3" sm="4" xs="5">
              <div className="mb-3">
                <div
                  className="file-upload-container"
                  style={{
                    textAlign: "center",
                    border: "3px dashed rgb(210, 227, 244)",
                    padding: "0.2rem",
                    position: "relative",
                    cursor: "pointer",
                    borderRadius: 10,
                  }}
                >
                  <Button component="label">
                    <div>
                      <AddAPhotoIcon style={{ color: "#adacac" }} />
                      <h3
                        style={{
                          fontSize: "0.6rem",
                          color: "#adacac",
                        }}
                      >
                        UPLOAD IMAGE
                      </h3>
                    </div>
                    <VisuallyHiddenInput
                      type="file"
                      multiple
                      onChange={handleFileChange}
                    />
                  </Button>
                </div>
              </div>
            </MDBCol>
          </MDBRow>
        </MDBCardBody>
      </MDBCard>
      <IncidentFormTable data={tableData} handleChildData={handleChildData} />

      <Loader open={open} handleClose={handleClose} />
      <ImageModal
        isOpen={isImageModalOpen}
        imageUrl={
          type === 1 && selectedFiles[selectedImageIndex]
            ? URL.createObjectURL(selectedFiles[selectedImageIndex]?.file)
            : selectedImage[selectedImageIndex]
        }
        handleCloseImagePopup={handleCloseImagePopup}
      />

      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </form>
  );
};

export default IncidentFormDetails;
