import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import { getAttendanceProject } from "../../api/apiCall";
import { Box, Button } from "@mui/material";
import { Circle, MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import customIconUrl from "../../assets/images/location.png";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Loader from "../Loader/Loader";
import Footer from "../Footer/Footer";
import CachedIcon from "@mui/icons-material/Cached";

// Create a new icon instance
const customIcon = new L.Icon({
  iconUrl: customIconUrl,
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
});

export default function AttendanceManagerProject() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState({}); // State to store addresses

  const handleLoaderClose = () => {
    setLoading(false);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getAttendanceProject({});
      if (response?.Status === "Success") {
        const myObject = JSON.parse(response?.ResultData);
        setData(myObject);
        await fetchAddresses(myObject); // Fetch addresses after data is set
      } else {
        throw new Error("Failed to fetch data");
      }
    } catch (error) {
      console.error(error);
    } finally {
      handleLoaderClose();
    }
  };

  const fetchAddresses = async (data) => {
    const newAddresses = {};
    for (const item of data) {
      if (item.Location) {
        const [latitude, longitude] = item.Location.split(/[ ,]+/).map(Number);
        const address = await getAddressFromLatLon(latitude, longitude);
        const key = `${latitude},${longitude}`;
        newAddresses[key] = address; // Store address with its location key
      }
    }
    setAddresses(newAddresses);
  };

  const getAddressFromLatLon = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await response.json();
      if (data?.address) {
        return data.address; // This will return the address object with details like city, country, etc.
      } else {
        throw new Error("No address found for the coordinates");
      }
    } catch (error) {
      console.error("Error getting address:", error);
      return null;
    }
  };

  useEffect(() => {
    fetchData();

    // Other useEffect logic for polling...
  }, []);

  const groupedData = data.reduce((acc, item) => {
    if (item.Location) {
      const [latitude, longitude] = item.Location.split(/[ ,]+/).map(Number);
      const project = item.Project;

      if (!acc[project]) {
        acc[project] = {};
      }

      const locationKey = `${latitude},${longitude}`;
      if (!acc[project][locationKey]) {
        acc[project][locationKey] = [];
      }

      acc[project][locationKey].push(item);
    }
    return acc;
  }, {});

  return (
    <>
      <Header />
      <Box
        sx={{
          width: "auto",
          height: "100%",
          zIndex: 1,
          backgroundColor: "#fff",
          borderRadius: 2,
          boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.5)",
          position: "relative",
        }}
      >
        <Button
          variant="contained"
          onClick={fetchData}
          disabled={loading}
          size="small"
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 1000,
            padding: "5px",
            minWidth: "auto",
            backgroundColor: loading ? "gray" : "primary.main",
          }}
        >
          <CachedIcon sx={{ fontSize: 20 }} />
        </Button>

        <MapContainer
          center={[0, 0]}
          zoom={2.5}
          minZoom={2.3}
          style={{
            height: "90vh",
            width: "100%",
            borderRadius: 5,
            overflow: "hidden",
            zIndex: 0,
          }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
            noWrap={true}
          />

          {Object.entries(groupedData).map(([project, locations]) =>
            Object.entries(locations).map(([locationKey, employees], index) => {
              const [latitude, longitude] = locationKey.split(",").map(Number);

              if (isNaN(latitude) || isNaN(longitude)) {
                return null;
              }

              return (
                <Circle
                  key={index}
                  center={[latitude, longitude]}
                  pathOptions={{ fillColor: "blue" }}
                  radius={200}
                >
                  <Marker position={[latitude, longitude]} icon={customIcon}>
                    <Circle
                      center={[latitude, longitude]}
                      pathOptions={{ fillColor: "red" }}
                      radius={100}
                      stroke={false}
                    />
                    <Popup>
                      <strong>Project:</strong> {project}
                      <br />
                      <strong>Employees:</strong>
                      <ul>
                        {employees.map((employee, idx) => (
                          <li key={idx}>
                            {employee.Employee}{" "}
                            {employee.iIsSupervisor === 1 ? "(S)" : "(E)"}
                          </li>
                        ))}
                      </ul>
                      <strong>TBTProjectCount:</strong>{" "}
                      {employees[0]?.TBTProjectCount}
                      <br />
                      {/* <strong>Latitude:</strong> {latitude}
                      <br />
                      <strong>Longitude:</strong> {longitude}
                      <br /> */}
                      <strong>Location:</strong>{" "}
                      {`${
                        addresses[locationKey]?.city
                          ? addresses[locationKey]?.city + ","
                          : ""
                      }`}
                      {`${
                        addresses[locationKey]?.state
                          ? addresses[locationKey]?.state + ","
                          : ""
                      }`}
                      {`${
                        addresses[locationKey]?.country
                          ? addresses[locationKey]?.country+` (${addresses[locationKey]?.country_code})`
                          : ""
                      }`}
                    </Popup>
                  </Marker>
                </Circle>
              );
            })
          )}
        </MapContainer>
      </Box>
      <Footer />
      <Loader open={loading} handleClose={handleLoaderClose} />
    </>
  );
}
