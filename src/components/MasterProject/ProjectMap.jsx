import React, { useState } from 'react';
import ReactMapGL, { Marker } from 'react-map-gl';

const ProjectMap = () => {
  const [viewport, setViewport] = useState({
    width: '100%',
    height: 400,
    latitude: 37.7577,
    longitude: -122.4376,
    zoom: 8
  });
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleMapClick = (event) => {
    const [longitude, latitude] = event.lngLat;
    setSelectedLocation({
      latitude,
      longitude
    });
  };

  return (
    <div>
      <ReactMapGL
        {...viewport}
        mapboxApiAccessToken='pk.eyJ1IjoibXlhc2VydmVyIiwiYSI6ImNranNqM2o4NzFubWcycm8zbjNyc3Zvam8ifQ.CiXiHKoxQWKlxm1MWYGXEA'
        mapStyle="mapbox://styles/mapbox/streets-v11"
        onViewportChange={(newViewport) => setViewport(newViewport)}
        onClick={handleMapClick}
      >
        {selectedLocation && (
          <Marker
            latitude={selectedLocation.latitude}
            longitude={selectedLocation.longitude}
            offsetLeft={-20}
            offsetTop={-10}
          >
            <div>You selected this location</div>
          </Marker>
        )}
      </ReactMapGL>
    </div>
  );
};

export default ProjectMap;
