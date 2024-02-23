import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import {
  MdDevices,
  MdCastConnected,
  MdScreenshotMonitor,
} from "react-icons/md";
import { HiUsers } from "react-icons/hi";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { RiBarChart2Fill } from "react-icons/ri";
import { getBoxData } from "../../api/dashboardApi";

const CustomPaper = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: theme.palette.text.secondary,
  }));
  
  const DashboardItem = ({ title, value, icon, color }) => (
    <CustomPaper style={{ background: color }}>
      <Box sx={{ flexGrow: 1 }} className="flex-auto p-4">
        <div className="flex flex-wrap -mx-3">
          <div className="flex-none w-2/3 max-w-full px-3">
            <div>
              <h1 className="font-bold text-4xl text-white pb-2">{value}</h1>
              <p className="mb-0 font-sans font-bold leading-normal text-md text-white">
                {title}
              </p>
            </div>
          </div>
          <div className="w-4/12 max-w-full px-3 ml-auto text-center flex items-center justify-center">
            <i className={`text-6xl ${icon}`} style={{ color: color }} />  
          </div>
        </div>
      </Box>
    </CustomPaper>
  );

export default function DashboardBox() {
  const [dashboardData, setDashboardData] = React.useState(null);
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getBoxData(); // Call the API function
        if (response.Status === "Success") {
          const parsedData = JSON.parse(response.ResultData);
          setDashboardData(parsedData);
        } else {
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <DashboardItem
            title="Active Project"
            value="---"
            icon={<RiBarChart2Fill />}
            color="#189fb5"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <DashboardItem
            title="Active Device"
            value="---"
            icon={<MdDevices />}
            color="#27a844"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <DashboardItem
            title="Total Employees"
            value="---"
            icon={<HiUsers />}
            color="#fec007"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <DashboardItem
            title="HSE Open"
            value="---"
            icon={<MdCastConnected />}
            color="#dc3546"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <DashboardItem
            title="HSE Close Out"
            value="---"
            icon={<MdScreenshotMonitor />}
            color="#1385ff"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
