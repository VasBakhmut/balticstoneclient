"use client";
import dynamic from "next/dynamic";
const MapFrame = dynamic(() => import("./map-frame"), {
  ssr: false,
  loading: () => (
    <p className="map-loading" role="status">
      Loading showroom map…
    </p>
  ),
});
export default function ShowroomMap() {
  return (
    <div className="showroom-map">
      <MapFrame />
    </div>
  );
}
