import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { MdDevices, MdCastConnected } from "react-icons/md";
import { HiUsers } from "react-icons/hi";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { RiBarChart2Fill } from "react-icons/ri";
import { getBoxData } from "../../api/dashboardApi";
import { Stack } from "@mui/material";
import Loader from "../Loader/Loader";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function DashboardBox() {
  const [dashboardData, setDashboardData] = React.useState(null);
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        handleOpen();
        const response = await getBoxData(); // Call the API function
        if (response?.Status === "Success") {
          const parsedData = JSON.parse(response?.ResultData);
          setDashboardData(parsedData);
        }
        handleClose();
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <Box sx={{ flexGrow: 1, margin: 2 }}>
      <Grid container spacing={1}>
        <Grid
          container
          item
          spacing={2}
          xl={12}
          lg={12}
          md={12}
          sm={12}
          xs={12}
        >
          <React.Fragment>
            <Grid item xl={12 / 5} lg={12 / 5} md={4} sm={6} xs={12}>
              <div
                className="flex-1 mr-1 ml-1 rounded "
                style={{ background: "#189fb5", height: "auto" }}
              >
                <div className="flex-auto p-4">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex-none w-2/3 max-w-full ">
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        padding={1}
                        justifyContent="space-between"
                      >
                        <Box>
                          {" "}
                          <h1 className="font-bold text-4xl text-white pb-2">
                            {" "}
                            {dashboardData?.Table[0]?.ActiveProject}
                          </h1>
                          <p
                            style={{ fontWeight: "bolder" }}
                            className="mb-0 font-sans font-bold leading-normal text-md text-white"
                          >
                            ActiveProject
                          </p>
                        </Box>
                        <Box>
                          {" "}
                          <RiBarChart2Fill
                            style={{ fontSize: "4rem", color: "#148a9d" }}
                          />
                        </Box>
                      </Stack>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xl={12 / 5} lg={12 / 5} md={4} sm={6} xs={12}>
              <div
                className="flex-1 mr-1 ml-1 rounded "
                style={{ background: "#27a844" }}
              >
                <div className="flex-auto p-4">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex-none w-2/3 max-w-full ">
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        padding={1}
                        justifyContent="space-between"
                      >
                        <Box>
                          {" "}
                          <h1 className="font-bold text-4xl text-white pb-2">
                            {dashboardData?.Table1[0]?.NoOfDevice}
                          </h1>
                          <p
                            style={{ fontWeight: "bolder" }}
                            className="mb-0 font-sans font-bold leading-normal text-md text-white"
                          >
                            Active Device
                          </p>
                        </Box>
                        <Box>
                          {" "}
                          <MdDevices
                            style={{ fontSize: "4rem", color: "#228e3b" }}
                          />
                        </Box>
                      </Stack>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xl={12 / 5} lg={12 / 5} md={4} sm={6} xs={12}>
              <div
                className="flex-1 mr-1 ml-1 rounded "
                style={{ background: "#fec007" }}
              >
                <div className="flex-auto p-4">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex-none w-2/3 max-w-full ">
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        padding={1}
                        justifyContent="space-between"
                      >
                        <Box>
                          <h1 className="font-bold text-4xl text-white pb-2">
                            {dashboardData?.Table2[0]?.NoOfEmployees}
                          </h1>
                          <p
                            style={{ fontWeight: "bolder" }}
                            className="mb-0 font-sans font-bold leading-normal text-md text-white"
                          >
                            Total Employees
                          </p>
                        </Box>
                        <Box>
                          {" "}
                          <HiUsers
                            style={{ fontSize: "4rem", color: "#d9a406" }}
                          />
                        </Box>
                      </Stack>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xl={12 / 5} lg={12 / 5} md={4} sm={6} xs={12}>
              <div
                className="flex-1 mr-1 ml-1 rounded "
                style={{ background: "#dc3546" }}
              >
                <div className="flex-auto p-4">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex-none w-2/3 max-w-full ">
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        padding={1}
                        justifyContent="space-between"
                      >
                        <Box>
                          {" "}
                          <h1 className="font-bold text-4xl text-white pb-2">
                            {dashboardData?.Table3[0]?.HseOpen}
                          </h1>
                          <p
                            style={{ fontWeight: "bolder" }}
                            className="mb-0 font-sans font-bold leading-normal text-md text-white"
                          >
                            HSE Open
                          </p>
                        </Box>
                        <Box>
                          {" "}
                          <MdCastConnected
                            style={{ fontSize: "4rem", color: "#bb2d3b" }}
                          />
                        </Box>
                      </Stack>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xl={12 / 5} lg={12 / 5} md={4} sm={6} xs={12}>
              <div
                className="flex-1 mr-1 ml-1 rounded "
                style={{ background: "#1385ff" }}
              >
                <div className="flex-auto p-4">
                  <div className="flex flex-wrap -mx-3">
                    <div className="flex-none w-full max-w-full flex justify-between">
                      <div className="w-2/3 max-w-full">
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          spacing={1}
                          padding={1}
                          justifyContent="space-between"
                        >
                          <Box>
                            {" "}
                            <h1 className="font-bold text-4xl text-white pb-2">
                              {dashboardData?.Table4[0]?.HseClose}
                            </h1>
                            <p
                              style={{ fontWeight: "bolder" }}
                              className="mb-0 font-sans font-bold leading-normal text-md text-white"
                            >
                              HSE Close Out
                            </p>
                          </Box>
                          <Box>
                            {" "}
                            <RiBarChart2Fill
                              style={{ fontSize: "4rem", color: "#0a6ed9" }}
                            />
                          </Box>
                        </Stack>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </React.Fragment>
        </Grid>
      </Grid>
      <Loader open={open} handleClose={handleClose} />
    </Box>
  );
}
