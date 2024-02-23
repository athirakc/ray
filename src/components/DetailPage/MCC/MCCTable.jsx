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
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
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
import { Accordion, AccordionDetails, AccordionSummary, Avatar, Button, ButtonGroup, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import Stack from "@mui/material/Stack";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import PhotoIcon from "@mui/icons-material/Photo";
import Loader from "../../Loader/Loader";
import { buttonColors, secondaryColorTheme } from "../../../config";
import { MDBCardHeader } from "mdb-react-ui-kit";

const radioButtonStyle = {
  "& .MuiSvgIcon-root": {
    fontSize: 16,
  },
  "& .MuiFormControlLabel-label": {
    fontSize: 14, // Adjust the label font size as needed
  },

};

function EnhancedTableHead(props) {
  const {
    rowCount,

    rows,
  } = props;

  return (
    <TableHead
      style={{
        background: `${secondaryColorTheme}`,
        position: "sticky",
        top: 0,
      }}
  
    >
      <TableRow>
        {rows.map((header, index) => {
          if (
            header !== "iTransId" &&
            header !== "iTransDtId" &&
            header !== "iItems" &&
            header !== "TypeName" &&
            header !== "iType" &&
            header !== "iId"  && 
            header !== "sImage" &&
            header !== "sPath" &&
            header!== "iSiNo" &&
            header !== "ImagePath" &&
            header !== "iDiscussed"
          ) {
            // Exclude "iId", "iAssetType", and "sAltName" from the header
            return (
              <TableCell
                sx={{ border: "1px solid #ddd" }}
                key={index + header}
                align="center" // Set the alignment to left
                padding="normal"
                scope="row"
              >
                <TableSortLabel sx={{ color: "#fff" }}>{header?.slice(1)}</TableSortLabel>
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

export default function MCCTable({ data, handleChildData, name }) {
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

  const buttonStyle = {
    textTransform: "none", // Set text transform to none for normal case
    color: `${buttonColors}`, // Set text color
    backgroundColor: ` ${secondaryColorTheme}`, // Set background color
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  React.useEffect(() => {
    handleChildData(tableData, 1);
  }, [tableData]);

  const suggestionRistLevel = [
    { iId: 1, sName: "Low" },
    { iId: 2, sName: "Medium" },
    { iId: 3, sName: "High" },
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
    setIsNewPage(false); // Reset the isNewPage state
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

  const handleRowData = (receive, index) => {
    if (index >= 0) {
      const update = [...tableData];
      update[index] = receive;
      setTableData(update);
    } else {
      setTableData((prevTableData) => [...prevTableData, receive]);
    }
    handleCloseModal();
  };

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

  const handleChange = (row, type) => {
    let update = [...tableData];
    update[row].iCompliance = type;
    setTableData([...update]);
  };

  const handleRemark = async (index) => {
    Swal.fire({
      title: "Enter Remarks",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
        maxlength: 200,
      },
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      showCancelButton: true,
      confirmButtonText: `Add`,
      showLoaderOnConfirm: true,
      preConfirm: async (login) => {
        let update = [...tableData];
        update[index].sRemarks = login;
        setTableData([...update]);

        Swal.fire({
          title: `Added`,
          text: `Remark Added.`,
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
      },
    });
  };

  const handleActionTaken = async (index) => {
    Swal.fire({
      title: "Enter Action to be Taken",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
        maxlength: 200,
      },
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      showCancelButton: true,
      confirmButtonText: `Add`,
      showLoaderOnConfirm: true,
      preConfirm: async (login) => {
        let update = [...tableData];
        update[index].sAction_Taken = login;
        setTableData([...update]);

        Swal.fire({
          title: `Added`,
          text: `Action to be Taken Added.`,
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });
      },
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
              <Accordion defaultExpanded >
              <AccordionSummary
                sx={{ paddingBottom: 0, margin: 0 }}
                expandIcon={<ExpandMoreIcon />}
              >
                <MDBCardHeader
                 style={{
                   display: "flex",
                   justifyContent: "flex-start",
                   paddingBottom: 0,
                 }}
               >
                 <Typography
                   variant="h6"
                   component="h6"
                   style={{ fontSize: "16px" }}
                 >
                  {name}
                 </Typography>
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
                  />

                  <TableBody>
                    {tableData.map((row, index1) => {
                      const labelId = `enhanced-table-checkbox-${row.iTransDtId}`;

                      return (
                        <TableRow
                          key={row.iTransDtId}
                          hover
                          className={`table-row `}
                          role="checkbox"
                          tabIndex={-1}
                          sx={{ cursor: "pointer", height: "30px" }} // Adjust the height as needed
                        >
                          {Object.keys(tableData[0]).map((column, index) => {
                            if (
                              column !== "iTransId" &&
                              column !== "iTransDtId" &&
                              column !== "iItems" &&
                              column !== "TypeName" &&
                              column !== "iType" &&
                              column !== "iId" && 
                              column !== "sImage" &&
                              column!== "sPath" &&
                              column !== "iSiNo" &&
                              column !== "ImagePath" &&
                              column !== "iDiscussed"
                            ) {
                              return (
                                <>
                                  {column === "iCompliance" ? (
                                    <TableCell
                                      sx={{
                                        border: "1px solid #ddd",
                                        whiteSpace: "nowrap",
                                      }}
                                      key={row[column]}
                                      component="th"
                                      id={labelId}
                                      scope="row"
                                      padding="none"
                                      align="center"
                                    >
                                      <FormControl>
                                        <RadioGroup
                                          row
                                          aria-labelledby="demo-row-radio-buttons-group-label"
                                          name="row-radio-buttons-group"
                                        >
                                          <FormControlLabel
                                            value="yes"
                                            control={<Radio />}
                                            label="Yes"
                                            sx={radioButtonStyle}
                                            checked={row[column] === 1}
                                            onChange={() =>
                                              handleChange(index1, 1)
                                            }
                                          />
                                          <FormControlLabel
                                            value="no"
                                            control={<Radio />}
                                            label="No"
                                            sx={radioButtonStyle}
                                            checked={row[column] === 2}
                                            onChange={() =>
                                              handleChange(index1, 2)
                                            }
                                          />
                                          <FormControlLabel
                                            value="N/A"
                                            control={<Radio />}
                                            label="N/A"
                                            sx={radioButtonStyle}
                                            checked={row[column] === 3}
                                            onChange={() =>
                                              handleChange(index1, 3)
                                            }
                                          />
                                        </RadioGroup>
                                      </FormControl>
                                    </TableCell>
                                  ) : column === "sRemarks" ? (
                                    <TableCell
                                      sx={{
                                        border: "1px solid #ddd",
                                        whiteSpace: "nowrap",
                                      }}
                                      key={row[column]}
                                      onClick={() => handleRemark(index1)}
                                      component="th"
                                      id={labelId}
                                      scope="row"
                                      padding="normal"
                                      align="center"
                                    >
                                      {row[column]}
                                    </TableCell>
                                  ): column === "sAction_Taken" ? (
                                    <TableCell
                                      sx={{
                                        border: "1px solid #ddd",
                                        whiteSpace: "nowrap",
                                      }}
                                      key={row[column]}
                                      onClick={() => handleActionTaken(index1)}
                                      component="th"
                                      id={labelId}
                                      scope="row"
                                      padding="normal"
                                      align="center"
                                    >
                                      {row[column]}
                                    </TableCell>
                                  ) : column === "sDescription" ? (
                                    <TableCell
                                    sx={{
                                      border: "1px solid #ddd",
                                      whiteSpace: "nowrap",
                                    }}
                                    key={row[column]}
                                    component="th"
                                    id={labelId}
                                    scope="row"
                                    padding="normal"
                                    align="left"
                                  >
                                    {row[column]}
                                  </TableCell>
                                  ) : (
                                    <TableCell
                                      sx={{
                                        border: "1px solid #ddd",
                                        whiteSpace: "nowrap",
                                      }}
                                      key={row[column]}
                                      component="th"
                                      id={labelId}
                                      scope="row"
                                      padding="normal"
                                      align="center"
                                    >
                                      {row[column]}
                                    </TableCell>
                                  )}
                                </>
                              );
                            }
                          })}
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
            </AccordionDetails>
              </Accordion>
          ) : null}
        </Box>
      </>

      <Loader open={open} handleClose={handleClose} />
    </>
  );
}
