import React, { useEffect, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { Box, Button, Stack, Zoom, styled } from "@mui/material";
import { MDBRow, MDBCol, MDBInput } from "mdb-react-ui-kit";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";
import Swal from "sweetalert2";
import { buttonColors, secondaryColorTheme } from "../../../config";
import Loader from "../../Loader/Loader";
import {
  formDataDetails,
  getForms,
  getFormsType,
  postFormData,
} from "../../../api/projectApi";
import AutoComplete6 from "../../AutoComplete/AutoComplete6";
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

export default function FormDesModal({
  isOpen,
  data,
  handleCloseModal,
  handleSubmit,
}) {
  const [id, setId] = useState(0);
  const [form, setForm] = useState("");
  const [type, setType] = useState("");
  const [slNo, setSlNo] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState([]);
  const [open, setOpen] = React.useState(false);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");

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

  const fetchData = async () => {
    handleOpen();
    if (data !== 0) {
      const response = await formDataDetails({ iId: data });

      if (response.Status === "Success") {
        const myObject = JSON.parse(response.ResultData);
        console.log(myObject);
        setId(data);
        setForm({
          sName: myObject?.Table[0]?.sForm,
          iId: myObject?.Table[0]?.iForm,
        });
        setType({
          sName: myObject?.Table[0]?.sForm,
          iId: myObject?.Table[0]?.iType,
        });
        setSlNo(myObject?.Table[0]?.iSiNo);
        setDescription(myObject?.Table[0]?.sDescription);
        setImage(myObject?.Table[0]);
      }
    } else {
      handleClear();
    }
    handleClose();
  };

  useEffect(() => {
    fetchData();
  }, [data, isOpen]);

  const buttonStyle = {
    textTransform: "none",
    color: `${buttonColors}`,
    backgroundColor: `${secondaryColorTheme}`,
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  const handleClear = () => {
    setId(0);
    setForm("");
    setType("");
    setSlNo("");
    setDescription("");
  };

  const handleAllClear = () => {
    handleCloseModal();
    handleClear();
  };

  const handleSave = () => {
    const saveData = {
      iId: id,
      iUser,
      iForm: form?.iId,
      iType: type?.iId,
      iSiNo: slNo,
      sDescription: description,
      sImage: null,
    };
    console.log(saveData);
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
        const response = await postFormData(saveData);
        handleClose();
        if (response?.Status === "Success") {
          Swal.fire({
            title: "Saved",
            text: "Your file has been Saved!",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          }).then(() => {
            handleSubmit();
            handleAllClear();
          });
        }
      }
    });
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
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
                      <AutoComplete6
                        value={form}
                        apiName={getForms}
                        setValue={setForm}
                        field="Form"
                      />
                    </MDBCol>
                    <MDBCol>
                      <AutoComplete6
                        value={type}
                        apiName={getFormsType}
                        setValue={setType}
                        field="Type"
                        payload={{ iForm: form?.iId ? form?.iId : 0 }}
                      />
                    </MDBCol>
                  </MDBRow>
                  <MDBRow className="mb-4">
                    <MDBCol>
                      <MDBInput
                        value={slNo}
                        id="form6Example3"
                        type="number"
                        label="Name"
                        onChange={(e) => setSlNo(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                        style={{
                          cursor: "text",
                          color: "inherit",
                          backgroundColor: "transparent",
                          border: "none",
                          borderBottom: "1px solid #ced4da",
                        }}
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        value={description}
                        id="form6Example3"
                        label="Description"
                        onChange={(e) => setDescription(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                        style={{
                          cursor: "text",
                          color: "inherit",
                          backgroundColor: "transparent",
                          border: "none",
                          borderBottom: "1px solid #ced4da",
                        }}
                      />
                    </MDBCol>
                  </MDBRow>
                  {form.iId === 9 ? (
                    <MDBRow className="mb-4">
                      <div
                        className="file-upload-container"
                        style={{
                          textAlign: "center",
                          border: "3px dashed rgb(210, 227, 244)",
                          padding: "0.2rem",
                          position: "relative",
                          cursor: "pointer",
                          borderRadius: 10,
                          height: "50px",
                          width: "70px",
                          paddingLeft: "0.2rem",
                          marginLeft: 10,
                        }}
                      >
                        <Button component="label">
                          <div>
                            <AddAPhotoIcon style={{ color: "#adacac" }} />
                          </div>
                          <VisuallyHiddenInput
                            type="file"

                            // onChange={(e) => handleFileChange(e)}
                          />
                        </Button>
                      </div>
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
