import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card,
  CardContent,
  Checkbox,
  Grid,
} from "@mui/material";
import { MDBCardHeader } from "mdb-react-ui-kit";
import { getFormData } from "../../../api/apiCall";
import Loader from "../../Loader/Loader";

export default function PPECard({ PPE, setPPE, handleChildData }) {

  const [loading, setLoading] = React.useState(false);

  const handleChecked = (isChecked, itemId)=>{
    setPPE((prevPPE) =>
        prevPPE.map((item) =>
          item.ItemId === itemId ? { ...item, Required: isChecked } : item
        )
      );
  }

  return (
    <>
      <Box
        sx={{
          width: "auto",
          marginTop: 3,
          zIndex: 1,
          backgroundColor: "#fff",
          borderRadius: 2,
          boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)",
        }}
      >
        {PPE.length > 0 && (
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
                  PPE required as per PPE Matrix
                </Typography>
              </MDBCardHeader>
            </AccordionSummary>
            <AccordionDetails style={{ padding: 0, margin: 0 }}>
              <Paper
                style={{
                  display: "block",
                  maxHeight: "calc(100vh - 400px)",
                  overflowY: "auto",
                  scrollbarWidth: "thin",
                  scrollbarColor: "#888 #f5f5f5",
                  scrollbarTrackColor: "#f5f5f5",
                }}
                sx={{ width: "100%", p: 2 }}
              >
                <Grid container spacing={0.5} justifyContent="flex-start">
                  {PPE.map((item) => (
                    <Grid item key={item?.id} xs={12} sm={4} md={3} lg={2}>
                      <Card
                        sx={{
                          width: "100%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                        }}
                      >
                        <CardContent
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "100%",
                            textAlign: "center",
                            p: 0,
                          }}
                        >
                          <Typography
                            gutterBottom
                            sx={{
                              color: "white",
                              fontSize: 14,
                              backgroundColor: "black",
                              p: 2,
                              width: "100%",
                              textAlign: "center",
                              borderRadius: "4px",
                            }}
                          >
                            <Checkbox
                              sx={{ p: 0, pr: 0.5, pb: 0.3, color: "white" }}
                              size="small"
                              color="info"
                              checked={item?.Required}
                              onChange={(e) =>
                                handleChecked(
                                  e.target.checked,
                                  item?.ItemId
                                )
                              }
                            />
                            {item?.Description}
                          </Typography>

                          <img
                            src={`${item.ImagePath}${item.Image}`}
                            alt="Type Image"
                            style={{
                              width: "70px",
                              height: "70px",
                              objectFit: "contain",
                              marginTop: "10px",
                            }}
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </AccordionDetails>
          </Accordion>
        )}
      </Box>
      <Loader open={loading} handleClose={() => setLoading(false)} />
    </>
  );
}
