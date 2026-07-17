import { useEffect, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";

type Props = {
  selectedPosition: [number, number];
  onLocationSelect: (lat: number, lng: number) => void;
};

function ChangeView({
  center,
}: {
  center: [number, number];
}) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, 16);
  }, [center,map]);

  return null;
}

function LocationMarker({
  position,
  onLocationSelect,
}: {
  position: [number, number];
  onLocationSelect: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onLocationSelect(lat, lng);
    },
  });

  return <Marker position={position} />;
}


export default function OfficeLocationPicker({
  selectedPosition,
  onLocationSelect,
}: Props) {
  return (
    <MapContainer
      center={selectedPosition}
      zoom={13}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        attribution="OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ChangeView center={selectedPosition} />

      <LocationMarker
  position={selectedPosition}
  onLocationSelect={onLocationSelect}
/>
    </MapContainer>
  );
}