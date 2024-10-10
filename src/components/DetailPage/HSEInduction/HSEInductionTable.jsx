import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Accordion, AccordionDetails, AccordionSummary, Checkbox, FormControlLabel } from "@mui/material";
import { MDBCardHeader } from "mdb-react-ui-kit";

const checkboxStyle = {
  "& .MuiSvgIcon-root": {
      fontSize: 16,
  },
  "& .MuiFormControlLabel-label": {
      fontSize: 14, // Adjust the label font size as needed
  },
};

export default function HSEInductionTable({ data, handleChildData, name, setFeedback, feedback }) {
  const [tableData, setTableData] = React.useState([]);
  console.log('data',data);

  React.useEffect(() => {
    handleChildData(tableData, 1);
  }, [tableData]);

  const fetchData = async () => {
    if (Array.isArray(data) && data.length > 0) {
      setTableData(data);
    } else {
      setTableData([]);
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [data]);

  // Handle checkbox change
  const handleCheckboxChange = (index) => {
    const updatedTableData = [...tableData];
    updatedTableData[index].IsChecked = updatedTableData[index].IsChecked === true ? false : true; // Toggle the checkbox
    setTableData(updatedTableData);
    handleChildData(updatedTableData, 1); // Pass updated data to the parent
  };

  const handleFeedbackCheckboxChange = () => {
    const newFeedback = feedback === 1 ? 0 : 1; // Toggle the feedback value
    setFeedback(newFeedback); // Update the state with the new feedback value
  };

  return (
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
                  padding: 2,
                }}
              >
                <Box sx={{ border: '1px solid GrayText', width: '100%', padding: '8px' }}>
                  {tableData.map((row, index) => (
                    <FormControlLabel
                      key={row.iId}
                      control={
                        <Checkbox
                          checked={row.IsChecked === true}
                          onChange={() => handleCheckboxChange(index)}
                        />
                      }
                      label={`${row.sDescription}`}
                      sx={{...checkboxStyle, display: "block", margin: "8px 0" }}
                    />
                  ))}
                </Box>

                {/* Feedback Section with Checkbox */}
                <Box sx={{ border: '1px solid GrayText', width: '100%', padding: '8px' }}>
                  <Typography sx={{ textAlign: 'center',fontWeight:'bold' }}>Employee’s Feedback</Typography>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={feedback}
                        onChange={handleFeedbackCheckboxChange}
                      />
                    }
                    label="I have understood the topics discussed above and I shall comply with the Company’s HSE requirements. During my work I will take care of my own safety and safety of my colleagues."
                    sx={{...checkboxStyle, marginTop: 1 }}
                  />
                </Box>
              </Paper>
            </AccordionDetails>
          </Accordion>
        ) : null}
      </Box>
    </>
  );
}



