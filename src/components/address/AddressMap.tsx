"use client";

import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useState } from "react";

const center = {
  lat: 10.762622,
  lng: 106.660172,
};

export default function AddressMap() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  });

  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!
  console.log({key})

  const [position, setPosition] = useState(center);

  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <GoogleMap
      zoom={15}
      center={position}
      mapContainerStyle={{ width: "100%", height: "180px" }}
      onClick={(e) => {
        const lat = e.latLng?.lat();
        const lng = e.latLng?.lng();

        if (lat && lng) {
          setPosition({ lat, lng });
        }
      }}
    >
      <Marker position={position} />
    </GoogleMap>
  );
}