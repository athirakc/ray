import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import HideImageIcon from "@mui/icons-material/HideImage";
import DescriptionIcon from "@mui/icons-material/Description";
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
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { getEmployee, getProject } from "../../../../api/apiCall";
import AutoComplete2 from "../../../../components/AutoComplete/AutoComplete2";
import ImageModal from "../../../../components/ImageModal/ImageViewer";
import Loader from "../../../../components/Loader/Loader";
import { useForm } from "react-hook-form";
import ErrorMessage from "../../../../components/ErrorMessage/ErrorMessage";
import AutoComplete3 from "../../../../components/AutoComplete/AutoComplete3";
import AutoComplete from "../../../../components/AutoComplete/AutoComplete";
import AutoComplete4 from "../../../../components/AutoComplete/AutoComplete4";
import { getCostCode, getParticulars } from "../../../../api/projectRequestApi";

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

export default function ServiceModal({
  isOpen,
  data,
  handleCloseModal,
  handleRowData,
  rowIndex,
}) {

  const [company, setCompany] = useState("");
  const [project, setProject] = useState();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedImage, setSelectedImage] = useState([]);

  const [description, setDescription] = useState("");
  const [particulars, setParticulars] = useState("");
  const [costCode, setCostCode] = useState("");
  const [quatity, setQuantity] = useState("");
  const [rate, setRate] = useState("");
  const [gross, setGross] = useState("");
  const [vat, setVat] = useState("");
  const [taxCode, setTaxCode] = useState("");
  const [total, setTotal] = useState("");
  const [employee, setEmployee] = useState();

  const [EmployeeCode, setEmployeeCode] = useState("");
  const [transId, setTransId] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState(0);
  const [newRowIndex, setNewRowIndex] = useState(0);

  const [signature, setSignature] = useState("");
  const [signaturePath, setSignaturePath] = useState("");
  const [condition, setCondition] = useState(false);
  const [newName, setNewName] = useState("")





  const { handleSubmit } = useForm();
  const handleImageClick = (index, types) => {
    setType(types);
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

  const suggestionTaxCode = [
    { iId: 1, sName: "NA", sCode: 0 },
    { iId: 2, sName: "SR", sCode: 5 },
  ];

  const modalStyle = {
    display: isOpen ? "block" : "none",
  };

  const iUser = Number(localStorage.getItem("userId"));

  useEffect(() => {
    handleOpen();
    if (data && Object.keys(data).length > 0) {
      setNewRowIndex(rowIndex);
      const result = suggestionTaxCode.find(
        (item) => item.iId === data?.iTaxCode
      );

      setTransId(data?.iTransId);
      setCompany({
        sName: data?.sCompany,
        iId: data?.iCompany,
      });
      setProject(
        {
          sName: data?.sProject,
          iId: data?.iProject,
        } || ""
      );
      setDescription(data?.sDescription);
      setParticulars({
        sName: data?.sParticulars,
        iId: data?.iParticulars,
      });
      setCostCode({
        sName: data?.sCostCode,
        iId: data?.iCostCode,
      });
      setQuantity(data?.nQty)
      setRate(data?.nRate)
      setGross(data?.nGross)
      setTaxCode(result);
      setVat(result?.sCode)
      setTotal(data?.nTotal)
      setEmployee({ sName: data?.sEmpName, iId: data?.iEmployee });
      setEmployeeCode(data?.sActionBy_Code);
      setSignature(data?.sSignature)
      if (data?.imageFiles?.length) {
        setSelectedFiles(data?.imageFiles);
      } else {
        setSelectedFiles([])
      }
      if (data?.sAttachment) {
        const imageArray = data?.sAttachment.split(";");
        const fullImagePathArray = imageArray.map(
          (image) => `${data?.sPath}${image}`
        );
        setSelectedImage(fullImagePathArray);
      } else {
        setSelectedImage([]);
      }
    } else {
      handleClear();
    }
    handleClose();
  }, [data, isOpen]);

  useEffect(() => {
    if (quatity && rate) {
      const gross = quatity * rate;
      setGross(parseFloat(gross.toFixed(2)))
    }
  }, [quatity, rate])

  useEffect(() => {
    if (typeof vat === "number" && typeof gross === "number") {
      const vatAmt = gross * (vat / 100);
      const netAmt = gross + vatAmt;
      setTotal(parseFloat(netAmt.toFixed(2))); // round to 2 decimals
    } else {
      setTotal(''); // or handle as needed
    }
  }, [vat, gross]);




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
    setCompany("");
    setDescription("");
    setEmployee({});
    setEmployeeCode("");
    setCostCode('')
    setGross("")
    setParticulars('')
    setProject("")
    setQuantity("")
    setRate("")
    setVat("")
    setTaxCode("")
    setTotal("")
    setTransId(0);
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setSelectedFiles([]);
    setSelectedImage([]);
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
      const isInvalidNumber = (value) => value === "" || value === null || isNaN(value);

      if (!company) emptyFields.push("Company");
      if (!project) emptyFields.push("Project");
      if (!description) emptyFields.push("Description");
      if (!particulars) emptyFields.push("Particulars");
      if (!employee) emptyFields.push("Employee");
      if (isInvalidNumber(quatity)) emptyFields.push("Qty");
      if (isInvalidNumber(rate)) emptyFields.push("Rate");
      if (isInvalidNumber(gross)) emptyFields.push("Gross Amount");
      if (isInvalidNumber(taxCode?.iId)) emptyFields.push("Tax Code");
      if (isInvalidNumber(vat)) emptyFields.push("VAT");
      if (isInvalidNumber(total)) emptyFields.push("Total");

      if (emptyFields.length > 0) {
        handleOpenAlert();
        setMessage(
          `Please fill in the following mandatory fields: ${emptyFields.join(
            ", "
          )}.`
        );
        return;
      }

      // Rest of your code for saving data

      let fileNames = "";
      let pathUrl = "";
      if (selectedImage && selectedImage.length) {


        fileNames = selectedImage
          .map((url) => {
            const parts = url.split("/");
            return parts.pop(); // Remove and return the last part of the array
          })
          .join(";"); // Assign the joined string back to the variable

        const baseUrl = new URL(selectedImage[0]);
        baseUrl.pathname = baseUrl.pathname.substring(
          0,
          baseUrl.pathname.lastIndexOf("/") + 1
        );
        pathUrl = baseUrl.href;
      }

      const saveData = {
        iSlNo: 0,
        iCompany: company?.iId,
        sCompany: company?.sName,
        iProject: project?.iId,
        sProject: project?.sName,
        sDescription: description,
        sParticulars: particulars?.sName,
        iParticulars: particulars?.iId,
        iEmployee: employee?.iId,
        sEmpName: employee?.sName,
        sCostCode: costCode?.sName,
        iCostCode: costCode?.iId,
        nRate: rate,
        nQty: quatity,
        nGross: gross,
        nNet: total,
        iTaxCode: taxCode?.iId,
        sTaxCode: taxCode?.sName,
        sVat: vat,
        nTotal: total,
        sPath: pathUrl,
        sAttachment: fileNames,
        sSignature: signature,
        sEmployee: employee?.sName == 'NA' ? newName : null,
        imageFiles: selectedFiles,
      }

      handleRowData(saveData, newRowIndex);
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
    setSelectedImage((prevFiles) => {
      const updatedFiles = [...prevFiles];
      updatedFiles.splice(index, 1);
      return updatedFiles;
    });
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
                        label="Company"
                        value={company}
                        onChangeName={setCompany}
                        employeeDet={name}
                      />
                    </MDBCol>
                    <MDBCol >
                      <div className="mb-3">
                        <AutoComplete
                          apiName={getProject}
                          value={project}
                          onChangeName={setProject}
                        />
                      </div>
                    </MDBCol>

                    <MDBCol>
                      <MDBInput
                        required
                        value={description}
                        id="form6Example3"
                        maxLength={200}
                        label="Description *"
                        onChange={(e) => setDescription(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                      />
                    </MDBCol>


                  </MDBRow>
                  <MDBRow className="mb-3">

                    <MDBCol>
                      <AutoComplete4
                        required
                        id="form6Example4"
                        value={particulars}
                        setValue={setParticulars}
                        apiName={getParticulars}
                        field="Particulars"
                        payload={{ User: iUser, Type: 0 }}
                      />
                    </MDBCol>
                    <MDBCol>
                      <AutoComplete2
                        required
                        id="form6Example4"
                        value={employee}
                        setValue={setEmployee}
                        apiName={getEmployee}
                        setValue2={setEmployeeCode}
                        field="Employee"
                        onBlurAction={handleCondition}
                      />
                    </MDBCol>
                    <MDBCol>
                      <AutoComplete4
                        required
                        id="form6Example4"
                        value={costCode}
                        setValue={setCostCode}
                        apiName={getCostCode}
                        field="Cost Code"
                        payload={{ User: iUser, Type: 0 }}
                      />
                    </MDBCol>



                  </MDBRow>
                  <MDBRow className="mb-3">
                    <MDBCol>
                      <MDBInput
                        required
                        value={quatity}
                        id="form6Example3"
                        maxLength={500}
                        label="Qty *"
                        onChange={(e) => {
                          const value = e.target.value;
                          // Allow only numbers with up to 2 decimal places
                          const regex = /^\d*\.?\d{0,2}$/;
                          if (value === "" || regex.test(value)) {
                            setQuantity(value);
                          }
                        }}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                      />

                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        value={rate}
                        id="form6Example3"
                        maxLength={500}
                        label="Rate *"
                        onChange={(e) => {
                          const value = e.target.value;
                          // Allow only numbers with up to 2 decimal places
                          const regex = /^\d*\.?\d{0,2}$/;
                          if (value === "" || regex.test(value)) {
                            setRate(value);
                          }
                        }}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                      />
                    </MDBCol>
                    <MDBCol>
                      <MDBInput
                        required
                        value={gross}
                        id="form6Example3"
                        maxLength={500}
                        label="Gross Amount *"
                        onChange={(e) => {
                          const value = e.target.value;
                          // Allow only numbers with up to 2 decimal places
                          const regex = /^\d*\.?\d{0,2}$/;
                          if (value === "" || regex.test(value)) {
                            setGross(value);
                          }
                        }}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                        disabled={true}
                      />
                    </MDBCol>



                  </MDBRow>
                  <MDBRow >
                    <MDBCol >
                      <Autocomplete
                        id={`size-small-filled-assetType`}
                        size="small"
                        value={taxCode || ""}
                        onChange={(event, newValue) => {
                          setTaxCode(newValue);
                          setVat(newValue?.sCode)
                        }}
                        options={suggestionTaxCode.map((data) => ({
                          sName: data?.sName,
                          iId: data?.iId,
                          sCode: data?.sCode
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
                            label="Tax Code"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: "off",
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
                    <MDBCol  >
                      <MDBInput
                        required
                        value={vat !== null && vat !== undefined ? String(vat) : ""}
                        id="form6Example3"
                        label="VAT %"
                        onChange={(e) => setVat(e.target.value)}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                        disabled={true}
                      />
                    </MDBCol>
                    <MDBCol  >
                      <MDBInput
                        required
                        value={total}
                        id="form6Example3"
                        label="Total "
                        onChange={(e) => {
                          const value = e.target.value;
                          // Allow only numbers with up to 2 decimal places
                          const regex = /^\d*\.?\d{0,2}$/;
                          if (value === "" || regex.test(value)) {
                            setTotal(value);
                          }
                        }}
                        labelStyle={{
                          fontSize: "15px",
                        }}
                        autoComplete="off"
                        disabled={true}
                      />
                    </MDBCol>
                  </MDBRow>

                  {condition ? (
                    <MDBRow className="mt-3">
                      <MDBCol md="4" sm="6" xs="12">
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



                  <>
                    <MDBRow className="mt-4">
                      {selectedImage.map((fileUrl, index) => {
                        const isImage = /\.(jpg|jpeg|png|gif|bmp)$/i.test(fileUrl);
                        const isFile = /\.(pdf|doc|docx|xls|xlsx|txt)$/i.test(fileUrl);

                        return (
                          <HtmlTooltip
                            key={index}
                            title={
                              <Tooltip title="Remove">
                                <IconButton
                                  onClick={() => handleRemoveImage2(index)}
                                  size="small"
                                  style={{
                                    color: `${buttonColors}`,
                                    backgroundColor: `${secondaryColorTheme}`,
                                    marginLeft: 2,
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
                                    width: "50px",
                                    margin: "10px",
                                    cursor: "pointer",
                                    padding: 2
                                  }}
                                />
                              ) : isFile ? (
                                <Box
                                  onClick={() => window.open(fileUrl, "_blank")}
                                  style={{
                                    height: "50px",
                                    width: "50px",
                                    margin: '10px',
                                    cursor: "pointer",
                                    backgroundColor: "#f0f0f0",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                  }}
                                >
                                  <DescriptionIcon fontSize="small" style={{ color: "#e53935" }} />

                                </Box>
                              ) : (
                                <Box>
                                  <Typography variant="caption">Unsupported format</Typography>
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
                                onClick={() => handleRemoveImage1(index)}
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
                                  width: "50px",
                                  cursor: "pointer",
                                  margin: "10px",
                                  padding: 2
                                }}
                              />
                            ) : (
                              <Box
                                onClick={() => window.open(URL.createObjectURL(file), "_blank")}
                                style={{
                                  height: "50px",
                                  width: "50px",
                                  margin: '10px',
                                  cursor: "pointer",
                                  backgroundColor: "#f0f0f0",
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <DescriptionIcon fontSize="small" style={{ color: "#e53935" }} />

                              </Box>
                            )}
                          </MDBCol>
                        </HtmlTooltip>
                      ))}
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
                          paddingLeft: "0.1rem",
                          marginLeft: '40px',
                          marginTop: '10px'
                        }}
                      >
                        <Button component="label">
                          <div>
                            <AddAPhotoIcon style={{ color: "#adacac" }} />
                          </div>
                          <VisuallyHiddenInput
                            type="file"
                            multiple
                            onChange={(e) => handleFileChange(e)}
                          />
                        </Button>
                      </div>
                    </MDBRow>
                  </>
                  <MDBRow className="mt-3">
                    <MDBCol className="d-flex flex-column align-items-end">
                      <Typography variant="p" component="p">
                        Signature
                      </Typography>
                      {signaturePath && signature ? (
                        <img
                          src={`${signaturePath}${signature}`}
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
                  {/* <MDBRow className="mb-4">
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
                  </MDBRow> */}
                </Box>
              </form>
            </div>
          </div>
        </div>
      </Zoom>
      <ImageModal
        isOpen={isImageModalOpen}
        imageUrl={
          type === 1 && selectedFiles[selectedImageIndex]
            ? URL.createObjectURL(selectedFiles[selectedImageIndex]?.file)
            : selectedImage[selectedImageIndex]
        }
        handleCloseImagePopup={handleCloseImagePopup}
      />

      <Loader open={open} handleClose={handleClose} />
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </div>
  );
}

