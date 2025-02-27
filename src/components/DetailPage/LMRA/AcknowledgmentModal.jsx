import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { Box, Button, Stack, Typography, Zoom } from "@mui/material";
import { MDBRow, MDBCol, MDBInput } from "mdb-react-ui-kit";
import { buttonColors, secondaryColorTheme } from "../../../config";
import { getEmpDesignation, getEmployee } from "../../../api/apiCall";
import AutoComplete2 from "../../AutoComplete/AutoComplete2";
import Loader from "../../Loader/Loader";
import AutoComplete3 from "../../AutoComplete/AutoComplete3";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";
import HideImageIcon from "@mui/icons-material/HideImage";

export default function AcknowledgmentModal({
  isOpen,
  data,
  handleCloseModal,
  handleRowData,
  rowIndex,
  allData,
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [designation, setDesignation] = useState("");
  const [transId, setTransId] = useState(0);
  const [signaturePath, setSignaturePath] = useState("");
  const [signatureIn, setSignatureIn] = useState("");
  const [signatureOut, setSignatureOut] = useState("");
  const [open, setOpen] = React.useState(false);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
  const [condition, setCondition] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRowIndex, setNewRowIndex] = useState(0);

  console.log(rowIndex, allData);

  const modalStyle = {
    display: isOpen ? "block" : "none",
  };
  useEffect(() => {
    handleOpen();
    if (data && Object.keys(data).length > 0) {
      setNewRowIndex(rowIndex);
      setTransId(data?.iTransId);
      setCode(data?.sEmpCode);
      setName({
        sName: data?.sEmpName,
        sCode: data?.sEmpCode,
        iId: data?.iEmp,
      });

      setSignatureIn(data?.SignatureIn || "");
      setSignatureOut(data?.SignatureOut || "");
      setSignaturePath(data?.SignaturePath || "");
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

  const handleClear = () => {
    setNewRowIndex(-1);
    setTransId(0);
    setCode("");
    setName("");

    setSignatureIn("");
    setSignaturePath("");
    setSignatureOut("");
    setNewName("");
    setCondition(false);
  };

  const handleAllClear = () => {
    handleCloseModal();
    handleClear();
  };
  console.log(name);
  
  const handleSave = (e) => {
    e.preventDefault();
    const emptyFields = [];
    if (!name) emptyFields.push("Employee Name");
    if (!code) emptyFields.push("Employee Code");

    if (name?.sName === "NA") {
      if (!newName) emptyFields.push("Employee Name");
    }

    if (emptyFields.length > 0) {
      handleOpenAlert();
      setMessage(
        `Please fill in the following mandatory fields: ${emptyFields.join(
          ", "
        )}.`
      );
      return;
    }

    const saveData = {
      Id: 0,
      SignatureIn: signatureIn,
      SignatureOut: signatureOut,
      SignaturePath: signaturePath,
      iEmp: name?.iId,
      iTransId: 0,
      sEmpCode: name?.sCode,
      sEmpName: name?.sName,
      sEmpName_Na: name?.sName,
    };
    handleRowData(saveData, newRowIndex);
    handleAllClear();
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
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

  const handleCondition = () => {
    if (name?.sName === "NA") {
      setCondition(true);
    } else {
      setCondition(false);
    }
  };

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
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <AutoComplete2
                        required
                        id="form6Example4"
                        value={name}
                        setValue={setName}
                        apiName={getEmployee}
                        setValue2={setCode}
                        field="Employee Name"
                        onBlurAction={handleCondition}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        value={code}
                        id="form6Example3"
                        readOnly={true}
                        autoComplete="off"
                        label="Employee Code *"
                        onChange={(e) => setCode(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                      />
                    </MDBCol>
                  </MDBRow>
                  {condition ? (
                    <MDBRow className="mb-4">
                      <MDBCol>
                        <MDBInput
                          required
                          value={newName}
                          id="form6Example3"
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

                  <MDBRow>
                    <MDBCol className="d-flex flex-column align-items-center">
                      <Typography variant="p" component="p">
                        Signature In
                      </Typography>
                      {signaturePath && signatureIn ? (
                        <img
                          src={`${signaturePath}${signatureIn}`}
                          alt="Type Image"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "contain",
                            marginBottom: "5px",
                          }}
                        />
                      ) : (
                        <HideImageIcon />
                      )}
                    </MDBCol>

                    <MDBCol className="d-flex flex-column align-items-center">
                      <Typography variant="p" component="p">
                        Signature Out
                      </Typography>
                      {signaturePath && signatureOut ? (
                        <img
                          src={`${signaturePath}${signatureOut}`}
                          alt="Type Image"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "contain",
                            marginBottom: "5px",
                          }}
                        />
                      ) : (
                        <HideImageIcon />
                      )}
                    </MDBCol>
                  </MDBRow>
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
