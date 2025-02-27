import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Checkbox,
  Divider,
} from "@mui/material";
import { secondaryColorTheme } from "../../../config";
import { MDBCardHeader } from "mdb-react-ui-kit";
import { getFormData } from "../../../api/apiCall";
import Loader from "../../Loader/Loader";
import Swal from "sweetalert2";

const radioButtonStyle = {
  "& .MuiSvgIcon-root": {
    fontSize: 16,
  },
  "& .MuiFormControlLabel-label": {
    fontSize: 14, // Adjust the label font size as needed
  },
};

function EnhancedTableHead(props) {
  const { rows } = props;

  return (
    <TableHead
      style={{
        background: `${secondaryColorTheme}`,
        top: 0,
        position: "sticky",
        zIndex: 1,
      }}
    >
      <TableRow>
        {rows.map((header, index) => {
          if (header !== "iId") {
            // Exclude "iId", "iAssetType", and "sAltName" from the header
            return (
              <TableCell
                sx={{
                  border: "1px solid #ddd",
                  whiteSpace: "nowrap",
                  color: "white",
                  cursor: "pointer",
                }}
                key={index + header}
                align="center" // Set the alignment to left
                padding="normal"
                scope="row"
              >
                {header}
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

export default function HazardTable({ hazard, handleChildData, setHazard }) {
  const [loading, setLoading] = React.useState(false);

  const handleChange = (isChecked, itemId) => {
    setHazard((prevHazard) =>
      prevHazard.map((item) =>
        item.ItemId === itemId ? { ...item, Checked: isChecked } : item
      )
    );
  };

  const groupedData = hazard.reduce((acc, item) => {
    if (!acc[item.TypeName]) {
      acc[item.TypeName] = [];
    }
    acc[item.TypeName].push(item);
    return acc;
  }, {});

  const handleRemark = async (type) => {
    Swal.fire({
      title: "Enter New Control Measures to address hazards/risks",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
        maxlength: 200,
      },
      inputValue: type?.Controls,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      showCancelButton: true,
      confirmButtonText: `Add`,
      showLoaderOnConfirm: true,
      preConfirm: async (login) => {
        setHazard((prevHazard) =>
          prevHazard.map((item) =>
            item.TypeId === type?.TypeId ? { ...item, Controls: login } : item
          )
        );

        Swal.fire({
          title: `Added`,
          text: `New Control Measures to address hazards/risks Added.`,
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
          {hazard && hazard.length > 0 ? (
            <Accordion defaultExpanded>
              <AccordionSummary
                sx={{ paddingBottom: 0, marginLeft: 2 }}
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
                    Risk Assessment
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
                      maxHeight: "calc(100vh - 250px)",
                      overflowY: "auto",
                      scrollbarWidth: "thin",
                      scrollbarColor: "#888 #f5f5f5",
                      scrollbarTrackColor: "#f5f5f5",
                    }}
                    component={Paper}
                  >
                    <Table sx={{ minWidth: 650 }} aria-label="hazard table">
                      {/* Table Head */}
                      <TableHead
                        style={{
                          background: `${secondaryColorTheme}`,
                          top: 0,
                          position: "sticky",
                          zIndex: 1,
                        }}
                      >
                        <TableRow>
                          <TableCell
                            sx={{
                              border: "1px solid #ddd",
                              whiteSpace: "nowrap",
                              color: "white",
                              cursor: "pointer",
                              m: 0,
                              p: 0.5,
                            }}
                            align="center" // Set the alignment to left
                            scope="row"
                          ></TableCell>
                          <TableCell
                            sx={{
                              border: "1px solid #ddd",
                              whiteSpace: "nowrap",
                              color: "white",
                              cursor: "pointer",
                              m: 0,
                              p: 0.5,
                            }}
                            align="center" // Set the alignment to left
                            scope="row"
                          >
                            Hazard
                          </TableCell>
                          <TableCell
                            sx={{
                              border: "1px solid #ddd",
                              whiteSpace: "nowrap",
                              color: "white",
                              cursor: "pointer",
                              m: 0,
                              p: 0.5,
                            }}
                            align="center" // Set the alignment to left
                            scope="row"
                          >
                            New Control Measures to address hazards/risks
                          </TableCell>
                        </TableRow>
                      </TableHead>

                      {/* Table Body */}
                      <TableBody>
                        {Object.entries(groupedData).map(
                          ([typeName, items], index) => (
                            <TableRow
                              key={index}
                              hover
                              sx={{ cursor: "pointer", height: "30px" }}
                            >
                              {/* Type Name & Image in a Single Cell (Merged Row) */}
                              <TableCell
                                sx={{
                                  padding: "5px",
                                  border: "1px solid #ddd",
                                  whiteSpace: "nowrap",
                                  fontWeight: "bold",
                                  minWidth: "200px",
                                  textAlign: "center",
                                  verticalAlign: "center",
                                }}
                                rowSpan={1}
                              >
                                <img
                                  src={`${items[0].ImagePath}${items[0].Image}`}
                                  alt="Type Image"
                                  style={{
                                    width: "50px",
                                    height: "50px",
                                    objectFit: "contain",
                                    marginBottom: "5px",
                                  }}
                                />
                              </TableCell>

                              {/* Description Column with Multiple Rows Inside a Single Cell */}
                              <TableCell
                                sx={{
                                  padding: "0px",
                                  paddingLeft: "5px",
                                  border: "1px solid #ddd",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  textAlign: "left",
                                }}
                              >
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: "bold" }}
                                >
                                  {typeName}
                                </Typography>

                                {items.map((item, idx) => {
                                  return (
                                    <React.Fragment key={idx}>
                                      <Divider
                                        sx={{ border: "1px solid #ddd" }}
                                      />
                                      <Typography
                                        variant="body2"
                                        sx={{ display: "block" }}
                                      >
                                        <Checkbox
                                          sx={{ p: 0 }}
                                          size="small"
                                          checked={item?.Checked} // Check based on match
                                          onChange={(e) =>
                                            handleChange(
                                              e.target.checked,
                                              item?.ItemId
                                            )
                                          }
                                        />{" "}
                                        {item.Description}
                                      </Typography>
                                    </React.Fragment>
                                  );
                                })}
                              </TableCell>
                              <TableCell
                                onClick={() => handleRemark(items[0])}
                                sx={{
                                  padding: "5px",
                                  border: "1px solid #ddd",
                                  whiteSpace: "nowrap",
                                  minWidth: "200px",
                                  textAlign: "center",
                                  verticalAlign: "center",
                                }}
                                rowSpan={1}
                              >
                                {items[0]?.Controls}
                              </TableCell>
                            </TableRow>
                          )
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </AccordionDetails>
            </Accordion>
          ) : null}
        </Box>
        <Loader open={loading} handleClose={() => setLoading(false)} />
      </>
    </>
  );
}
