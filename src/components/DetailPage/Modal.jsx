import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { Box, Button, Stack, Zoom } from "@mui/material";
import { buttonColors, secondaryColorTheme } from "../../config";
import { MDBRow, MDBCol, MDBInput, MDBBtn } from "mdb-react-ui-kit";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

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

export default function Modal({ isOpen, data, handleCloseModal }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formData, setFormData] = useState();

  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  useEffect(() => {
    if (data) {
      setFormData({
        Observation: data?.sObservation || "",
        RiskLevel: data?.iRiskLevel || 0,
        ActionReq: data?.sActionReq || "",
        ActionBy: data?.sActionBy || "",
        TargetDate: formatDate(data?.TargetDate) || "",
      });
    }else{
      handleClear()
    }
  }, [data]);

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
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setFormData({
      Observation: "",
      RiskLevel: "",
      ActionReq: "",
      ActionBy: "",
      TargetDate: formattedDate,
    });
  };

  const handleAllClear = ()=>{
    handleCloseModal()
    handleClear()
  }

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
      <Zoom in={isOpen}>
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
                  variant="contained"
                  startIcon={<AddIcon />}
                  style={buttonStyle}
                >
                  New
                </Button>
                <Button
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
                        value={formData?.Observation}
                        id="form6Example1"
                        label="Observations / Findings"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            Observation: e.target.value,
                          })
                        }
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        value={formData?.RiskLevel}
                        id="form6Example2"
                        label="Risk Level"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            RiskLevel: e.target.value,
                          })
                        }
                      />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        value={formData?.ActionReq}
                        id="form6Example3"
                        label="Action Required"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ActionReq: e.target.value,
                          })
                        }
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        value={formData?.ActionBy}
                        id="form6Example4"
                        label="Action By"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            ActionBy: e.target.value,
                          })
                        }
                      />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput id="form6Example5" label="Employee Code" />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        value={formData?.TargetDate}
                        id="form6Example6"
                        type="date"
                        label="Target Date"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            TargetDate: e.target.value,
                          })
                        }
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
