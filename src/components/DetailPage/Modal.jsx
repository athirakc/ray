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
import { buttonColors, secondaryColorTheme } from "../../config";
import { MDBRow, MDBCol, MDBInput, MDBBtn } from "mdb-react-ui-kit";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { getEmployee } from "../../api/apiCall";
import AutoComplete2 from "../AutoComplete/AutoComplete2";
import ImageModal from "./ImageViewer";
import Loader from "../Loader/Loader";
import { useForm } from "react-hook-form";
import ErrorMessage from "../ErrorMessage/ErrorMessage";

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

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

export default function Modal({
  isOpen,
  data,
  handleCloseModal,
  handleRowData,
  rowIndex,
}) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [riskLevel, setRiskLevel] = useState();
  const [observation, setObservation] = useState("");
  const [actionReq, setActionReq] = useState("");
  const [actionBy, setActionBy] = useState();
  const [EmployeeCode, setEmployeeCode] = useState("");
  const [date, setDate] = useState("");
  const [transId, setTransId] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [warning, setWarning] = useState(false)
  const [message, setMessage] = useState("")
  const { register, handleSubmit, reset } = useForm();

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
    setIsImageModalOpen(true);
  };

  const handleCloseImagePopup = () => {
    setSelectedImageIndex(null);
    setIsImageModalOpen(false);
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

  const suggestionRistLevel = [
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
  ];

  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  useEffect(() => {
    handleOpen();
    if (data && Object.keys(data).length > 0) {
      const result = suggestionRistLevel.find(
        (item) => item.iId === data?.iRiskLevel
      );
      setTransId(data?.iTransId);
      setRiskLevel(result);
      setObservation(data?.sObservation);
      setActionBy({ sName: data?.sActionBy, iId: data?.iActionBy });
      setEmployeeCode(data?.sActionBy_Code);
      setActionReq(data?.sActionReq);
      if (data?.iTransId === 0) {
        setDate(data?.TargetDate);
        setSelectedFiles(data?.sPath);
      } else {
        setDate(formatDate(data?.TargetDate, true));
        const imageArray = data?.sImages.split(";");
        const fullImagePathArray = imageArray.map(
          (image) => `${data?.sPath}${image}`
        );
        setSelectedFiles(fullImagePathArray);
      }
    } else {
      handleClear();
    }
    handleClose();
  }, [data, isOpen]);


  const buttonStyle = {
    textTransform: "none",
    color: `${buttonColors}`,
    backgroundColor: `${secondaryColorTheme}`,
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    const filesArray = Array.from(files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...filesArray]);
  };

  const formatDate = (inputDate) => {
    if (!inputDate) return "";

    const parts = inputDate.split("-");
    if (parts.length === 3) {
      const [day, month, year] = parts;
      return `${year}-${month}-${day}`;
    } else {
      console.error(`Invalid date format: ${inputDate}`);
      return "";
    }
  };

  const handleClear = () => {
    setRiskLevel("");
    setObservation("");
    setActionBy({});
    setActionReq("");
    setEmployeeCode("");
    setTransId(0);
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setDate(formattedDate);
    setSelectedFiles([]);
  };

  const handleAllClear = () => {
    handleCloseModal();
    handleClear();
  };

  const handleSave = () => {
    // Trigger the validation
    handleSubmit((data) => {
      // Add validation logic here
      const emptyFields = [];
  
      if (!observation) emptyFields.push("Observation");
      if (!riskLevel) emptyFields.push("Risk Level");
      if (!actionReq) emptyFields.push("Action Required");
      if (!actionBy) emptyFields.push("Action By");
      if (!EmployeeCode) emptyFields.push("Employee Code");
      if (!date) emptyFields.push("Target Date");
      if (selectedFiles.length === 0) emptyFields.push("Upload Files");
  
      if (emptyFields.length > 0) {
        handleOpenAlert();
        setMessage(`Please fill in the following mandatory fields: ${emptyFields.join(", ")}.`);
        return;
      }
  
      // Rest of your code for saving data
      const filenames = selectedFiles.map((file) => file.name);
      const filenamesString = filenames.join(";");
      let newDate;
  
      if (transId === 0) {
        newDate = date;
      } else {
        const [day, month, year] = date.split("-");
        const outputDate = `${year}-${month}-${day}`;
        newDate = outputDate;
      }
  
      const saveData = {
        sObservation: observation,
        iRiskLevel: riskLevel?.iId,
        iActionBy: actionBy?.iId,
        sActionReq: actionReq,
        TargetDate: newDate,
        sPath: selectedFiles,
        sActionBy_Code: EmployeeCode,
        sActionBy: actionBy?.sName,
        sImages: filenamesString,
        iTransId: transId,
      };
  
      handleRowData(saveData, rowIndex);
      handleAllClear();
    })();
  };
  
  
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const handleRemoveImage1 = (index) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);
  };
  const handleRemoveImage2 = (index) => {
    setSelectedFiles((prevFiles) => {
      const updatedFiles = [...prevFiles];
      updatedFiles.splice(index, 1);
      return updatedFiles;
    });
  };

  const HtmlTooltip = styled((props) => (
    <Tooltip {...props} classes={{ popper: props.className }} />
  ))({
    tooltip: {
      backgroundColor: "#f5f5f9",
      maxWidth: "auto",
    },
  });
  
 useEffect(()=>{
   if(selectedFiles.length === 0){
    setTransId(0)
   }
 },[selectedFiles])
 
  return (
    <div>
      <div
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
          <div className="modal-dialog modal-dialog-centered modal-md">
            <div className="modal-content">
              <form >
                <Stack
                  direction="row"
                  spacing={1}
                  padding={2}
                  justifyContent="flex-end"
                >
                  <Button
                    onClick={handleClear}
                    variant="contained"
                    startIcon={<AddIcon />}
                    style={buttonStyle}
                  >
                    New
                  </Button>
                  <Button onClick={handleSave}
                    variant="contained"
                    startIcon={<SaveIcon />}
                    style={buttonStyle}
                  >
                    Save
                  </Button>
                  <Button
                    onClick={handleAllClear}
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
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        required
                        value={observation}
                        id="form6Example1"
                        label="Observations / Findings"
                        onChange={(e) => setObservation(e.target.value)}
                        labelStyle={{
                          fontSize:'15px',
                        }}
                      />
                    </MDBCol>
                    <MDBCol>
                      <Autocomplete
                        id={`size-small-filled-assetType`}
                        size="small"
                        value={riskLevel || ""}
                        onChange={(event, newValue) => {
                          setRiskLevel(newValue);
                        }}
                        options={suggestionRistLevel.map((data) => ({
                          sName: data?.sName,
                          iId: data?.iId,
                        }))}
                        filterOptions={(options, { inputValue }) => {
                          return options.filter((option) =>
                            option.sName
                              .toLowerCase()
                              .includes(inputValue.toLowerCase())
                          );
                        }}
                        autoHighlight
                        getOptionLabel={(option) =>
                          option && option.sName ? option.sName : ""
                        }
                        renderOption={(props, option) => (
                          <li {...props}>
                            <div
                              className=""
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                              }}
                            >
                              <Typography
                                style={{
                                  marginRight: "auto",
                                  fontSize: "12px",
                                  fontWeight: "normal",
                                }}
                              >
                                {option.sName}
                              </Typography>
                            </div>
                          </li>
                        )}
                        renderInput={(params) => (
                          <TextField
                            required
                            label="Risk Level"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: "new-password",
                              style: {
                                borderWidth: "1px",
                                borderColor: "#ddd",
                                borderRadius: "10px",
                                fontSize: "15px",
                                height: "20px",
                                paddingLeft: "6px",
                              },
                            }}
                          />
                        )}
                        style={{ width: `auto` }}
                      />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        required
                        value={actionReq}
                        id="form6Example3"
                        label="Action Required"
                        onChange={(e) => setActionReq(e.target.value)}
                        labelStyle={{
                          fontSize:'15px',
                        }}
                      />
                    </MDBCol>
                    <MDBCol>
                      <AutoComplete2
                        required
                        id="form6Example4"
                        value={actionBy}
                        setValue={setActionBy}
                        apiName={getEmployee}
                        setValue2={setEmployeeCode}
                        field="Action By"
                      />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        required
                        value={EmployeeCode}
                        id="form6Example3"
                        label="Employee Code"
                        onChange={(e) => setEmployeeCode(e.target.value)}
                        labelStyle={{
                          fontSize:'15px',
                        }}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        value={date}
                        id="form6Example6"
                        type="date"
                        label="Target Date"
                        onChange={(e) => setDate(e.target.value)}
                        labelStyle={{
                          fontSize:'15px',
                        }}
                      />
                    </MDBCol>
                  </MDBRow>
                  {selectedFiles.length > 0 && (
                    <>
                      {transId === 0 ? (
                        <MDBRow className="mb-4">
                          {selectedFiles.map((file, index) => (
                            <HtmlTooltip
                              title={
                                <React.Fragment>

                                  <Tooltip title="Remove">
                                    <IconButton
                                      onClick={() => handleRemoveImage1(index)}
                                      size="small"
                                      style={{
                                        color: `${buttonColors}`,
                                        backgroundColor: `${secondaryColorTheme}`,
                                        marginRight: 2,
                                      }}
                                    >
                                      <DeleteIcon
                                        style={{ fontSize: "16px" }}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                </React.Fragment>
                              }
                            >
                              <img onClick={() => handleImageClick(index)}
                                src={
                                  transId === 0
                                    ? file instanceof Blob
                                      ? URL.createObjectURL(file)
                                      : file
                                    : file
                                }
                                alt={`uploaded-${index}`}
                                style={{
                                  height: "50px",
                                  width: "70px",
                                  cursor: "pointer",
                                }}
                              />
                            </HtmlTooltip>
                          ))}
                        </MDBRow>
                      ) : (
                        <MDBRow className="mb-4">
                          {selectedFiles.map((file, index) => (
                            <HtmlTooltip
                              title={
                                <React.Fragment>
                

                                  <Tooltip title="Remove">
                                    <IconButton
                                      onClick={() => handleRemoveImage2(index)}
                                      size="small"
                                      style={{
                                        color: `${buttonColors}`,
                                        backgroundColor: `${secondaryColorTheme}`,
                                        marginRight: 2,
                                      }}
                                    >
                                      <DeleteIcon
                                        style={{ fontSize: "16px" }}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                </React.Fragment>
                              }
                            >
                              <img   onClick={() => handleImageClick(index)}
                                key={index}
                                src={
                                  transId === 0
                                    ? file instanceof Blob
                                      ? URL.createObjectURL(file)
                                      : file
                                    : file
                                }
                                alt={`uploaded-${index}`}
                                style={{
                                  height: "50px",
                                  width: "70px",
                                  margin: 2,
                                  cursor: "pointer",
                                }}
                              />
                            </HtmlTooltip>
                          ))}
                        </MDBRow>
                      )}
                    </>
                  )}
                  <MDBRow className="mb-4">
                    <Button
                      component="label"
                      variant="contained"
                      startIcon={<CloudUploadIcon />}
                    >
                      Upload files
                      <VisuallyHiddenInput
                        type="file"
                        multiple
                        onChange={(e) => handleFileChange(e)}
                      />
                    </Button>
                  </MDBRow>
                </Box>
              </form>
            </div>
          </div>
        </div>
      </Zoom>
      <ImageModal
        isOpen={isImageModalOpen}
        imageUrl={
          selectedFiles[selectedImageIndex]
            ? transId === 0
              ? URL.createObjectURL(selectedFiles[selectedImageIndex])
              : selectedFiles[selectedImageIndex]
            : ""
        }
        handleCloseImagePopup={handleCloseImagePopup}
      />
      <Loader open={open} handleClose={handleClose} />
      <ErrorMessage open={warning} handleClose={handleCloseAlert} message={message} />
    </div>
  );
}
