import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import {
  Autocomplete,
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Zoom,
} from "@mui/material";
import { buttonColors, secondaryColorTheme } from "../../config";
import { MDBRow, MDBCol, MDBInput, MDBBtn } from "mdb-react-ui-kit";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { getEmployee } from "../../api/apiCall";
import AutoComplete2 from "../AutoComplete/AutoComplete2";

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

// ... (imports and other code)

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
  const suggestionRistLevel = [
    { iId: 0, sName: "" },
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
  ];

  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      const result = suggestionRistLevel.find(
        (item) => item.iId === data?.iRiskLevel
      );

      setRiskLevel(result);
      setObservation(data?.sObservation);
      setActionBy({ sName: data?.sActionBy, iId: data?.iActionBy });
      setEmployeeCode(data?.sActionBy_Code);
      setActionReq(data?.sActionReq);
      setDate(data?.TargetDate);
      // const images = data?.sImages.split(';');
      // const imageUrls =images.map((elements)=>data.sPath + elements)
    } else {
      handleClear();
    }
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

  const handleClear = () => {
    setRiskLevel("");
    setObservation("");
    setActionBy({});
    setActionReq("");
    setEmployeeCode("");
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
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
    const filenames = selectedFiles.map((file) => file.name);
    const filenamesString = filenames.join(";");
    if(filenamesString){
      const saveData = {
        Observation: observation,
        RiskLevel: riskLevel?.iId,
        ActionBy: actionBy?.iId,
        ActionReq: actionReq,
        TargetDate: date,
        selectedFiles,
        EmployeeCode,
        ActionByName: actionBy?.sName,
        sImages: filenamesString,
      };
      handleRowData(saveData, rowIndex);
    }
    handleAllClear()
  };

  return (
    <div>
      {/* Backdrop */}
      <div
        className={`modal-backdrop fade ${isOpen ? "show" : ""}`}
        style={{
          display: isOpen ? "block" : "none",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      ></div>

      {/* Modal */}
      <Zoom in={isOpen} timeout={isOpen ? 400 : 300}>
        <div
          className={`modal ${isOpen ? "modal-open" : ""}`}
          style={modalStyle}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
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
                <Button
                  onClick={handleSave}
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
                <form>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        value={observation}
                        id="form6Example1"
                        label="Observations / Findings"
                        onChange={(e) => setObservation(e.target.value)}
                      />
                    </MDBCol>
                    <MDBCol>
                      {/* <MDBInput
                        value={formData?.RiskLevel}
                        id="form6Example2"
                        label="Risk Level"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            RiskLevel: e.target.value,
                          })
                        }
                      /> */}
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
                              autoComplete: "new-password", // disable autocomplete and autofill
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
                        value={actionReq}
                        id="form6Example3"
                        label="Action Required"
                        onChange={(e) => setActionReq(e.target.value)}
                      />
                    </MDBCol>
                    <MDBCol>
                      <AutoComplete2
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
                        value={EmployeeCode}
                        id="form6Example3"
                        label="Employee Code"
                        onChange={(e) => setEmployeeCode(e.target.value)}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        value={date}
                        id="form6Example6"
                        type="date"
                        label="Target Date"
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </MDBCol>
                  </MDBRow>
                  {selectedFiles.length > 0 && (
                    <MDBRow className="mb-4">
                      {selectedFiles.map((file, index) => (
                        <img
                          key={index}
                          src={URL.createObjectURL(file)}
                          alt={`uploaded-${index}`}
                          style={{ height: "50px", width: "70px", margin: 2 }}
                        />
                      ))}
                    </MDBRow>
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
                </form>
              </Box>
            </div>
          </div>
        </div>
      </Zoom>
    </div>
  );
}
