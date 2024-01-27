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
import Loader from "../Loader/Loader";
import { Avatar, Button, ButtonGroup, TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import Stack from "@mui/material/Stack";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import DetailPage from "../DetailPage/DetailPage";
import Header from "../Header/Header";
import { buttonColors, secondaryColorTheme } from "../../config";
import Modal from "./Modal";
import PhotoIcon from "@mui/icons-material/Photo";

function EnhancedTableHead(props) {
  const {
    numSelected,
    rowCount,

    rows,
  } = props;

  return (
    <TableHead
      style={{
        background: `${secondaryColorTheme}`,
        position: "sticky",
        top: 0,
        zIndex: "0.5",
      }}
    >
      <TableRow>
        <TableCell
          sx={{
            border: "1px solid #ddd",
            whiteSpace: "nowrap",
          }}
          align="left" // Set the alignment to left
        >
          <TableSortLabel sx={{ color: "#fff" }}>Sl No</TableSortLabel>
        </TableCell>
        <TableCell
          sx={{
            border: "1px solid #ddd",
            whiteSpace: "nowrap",
          }}
          component="th"
          scope="row"
          padding="normal"
          align="center"
        >
          <TableSortLabel sx={{ color: "#fff" }}>Action</TableSortLabel>
        </TableCell>
        {rows.map((header, index) => {
          if (
            header !== "iTransId" &&
            header !== "sNarration" &&
            header !== "iTransDtId"
          ) {
            // Exclude "iId", "iAssetType", and "sAltName" from the header
            return (
              <TableCell
                sx={{ border: "1px solid #ddd" }}
                key={index + header}
                align="center" // Set the alignment to left
                padding="normal"
              >
                <TableSortLabel sx={{ color: "#fff" }}>{header}</TableSortLabel>
              </TableCell>
            );
          }
        })}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export default function DetailsTable({ data }) {
  const iUser = localStorage.getItem("userId");
  const location = useLocation();
  const details = location.state;
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [dense, setDense] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [navigate, setNavigate] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [popup, setPopup] = React.useState();
  const [isNewPage, setIsNewPage] = React.useState(false);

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

  const fetchData = async () => {
    handleOpen();

    handleClose();
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleEdit = async (e, row) => {
    setPopup(row);
    setIsModalOpen(true);
  };

  const handleNewPage = () => {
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
      maxWidth: 220,
      fontSize: theme.typography.pxToRem(12),
      border: "1px solid #dadde9",
    },
  }));

  const handleImage = ()=>{
    
  }

  return (
    <>
      <>
        <Box
          sx={{
            width: "auto",
            marginTop: 3,
            padding: 3,

            zIndex: 1,
            backgroundColor: "#ffff",
            borderRadius: 2,
            boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
          }}
        >
          {data.length > 0 ? (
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
                    numSelected={Object.keys(selected).length}
                    rowCount={data.length}
                    rows={Object.keys(data[0])}
                  />

                  <TableBody>
                    {data.map((row, index) => {
                      const labelId = `enhanced-table-checkbox-${index}`;

                      return (
                        <TableRow
                          hover
                          className={`table-row `}
                          role="checkbox"
                          tabIndex={-1}
                          key={row.iTransId}
                          sx={{ cursor: "pointer" }}
                        >
                          <TableCell
                            sx={{
                              border: "1px solid #ddd",
                              whiteSpace: "nowrap",
                            }}
                            align="center"
                          >
                            {index + 1}
                          </TableCell>
                          <TableCell
                            sx={{
                              border: "1px solid #ddd",
                              whiteSpace: "nowrap",
                              display: "flex",
                              justifyContent: "center", // Center the content horizontally
                            }}
                            align="center"
                          >
                            <HtmlTooltip
                              title={
                                <React.Fragment>
                                  <Tooltip title="Add row">
                                    <IconButton
                                      onClick={handleNewPage}
                                      size="small"
                                      style={{
                                        color: `${buttonColors}`, // Set text color
                                        backgroundColor: ` ${secondaryColorTheme}`,
                                        marginRight: 2,
                                      }}
                                    >
                                      <AddIcon style={{ fontSize: "16px" }} />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Edit row">
                                    <IconButton
                                      onClick={(e) => handleEdit(e, row)}
                                      size="small"
                                      style={{
                                        color: `${buttonColors}`, // Set text color
                                        backgroundColor: ` ${secondaryColorTheme}`,
                                        marginRight: 2,
                                      }}
                                    >
                                      <EditIcon style={{ fontSize: "16px" }} />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Delete row">
                                    <IconButton
                                      size="small"
                                      style={{
                                        color: `${buttonColors}`, // Set text color
                                        backgroundColor: ` ${secondaryColorTheme}`,
                                        marginRight: 2,
                                      }}
                                    >
                                      <DeleteIcon
                                        style={{ fontSize: "16px" }}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                </React.Fragment>
                              }
                            >
                              <Avatar
                                sx={{
                                  bgcolor: ` ${secondaryColorTheme}`,
                                  width: 25,
                                  height: 25,
                                }}
                              >
                                <SettingsIcon
                                  style={{
                                    color: `${buttonColors}`,
                                    fontSize: 16,
                                  }}
                                />
                              </Avatar>
                            </HtmlTooltip>
                          </TableCell>
                          {Object.keys(data[0]).map((column, index) => {
                            if (
                              column !== "iTransId" &&
                              column !== "sNarration" &&
                              column !== "iTransDtId"
                            ) {
                              return (
                                <>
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
                                    {column === "sImages" ||
                                    column === "sPath" ? (
                                      <>
                                        <div
                                          style={{ cursor: "pointer" }}
                                        >
                                          <PhotoIcon
                                            style={{
                                              color: `${secondaryColorTheme}`,
                                              fontSize:16,
                                            }}
                                          />
                                        </div>
                                      </>
                                    ) : (
                                      row[column]
                                    )}
                                  </TableCell>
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
          ) : (
            <>
              <Stack
                direction="row"
                spacing={1}
                padding={1}
                justifyContent="flex-center"
              >
                <Button
                  onClick={handleOpenModal}
                  variant="contained"
                  startIcon={<AddIcon />}
                  style={buttonStyle}
                >
                  Add
                </Button>
              </Stack>
            </>
          )}
        </Box>
      </>
      <Modal
        isOpen={isModalOpen}
        data={isNewPage ? null : popup}
        handleCloseModal={handleCloseModal}
      />
      <Loader open={open} handleClose={handleClose} />
    </>
  );
}
