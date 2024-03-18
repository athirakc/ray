import React, { useEffect, useState } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import { Box } from "@mui/material";
import "leaflet/dist/leaflet.css";
import Loader from "../Loader/Loader";

function ClickHandler({ setPosition }) {
  const map = useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

const ProjectMap = ({ location, handleLocation }) => {
  const [position, setPosition] = useState(null);
  const [liveLocation, setLiveLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (location) {
      setPosition(location.split(" "));
    }
  }, [location]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLiveLocation([latitude, longitude]);
        setLoading(false); // Set loading to false after retrieving location
      },
      (err) => {
        console.error("Error getting geolocation:", err);
        setLoading(false); // Set loading to false even if there's an error
      }
    );
  }, []);

  useEffect(()=>{
    handleLocation(position)
  },[position])

  return (
    <Box
      sx={{
        width: "auto",
        marginTop: 3,
        zIndex: 1,
        backgroundColor: "#ffff",
        borderRadius: 2,
        boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.5)",
      }}
    >
      {loading ? (
        <Loader open={loading} />
      ) : (
        <MapContainer
          center={liveLocation || position || [51.505, -0.09]} // Fallback to default center if neither liveLocation nor position is available
          zoom={5}
          style={{
            height: "400px",
            width: "100%",
            borderRadius: 5,
            overflow: "hidden",
            zIndex: 0,
          }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; "
          />

          {position && (
            <Marker position={position}>
              <Popup>
                Latitude: {position[0]}
                <br />
                Longitude: {position[1]}
              </Popup>
            </Marker>
          )}
          <ClickHandler setPosition={setPosition} />
        </MapContainer>
      )}
    </Box>
  );
};

export default ProjectMap;
