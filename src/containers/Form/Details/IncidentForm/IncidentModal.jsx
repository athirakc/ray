import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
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
import { buttonColors, secondaryColorTheme } from "../../../../config";
import { MDBRow, MDBCol, MDBInput, MDBBtn, MDBTextArea } from "mdb-react-ui-kit";
import { styled } from "@mui/material/styles";
import { getEmployee } from "../../../../api/apiCall";
import AutoComplete2 from "../../../../components/AutoComplete/AutoComplete2";
import Loader from "../../../../components/Loader/Loader";
import { useForm } from "react-hook-form";
import ErrorMessage from "../../../../components/ErrorMessage/ErrorMessage";
import AutoComplete3 from "../../../../components/AutoComplete/AutoComplete3";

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

export default function IncidentModal({
  isOpen,
  data,
  handleCloseModal,
  handleRowData,
  rowIndex,
}) {

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [description, setDescription] = useState("");
  const [employee, setEmployee] = useState();

  const [EmployeeCode, setEmployeeCode] = useState("");
  const [transId, setTransId] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState(0);
  const [newRowIndex, setNewRowIndex] = useState(0);

  const [condition, setCondition] = useState(false);
  const [newName, setNewName] = useState("")
  const [date, setDate] = useState("");




  const { handleSubmit } = useForm();

  const handleCloseAlert = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setWarning(false);
  };

  const handleOpenAlert = () => {
    setWarning(true);
  };


  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  useEffect(() => {
    handleOpen();
    if (data && Object.keys(data).length > 0) {
      console.log("Edit data received:", data);
      setNewRowIndex(rowIndex);
      setTransId(data?.iTransId);
      setDescription(data?.sAction_Des);
      setEmployee({ sName: data?.sResponsible, iId: data?.iResponsible });
      setEmployeeCode(data?.sResponsibleCode);
      const dateValue = data?.sCloseDate;
      if (dateValue && dateValue.includes('-')) {
        const parts = dateValue.split('-');
        if (parts.length === 3 && parts[0].length === 2) {
          // Convert dd-MM-yyyy to yyyy-MM-dd
          setDate(`${parts[2]}-${parts[1]}-${parts[0]}`);
        } else {
          setDate(dateValue);
        }
      } else {
        setDate(dateValue || '');
      }
      console.log("iAction value:", data?.iAction);
      setType(data?.iAction ? { iId: data?.iAction } : null);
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

      // Deduplicate based on file name
      const uniqueFiles = newFiles.filter(
        (file, index, self) =>
          index === self.findIndex((f) => f.file.name === file.file.name)
      );

      return uniqueFiles;
    });

    e.target.value = null;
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
    setNewRowIndex(-1);
    setType(null);
    setDescription("");
  setEmployee(null); 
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
  handleSubmit(() => {
    const emptyFields = [];
    if (!description) emptyFields.push("Description");
    if (!employee) emptyFields.push("Employee");
    if (!type) emptyFields.push("Type");
    if (!date) emptyFields.push("Date");

    if (emptyFields.length > 0) {
      handleOpenAlert();
      setMessage(
        `Please fill in the following mandatory fields: ${emptyFields.join(", ")}.`
      );
      return;
    }

    const saveData = {
      iSlNo: 0,
      iAction: type?.iId,
      sCloseDate: formatDate(date),
      sAction_Des: description,
      iResponsible: employee?.iId,
      sResponsible: employee?.sName,
      sResponsibleCode: EmployeeCode,
      sExtraDetails: employee?.sName === "NA" ? newName : "",
    };

    handleRowData(saveData, newRowIndex); 
    console.log(" Data saved to row:", saveData);

    handleAllClear();
  })();
};

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const handleCondition = () => {
    if (employee?.sName === "NA") {
      setCondition(true)
    } else {
      setCondition(false)
    }
  }

  const HtmlTooltip = styled((props) => (
    <Tooltip {...props} classes={{ popper: props.className }} />
  ))({
    tooltip: {
      backgroundColor: "#f5f5f9",
      maxWidth: "auto",
    },
  });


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
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <form>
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
                  <MDBRow className="mb-1">
                    
                    <MDBCol >
                      <AutoComplete3
                        label="Type"
                        value={type}
                        onChangeName={setType}
                        employeeDet={name}
                      />
                    </MDBCol>
                    <MDBCol >
                      <MDBInput
                        required
                        value={date}
                        id="date"
                        label = "Close Date *"
                        type="date"
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </MDBCol>

                  </MDBRow>
                  <MDBRow className="mb-3">

                    <MDBCol>
                      <AutoComplete2
                        required
                        id="employee"
                        value={employee}
                        setValue={setEmployee}
                        apiName={getEmployee}
                        setValue2={setEmployeeCode}
                        field="Employee"
                        onBlurAction={handleCondition}
                      />
                    </MDBCol>
                    <MDBCol>
                      
                      <div className="mb-3">
                        <MDBInput
                          required
                          value={EmployeeCode}
                          id="employeeCode"
                          label="Employee Code"
                          disabled
                        />
                      </div>
                    </MDBCol>
                     </MDBRow>
                  <MDBRow className="mb-3">
                    <MDBCol>
                      <MDBTextArea
                        required
                        value={description}
                        id="description"
                        maxLength={200}
                        label="corrective and Preventive Actions"
                        onChange={(e) => setDescription(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                      />
                    </MDBCol>
                        </MDBRow>
                 

                  {condition ? (
                    <MDBRow className="mt-3">
                      <MDBCol md="4" sm="6" xs="12">
                        <MDBInput
                          required
                          value={newName}
                          id="employeeName"
                          autoComplete="off"
                          label="Employee Name *"
                          onChange={(e) => setNewName(e.target.value)}
                          labelStyle={{
                            fontSize: "15px",
                          }}
                        />
                      </MDBCol>
                      <MDBCol></MDBCol>
                    </MDBRow>
                  ) : null}
                </Box>
              </form>
            </div>
          </div>
        </div>
      </Zoom>

      <Loader open={open} handleClose={handleClose} />
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </div>
  );
}

