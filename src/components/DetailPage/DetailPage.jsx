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
} from "mdb-react-ui-kit";
import { Autocomplete, Box, Button, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import Loader from "../Loader/Loader";
import SaveIcon from "@mui/icons-material/Save";
import { buttonColors, secondaryColorTheme } from "../../config";
import { getDetails, getProject } from "../../api/apiCall";
import DetailsTable from "./DetailsTable";
import AutoComplete from "../AutoComplete/AutoComplete";

const buttonStyle = {
  textTransform: "none", // Set text transform to none for normal case
  color: `${secondaryColorTheme}`, // Set text color
  backgroundColor: `${buttonColors}`, // Set background color
  boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
};

export default function DetailPage({ id, action, apiName }) {
  const [body, setBody] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [childData, setChildData] = useState([]);
  const formFields = ["Project", "Project Details", "Location", "Date", "iProject"];
  const iUser = localStorage.getItem("userId");
  const [formData, setFormData] = useState({});
  const [stock, setStock] = useState(false);
  const [receipt, setReceipt] = useState(false);

  const handleInputChange = (e, fieldName) => {
    setFormData({
      ...formData,
      [fieldName]: e.target.value,
    });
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
      if (id !== 0 && apiName) {
        const response = await getDetails({ iTransId: id }, apiName);
        if (response.Status === "Success") {
          const myObject = JSON.parse(response.ResultData);
    
          setBody(myObject.Body);
          setFormData({
            Project: myObject?.Header[0]?.Project || "",
            "Project Details": myObject?.Header[0]?.sProjectDes || "",
            Location: myObject?.Header[0]?.sLocation || "",
            Date: formatDate(myObject?.Header[0]?.Date) || "",
            iTransId : myObject?.Header[0]?.iTransId || 0,
            iProject : myObject?.Header[0]?.iProject|| 0
          });
        }
      }else{
        handleClear()
      }
      handleClose();
    };
    fetchData();
  }, []);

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

  const handleSave = () => {
    const updatedChildData = childData.map(obj => {
      obj.ActionBy = obj.iActionBy;
      obj.ActionReq = obj.sActionReq;
      obj.Observation = obj.sObservation;
      obj.RiskLevel = obj.iRiskLevel;
      obj.Images = obj.sImages
      obj.imageFile = obj.sPath
      delete obj.iActionBy;
      delete obj.sActionReq;
      delete obj.sObservation;
      delete obj.iRiskLevel;
      delete obj.sImages;
      delete obj.sPath
      return obj;
    });;
   
    const updatedData = {
      DocDate: formData.Date,
      Project: formData.iProject,
      ProjectDes: formData["Project Details"],
      Location: formData.Location,
      UserId: iUser,
      iTransId: formData.iTransId,
      Body:updatedChildData
    };
    console.log(updatedData);
  };
  
  const handleClear = () => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(currentDate.getDate()).padStart(2, "0");
     const formattedDate = `${year}-${month}-${day}`;
    setFormData({
      Project: "",
      "Project Details": "",
      Location: "",
      iProject: 0,
      Date: formattedDate,
      iTransId:0,
    });
    
    setBody((prevBody) => (prevBody === -1 ? 0 : -1));
  };

  const handleChildData = (data)=>{
     setChildData(data)
  }
  return (
    <>
      <Stack direction="row" spacing={1} padding={1} justifyContent="flex-end">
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
          variant="contained"
          startIcon={<DeleteIcon />}
          style={buttonStyle}
        >
          Delete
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
      </Stack>
      <MDBCard
        className="text-center "
        style={{ boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", zIndex: 1 }}
      >
        <MDBCardBody>
          <form>
            <MDBRow>
              {formFields.map((label, index) => (
                <MDBCol key={index} lg="3" md="4" sm="6" xs="12">
                  <div className="mb-3">
                    {label === "Date" ? (
                      <MDBInput
                        id={`form3Example${index + 1}`}
                        label={label}
                        type="date"
                        size="small"
                        value={formData[label] || ""}
                        onChange={(e) => handleInputChange(e, label)}
                      />
                    ) : label === "iTransId" || label === "iProject"? (
                     null
                    )  : label === "Project" ? (
                      <AutoComplete
                        value={formData[label]}
                        apiName={getProject}
                        onChangeId={(newValue) =>
                          handleInputChange(
                            { target: { value: newValue } },
                            "iProject"
                          )
                        }
                        onChangeDes={(newValue) =>
                          handleInputChange(
                            { target: { value: newValue } },
                            "Project Details"
                          )
                        }
                        onChangeName={(newValue) =>
                          handleInputChange(
                            { target: { value: newValue } },
                            "Project"
                          )
                        }
                      />
                    ) : (
                      <MDBInput
                        size="small"
                        id={`form3Example${index + 1}`}
                        label={label}
                        type="text"
                        value={formData[label] || ""}
                        onChange={(e) => handleInputChange(e, label)}
                      />
                    )}
                  </div>
                </MDBCol>
              ))}
            </MDBRow>
          </form>
        </MDBCardBody>
      </MDBCard>
   {/* <DetailsTable data={body} handleChildData={handleChildData} /> */}
   

   <Loader open={open} handleClose={handleClose} />
    </>
  );
}
