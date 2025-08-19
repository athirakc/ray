import * as React from "react";
import PropTypes from "prop-types";
import { alpha, styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SettingsIcon from "@mui/icons-material/Settings";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { visuallyHidden } from "@mui/utils";
import Loader from "../../../../components/Loader/Loader";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Button,
  ButtonGroup,
  TextField,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Stack from "@mui/material/Stack";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { buttonColors, secondaryColorTheme } from "../../../../config";
import { MDBCardHeader } from "mdb-react-ui-kit";
import IncidentModal from "./IncidentModal";

function EnhancedTableHead(props) {
  const {
    rowCount,

    rows,
    setDisplay,
    display,
  } = props;



  return (
    <TableHead
      style={{
        background: `${secondaryColorTheme}`,
        position: "sticky",
        top: 0,
        zIndex: "1",
      }}
    >
      <TableRow>
        <TableCell
          onClick={() => setDisplay(!display)}
          sx={{
            border: "1px solid #ddd",
            whiteSpace: "nowrap",
            color: "white",
            cursor: "pointer",
          }}
          align="center" 
        >
          Sl No
        </TableCell>
        <TableCell
          onClick={() => setDisplay(!display)}
          sx={{
            border: "1px solid #ddd",
            whiteSpace: "nowrap",
            color: "white",
            cursor: "pointer",
          }}
          component="th"
          scope="row"
          padding="normal"
          align="center"
        >
          Conditions
        </TableCell>
        {rows.map((header, index) => {
          if (
            header !== "iTransId" &&
            header !== "iSlNo" &&
            header !== "iTransDtId" &&
            header !== "sPath" &&
            header !== "sImages" &&
            header !== "sAttachment" &&
            header !== "imageFiles" &&
            header !== "sSignature" &&
            header !== "iCostCode" &&
            header !== "iCompany" &&
            header !== "iProject" &&
            header !== "iParticulars" &&
            header !== "iTaxCode" &&
            header !== "nNet"&&
            header !== "iEmployee" &&
            header !== "iAction" &&
            header !== "iResponsible"
          ) {
            return (
              <TableCell
                sx={{
                  border: "1px solid #ddd",
                  color: "white",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
                key={index + header}
                align="left" 
                padding="normal"
                onClick={() => setDisplay(!display)}
              >
                {header === "TargetDate" ? header : header?.slice(1)}
              </TableCell>
            );
          }
        })}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  onRequestSort: PropTypes.func.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export default function IncidentFormTable({ data, handleChildData }) {

  const iUser = localStorage.getItem("userId");
  const location = useLocation();
  const details = location.state;

  const [page, setPage] = React.useState(0);
  const [dense, setDense] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [navigate, setNavigate] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [popup, setPopup] = React.useState();
  const [isNewPage, setIsNewPage] = React.useState(false);
  const [childData, setChildData] = React.useState();
  const [tableData, setTableData] = React.useState([]);
  const [rowIndex, setRowIndex] = React.useState(-1);
  const [display, setDisplay] = React.useState(false);

  const buttonStyle = {
    textTransform: "none", 
    color: `${buttonColors}`, 
    backgroundColor: ` ${secondaryColorTheme}`, 
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  const suggestionRistLevel = [
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
  ];

  const suggestionTaxCode = [
    { iId: 1, sName: "NA", sCode: 0 },
    { iId: 2, sName: "SR", sCode: 5 },
  ];

  const fetchData = async () => {
    if (Array.isArray(data) && data.length > 0) {
      setTableData(data);
    } else {
      setTableData([]);
      setPopup([]);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [data]);

// React.useEffect(() => {
//   handleChildData(tableData);
// }, [tableData]);


  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleEdit = async (e, row, index) => {
    setPopup(row);
    setIsModalOpen(true);
    setRowIndex(index);
  };

  const handleNewPage = () => {
    setRowIndex(-1);
    setIsNewPage(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsNewPage(false); 
  };

  const HtmlTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: "#f5f5f9",
      color: "rgba(0, 0, 0, 0.87)",
      maxWidth: "auto",
      fontSize: theme.typography.pxToRem(12),
      border: "1px solid #dadde9",
    },
  }));

const handleRowData = (receive, editIndex) => {
  try {
    console.log("resive", receive);

    const rowData = {
      iSlNo: editIndex >= 0 ? tableData[editIndex].iSlNo : tableData.length + 1,
      sCloseDate: receive?.sCloseDate || "",
      sActionBy_Code: receive?.sResponsibleCode || "",
      sResponsible:  receive?.sResponsible || " ",
      sResponsibleCode: receive?.sResponsibleCode || "",
      sAction_Des: receive?.sAction_Des || "",
      iAction: receive?.iAction,
      iResponsible: receive?.iResponsible,
    };

    let updatedData;
    if (editIndex >= 0) {
      // Update existing row
      updatedData = [...tableData];
      updatedData[editIndex] = rowData;
    } else {
      // Add new row
      updatedData = [...tableData, rowData];
    }

    console.log("Data updated:", rowData);
    setTableData(updatedData);
    handleChildData(updatedData); 
    setIsModalOpen(false);
  } catch (error) {
    console.error("Error in handleRowData:", error);
    alert("Something went wrong while saving.");
  }
};


React.useEffect(() => {
  console.log("tableData changed:", tableData);
  // alert("Updated!");
}, [tableData]);



  const handleDeleteRow = (e, index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this!",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.value) {
        const newDoc = [...tableData];
        newDoc.splice(index, 1);
        setTableData([...newDoc]);
        Swal.fire({
          title: "Deleted",
          text: "Your file has been deleted!",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  return (
    <>
      <>
        <Box
          sx={{
            width: "auto",
            marginTop: 3,
            zIndex: 1,
            backgroundColor: "#ffff",
            borderRadius: 2,
            boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
          }}
        >
          {tableData && tableData.length > 0 ? (
            <>
              <div>
                <Accordion defaultExpanded sx={{ padding: 0, margin: 0 }}>
                  <AccordionSummary
                    sx={{ paddingBottom: 0, marginLeft: 1 }}
                    expandIcon={<ExpandMoreIcon />}
                  >
                    <MDBCardHeader
                      style={{
                        display: "flex",
                        justifyContent: "flex-start",
                        paddingBottom: 0,
                      }}
                    >
                      
                    </MDBCardHeader>
                  </AccordionSummary>
                  <AccordionDetails style={{ padding: 0, margin: 0 }}>
                    <Paper
                      sx={{
                        width: "100%",
                      }}
                    >
                      <TableContainer
                        style={{
                          display: "block",
                          maxHeight: "calc(100vh - 400px)",
                          overflowY: "auto",
                          scrollbarWidth: "thin",
                          scrollbarColor: "#888 #f5f5f5",
                          scrollbarTrackColor: "#f5f5f5",
                        }}
                      >
                        <Table
                          sx={{ minWidth: 750 }}
                          aria-labelledby="tableTitle"
                          size={dense ? "small" : "medium"}
                        >
                          <EnhancedTableHead
                            rowCount={tableData.length}
                            rows={Object.keys(tableData[0])}
                            setDisplay={setDisplay}
                            display={display}
                          />

                          <TableBody>
  {tableData.map((row, index) => {
    const labelId = `enhanced-table-checkbox-${row.iTransDtId || index}`;
    return (
      <TableRow
        key={`${row.iTransDtId || index}-${index}`}
        hover
        className="table-row"
        role="checkbox"
        tabIndex={-1}
        sx={{ cursor: "pointer" }}
        onDoubleClick={(e) => handleEdit(e, row, index)}
      >
        <TableCell
          sx={{ border: "1px solid #ddd", whiteSpace: "nowrap" }}
          align="center"
        >
          {index + 1}
        </TableCell>

        <TableCell
          sx={{
            padding: 0.5,
            border: "1px solid #ddd",
            minWidth: "100px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          align="center"
        >
          <HtmlTooltip
            title={
              <>
                <Tooltip title="Add row">
                  <IconButton
                    onClick={handleNewPage}
                    size="small"
                    style={{
                      color: buttonColors,
                      backgroundColor: secondaryColorTheme,
                      marginRight: 2,
                    }}
                  >
                    <AddIcon style={{ fontSize: "16px" }} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Edit row">
                  <IconButton
                    onClick={(e) => handleEdit(e, row, index)}
                    size="small"
                    style={{
                      color: buttonColors,
                      backgroundColor: secondaryColorTheme,
                      marginRight: 2,
                    }}
                  >
                    <EditIcon style={{ fontSize: "16px" }} />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete row">
                  <IconButton
                    onClick={(e) => handleDeleteRow(e, index)}
                    size="small"
                    style={{
                      color: buttonColors,
                      backgroundColor: secondaryColorTheme,
                      marginRight: 2,
                    }}
                  >
                    <DeleteIcon style={{ fontSize: "16px" }} />
                  </IconButton>
                </Tooltip>
              </>
            }
          >
            <Avatar
              sx={{
                bgcolor: secondaryColorTheme,
                width: 25,
                height: 25,
              }}
            >
              <SettingsIcon
                style={{
                  color: buttonColors,
                  fontSize: 16,
                }}
              />
            </Avatar>
          </HtmlTooltip>
        </TableCell>

        {/* Render your specific fields */}
        <TableCell>{row?.sCloseDate || ""}</TableCell>
        <TableCell>{row?.sActionBy_Code || ""}</TableCell>
        <TableCell>{row?.sResponsible || ""}</TableCell>
        <TableCell>{row?.sResponsibleCode || ""}</TableCell>
        <TableCell>{row?.sAction_Des || ""}</TableCell>


        
      </TableRow>
    );
  })}
</TableBody>

                        </Table>
                      </TableContainer>
                    </Paper>
                  </AccordionDetails>
                </Accordion>
              </div>
            </>
          ) : (
            <>
              <div
                className="file-upload-container"
                onClick={handleOpenModal}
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
                    <AddIcon style={{ color: "#4f4f4f" }} />
                    <h3
                      style={{
                        fontSize: "0.6rem",
                        color: "#4f4f4f",
                      }}
                    >
                      Add
                    </h3>
                  </div>
                </Button>
              </div>
            </>
          )}
        </Box>
      </>
      <IncidentModal
        isOpen={isModalOpen}
        data={isNewPage ? null : popup}
        handleCloseModal={handleCloseModal}
        handleRowData={handleRowData}
        rowIndex={rowIndex}
      />
      <Loader open={open} handleClose={handleClose} />
    </>
  );
}
