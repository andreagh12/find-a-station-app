import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

import styles from "./Map.module.css";
import LocationPopupCard from "./LocationPopup";

const defaultCenter = [-36.8485, 174.7633];

const createStationMarkerIcon = (price, isSelected) =>
  new L.DivIcon({
    className: "",
    html: `
      <div class="customMarker ${isSelected ? "selected" : ""}">
        <span>${price || "305.9"}</span>
      </div>
    `,
    iconSize: [60, 72],
    iconAnchor: [30, 72],
    popupAnchor: [0, -64],
  });

const createClusterCustomIcon = (cluster) => {
  const count = cluster.getChildCount();

  return new L.DivIcon({
    html: `
      <div class="regionCountMarker">
        <span>${count}</span>
      </div>
    `,
    className: "",
    iconSize: L.point(64, 64, true),
  });
};

function RecenterMap({
  selectedStation,
  popupRefs,
  userLocation,
  isLocationActive,
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedStation?.lat && selectedStation?.lng) {
      map.flyTo([selectedStation.lat, selectedStation.lng], 15, {
        duration: 1.2,
      });

      const popup = popupRefs.current[selectedStation.id];

      if (popup && popup._map) {
        setTimeout(() => {
          popup.openOn(popup._map);
        }, 200);
      }

      return;
    }

    if (isLocationActive && userLocation?.lat && userLocation?.lng) {
      map.flyTo([userLocation.lat, userLocation.lng], 13, {
        duration: 1.2,
      });
    }
  }, [map, selectedStation, popupRefs, userLocation, isLocationActive]);

  return null;
}

function MapClickHandler({ onClearSelection }) {
  useMapEvents({
    click: () => {
      onClearSelection();
    },
  });

  return null;
}

export default function Map({
  stations = [],
  selectedStation,
  onSelectStation,
  userLocation,
  isLocationActive,
}) {
  const popupRefs = useRef({});

  const center =
    selectedStation?.lat && selectedStation?.lng
      ? [selectedStation.lat, selectedStation.lng]
      : isLocationActive && userLocation
        ? [userLocation.lat, userLocation.lng]
        : defaultCenter;

  const zoom =
    selectedStation?.lat && selectedStation?.lng
      ? 15
      : isLocationActive && userLocation
        ? 13
        : 6;

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <RecenterMap
          selectedStation={selectedStation}
          popupRefs={popupRefs}
          userLocation={userLocation}
          isLocationActive={isLocationActive}
        />

        <MapClickHandler onClearSelection={() => onSelectStation(null)} />

        {isLocationActive && userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterCustomIcon}
          maxClusterRadius={60}
          showCoverageOnHover={false}
          spiderfyOnMaxZoom={true}
          zoomToBoundsOnClick={true}
        >
          {stations.map((station) => (
            <Marker
              key={station.id}
              position={[station.lat, station.lng]}
              icon={createStationMarkerIcon(
                station.price91,
                selectedStation?.id === station.id
              )}
              eventHandlers={{
                click: () => onSelectStation(station),
              }}
            >
              <Popup
                ref={(ref) => {
                  if (ref) {
                    popupRefs.current[station.id] = ref;
                  }
                }}
                className={styles.leafletPopup}
                autoPan={true}
                autoPanPaddingTopLeft={[60, 60]}
                autoPanPaddingBottomRight={[60, 60]}
                maxWidth={340}
                minWidth={320}
                closeButton={true}
                keepInView={true}
              >
                <div className={styles.popupCard}>
                  <LocationPopupCard station={station} />
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}