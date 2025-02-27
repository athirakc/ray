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
  const [tableData, setTableData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    handleChildData(tableData, 1);
  }, [tableData]);

  const fetchData = async () => {
    try {
      const response = await getFormData({ FormId: 15, iType: 1 });

      if (response?.Status === "Success" && response?.ResultData) {
        const myObject = JSON.parse(response.ResultData);
        setTableData(myObject);
      } else {
        throw new Error("Failed to fetch data");
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (isChecked, item) => {
    console.log(item);
    console.log(hazard);

    setHazard((prevHazard) => {
      if (isChecked) {
        return [
          ...prevHazard,
          {
            Checked: isChecked,
            Controls: "",
            Description: item.Description,
            Id: 0,
            Image: item?.Image,
            ImagePath: item?.ImagePath,
            ItemId: item?.iId,
            TypeId: item?.Type,
            TypeName: item?.TypeName,
            iTransId: 0,
          },
        ];
      } else {
        return prevHazard.filter((h) => h.ItemId !== item.iId);
      }
    });
  };

  const groupedData = tableData.reduce((acc, item) => {
    if (!acc[item.TypeName]) {
      acc[item.TypeName] = [];
    }
    acc[item.TypeName].push(item);
    return acc;
  }, {});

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
                  <TableContainer component={Paper}>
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
                                  const isChecked = hazard.some(
                                    (h) => h.ItemId === item.iId
                                  );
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
                                          checked={isChecked} // Check based on match
                                          onChange={(e) =>
                                            handleChange(e.target.checked, item)
                                          }
                                        />{" "}
                                        {item.Description}
                                      </Typography>
                                    </React.Fragment>
                                  );
                                })}
                              </TableCell>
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
                              ></TableCell>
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
