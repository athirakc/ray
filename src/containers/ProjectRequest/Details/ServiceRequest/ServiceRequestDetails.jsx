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
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SaveIcon from "@mui/icons-material/Save";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import { buttonColors, secondaryColorTheme } from "../../../../config";
import {
  PostHSE,
  crystalPrint,
  deleteSummary,
  getDetails,
  getPrev_NextDocNo,
  getProject,
} from "../../../../api/apiCall";
import ImageModal from "../../../../components/ImageModal/ImageViewer";
import Swal from "sweetalert2";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import ErrorMessage from "../../../../components/ErrorMessage/ErrorMessage";
import ServiceRequestTable from "./ServiceRequestTable";
import {
  deleteServiceReqSummary,
  getServiceRequestDetails,
  PostServiceRequest,
} from "../../../../api/projectRequestApi";
import AddAPhotoIcon from "@mui/icons-material/AddAPhoto";
import styled from "styled-components";
import DescriptionIcon from "@mui/icons-material/Description";
import Loader from "../../../../components/Loader/Loader";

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

export default function ServiceRequestDetails({
  id,
  action,
  apiName,
  actions,
}) {
  const [body, setBody] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [childData, setChildData] = useState([]);
  const iUser = localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId"))
    : "";
  const [confirm, setConfirm] = useState(1);
  const [status, setStatus] = useState();
  const [date, setDate] = useState("");
  const [narration, setNarration] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [transId, setTransId] = useState(id);
  const [sign, setSign] = useState("");
  const [docNo, setDocNo] = useState("");
  const [warning, setWarning] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedImage, setSelectedImage] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const locations = useLocation();
  const details = locations?.state;

  const HtmlTooltip = styled((props) => (
    <Tooltip {...props} classes={{ popper: props.className }} />
  ))({
    tooltip: {
      backgroundColor: "#f5f5f9",
      maxWidth: "auto",
    },
  });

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
    const fetchData = async () => {
      handleOpen();
      if (transId !== 0 && apiName) {
        const response = await getServiceRequestDetails(
          { iTransId: transId },
          apiName
        );
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
          setBody(myObject.Body);
          setNarration(myObject?.Header[0]?.sNarration || "");
          setDate(formatDate(myObject?.Header[0]?.Date) || "");
          setTransId(myObject?.Header[0]?.iTransId || 0);
          setDocNo(myObject?.Header[0].sDocNo || "");
          setStatus(myObject?.Header[0].iStatus || "");
          if (myObject?.Header[0]?.imageFiles?.length) {
            setSelectedFiles(myObject?.Header[0]?.imageFiles);
          } else {
            setSelectedFiles([]);
          }
          if (myObject?.Header[0]?.sAttachment) {
            const imageArray = myObject?.Header[0]?.sAttachment.split(";");
            const fullImagePathArray = imageArray.map(
              (image) => `${myObject?.Header[0]?.sPath}${image}`
            );
            setSelectedImage(fullImagePathArray);
          }
        }
      } else {
        handleClear();
      }
      handleClose();
    };
    fetchData();
  }, [transId]);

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
    if (!childData.length) emptyFields.push("Add");

    if (emptyFields.length > 0) {
      handleOpenAlert();
      setMessage(` ${emptyFields.join(", ")}.`);
      return;
    }

    let fileNames = "";
    if (selectedImage && selectedImage.length) {
      fileNames = selectedImage
        .map((url) => url.substring(url.lastIndexOf("/") + 1))
        .join(";");
    }

    // 2. Handle NEW images (generate short names)
    const newImageEntries = []; // Stores { file, shortName }
    const newImageNames = []; // Stores short names for new images

    if (selectedFiles?.length) {
      selectedFiles.forEach((file) => {
        const extension = file.file.name.split(".").pop(); // Get file extension
        // Generate unique short name: timestamp + random string + extension
        const shortName = `${Date.now()}_${Math.random()
          .toString(36)
          .substring(2, 8)}.${extension}`;

        newImageEntries.push({ file, shortName });
        newImageNames.push(shortName);
      });
    }

    // 3. Combine existing + new image names
    const allImageNames = [
      ...(fileNames ? fileNames.split(";") : []),
      ...newImageNames,
    ].join(";");

    // Map and transform childData
    const updatedChildData = childData?.map((obj, index) => {
      const filenames = obj?.imageFiles?.map((file) => file.file.name);
      const filenamesString = filenames?.join(";");

      const updatedObj = {
        iSlNo: 0,
        iCompany: obj.iCompany,
        iProject: obj.iProject,
        sDescription: obj.sDescription,
        iParticulars: obj.iParticulars,
        iEmployee: obj.iEmployee,
        iCostCode: obj.iCostCode,
        nRate: obj.nRate,
        nQty: obj.nQty,
        nGross: obj.nGross,
        nNet: obj.nNet,
        iTaxCode: obj.iTaxCode,
        sVat: obj.sVat,
        nTotal: obj.nTotal,
        sAttachment:
          obj.sAttachment +
          (obj.sAttachment && filenamesString
            ? ";" + filenamesString
            : filenamesString),
        sSignature: obj?.sSignature,
        sEmployee: obj.sEmployee,
      };

      if (Array.isArray(obj.imageFiles) && obj.imageFiles.length > 0) {
        updatedObj.imageFiles = obj.imageFiles; // Add imageFiles property only if it is not an empty array
      } else {
        delete updatedObj.imageFiles; // Remove imageFiles property if it is an empty array
      }

      return updatedObj;
    });

    const updatedData = {
      dDate: date,
      sNarration: narration,
      iUser: iUser,
      iTransId: transId,
      bDraft: confirm,
      bWeb: 1,
      sAttachment: allImageNames,
      Body: updatedChildData,
    };

    // Create FormData
    const formData = new FormData();

    // Append JSON data to FormData
    formData.append("data", JSON.stringify(updatedData));

    // Append files to FormData
    updatedChildData.forEach((obj, index) => {
      if (Array.isArray(obj?.imageFiles) && obj?.imageFiles.length > 0) {
        // If imageFiles is an array of File objects and not empty
        obj.imageFiles.forEach((file, fileIndex) => {
          formData.append(`imageFiles[${index}][${fileIndex}]`, file.file);
        });
      }
    });

    newImageEntries.forEach(({ file, shortName }, index) => {
      formData.append(`imageFiles[${index}]`, file.file, shortName); // Third param sets filename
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
          const response = await PostServiceRequest(formData);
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
              text: response.MessageDescription,
              confirmButtonColor: "#3085d6",
            });
          }
        }
      });
    } catch (error) {
      console.error("Error posting data:", error);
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

      // Deduplicate based on file name
      const uniqueFiles = newFiles.filter(
        (file, index, self) =>
          index === self.findIndex((f) => f.file.name === file.file.name)
      );

      return uniqueFiles;
    });

    e.target.value = null;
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

  const handleClear = async () => {
    handleOpen();
    const response = await getPrev_NextDocNo({
      iTransId: 0,
      iType: 3,
      iForm: 1,
      iUser,
    });
    if (response.Status === "Success") {
      const myObject = JSON.parse(response.ResultData);
      setDocNo(myObject[0].sDocNo);
    }
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;
    setBody((prevBody) => (prevBody === -1 ? 0 : -1));
    setNarration("");
    setDate(formattedDate);
    setTransId(0);
    setSelectedFiles([]);
    setSelectedImage([]);
    handleClose();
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
        const response = await deleteServiceReqSummary(
          {
            iTransId: transId,
            User: iUser,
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
      iForm: 16,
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
    const response = await crystalPrint({ iTransId: id, iFormtype: 16 });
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
    <>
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
              status == 0,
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
            {renderButton(
              11,
              "Print",
              () => handlePrint(transId),
              <PrintIcon />,
              transId === 0
            )}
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
          className="text-center"
          style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
        >
          <>
            <div>
              <Accordion defaultExpanded sx={{ padding: 0, margin: 0 }}>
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
                        size="small"
                        autoComplete="off"
                        label="Document Number"
                        value={docNo}
                        onChange={(e) => setDocNo(e.target.value)}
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
                <AccordionDetails style={{ padding: 0, margin: 0 }}>
                  <MDBCardBody>
                    <MDBRow className="g-2">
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
                          <MDBTextArea
                            required
                            id={`form3Example`}
                            type="text"
                            autoComplete="off"
                            label="Narration *"
                            maxLength={200}
                            size="small"
                            onChange={(e) => setNarration(e.target.value)}
                            value={narration}
                            multiple={true}
                            labelStyle={{
                              fontSize: "15px",
                            }}
                          />
                        </div>
                      </MDBCol>
                      <>
                        {selectedImage.map((fileUrl, index) => {
                          const isImage = /\.(jpg|jpeg|png|gif|bmp)$/i.test(
                            fileUrl
                          );
                          const isFile = /\.(pdf|doc|docx|xls|xlsx|txt)$/i.test(
                            fileUrl
                          );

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
                                    onClick={() =>
                                      window.open(fileUrl, "_blank")
                                    }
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
                                    width: "70px",
                                    cursor: "pointer",
                                    marginRight: 2,
                                  }}
                                />
                              ) : (
                                <Box
                                  onClick={() =>
                                    window.open(
                                      URL.createObjectURL(file),
                                      "_blank"
                                    )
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
                                    // padding: "2px",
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
                                  Attachment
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
                </AccordionDetails>
              </Accordion>
            </div>
          </>
        </MDBCard>

        <ServiceRequestTable data={body} handleChildData={handleChildData} />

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
      </form>
      <ErrorMessage
        open={warning}
        handleClose={handleCloseAlert}
        message={message}
      />
    </>
  );
}
