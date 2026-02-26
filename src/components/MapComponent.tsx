import React, { useEffect, useMemo } from "react";
import { PanelExtensionContext } from "@foxglove/extension";
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMapData } from "../hooks/useMapData";

/**
 * MapComponent - Navigation Map Display with OpenSeaMap
 *
 * Uses the declarative react-leaflet API with:
 * - OpenStreetMap as the base layer
 * - OpenSeaMap nautical overlay (buoys, beacons, lights, harbours, etc.)
 * - Vessel current position marker with heading indicator
 * - Waypoint markers with labels
 *
 * Data Source: Subscribes to ROS topics via Foxglove panel context
 * - coordinatesTopic: Vessel position (latitude, longitude)
 * - headingTopic: Vessel heading/compass direction (0-360 degrees)
 * - waypointsTopic: Navigation waypoints array [{x: lat, y: lng, label?}]
 *
 * Pattern: Follows the same topic subscription pattern as AzimuthThruster
 */

interface MapComponentProps {
  context: PanelExtensionContext;
  coordinatesTopic: string;
  headingTopic: string;
  waypointsTopic: string;
}

/**
 * Creates a Leaflet DivIcon with an SVG arrow rotated to the given heading.
 */
function createVesselIcon(hdg: number): L.DivIcon {
  return L.divIcon({
    className: "vessel-icon",
    html: `<div style="
      width: 28px; height: 28px;
      display: flex; align-items: center; justify-content: center;
      transform: rotate(${hdg}deg);
    ">
      <svg width="28" height="28" viewBox="0 0 24 24">
        <path d="M12 2 L18 20 L12 16 L6 20 Z"
              fill="#28a745" stroke="white" stroke-width="2"/>
      </svg>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

/**
 * Creates a Leaflet DivIcon for waypoint markers.
 */
function createWaypointIcon(): L.DivIcon {
  return L.divIcon({
    className: "waypoint-icon",
    html: `<div style="
      width: 16px; height: 16px;
      background: #007bff; border: 2px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

/**
 * MapUpdater - child component that uses useMap() to pan the map
 * whenever the vessel position changes.
 */
const MapUpdater: React.FC<{ position: LatLngExpression }> = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    map.panTo(position, { animate: true, duration: 0.5 });
  }, [map, position]);

  /* Also handle container resize (flex layout settling) */
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(map.getContainer());
    return () => resizeObserver.disconnect();
  }, [map]);

  return null;
};

export const MapComponent: React.FC<MapComponentProps> = ({
  context,
  coordinatesTopic,
  headingTopic,
  waypointsTopic,
}) => {
  /** Subscribe to navigation topics and extract real-time data */
  const { coordinates, heading, waypoints } = useMapData(
    context,
    coordinatesTopic,
    headingTopic,
    waypointsTopic,
  );

  const vesselPos: LatLngExpression = [coordinates.x, coordinates.y];
  const vesselIcon = useMemo(() => createVesselIcon(heading), [heading]);
  const wpIcon = useMemo(() => createWaypointIcon(), []);

  return (
    <div style={{ position: "relative", height: "100%", width: "100%", overflow: "hidden" }}>
      <MapContainer
        center={vesselPos}
        zoom={14}
        scrollWheelZoom={true}
        zoomControl={true}
        style={{ height: "100%", width: "100%", position: "absolute", top: 0, left: 0 }}
      >
        {/* Base layer – OpenStreetMap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        {/* Overlay – OpenSeaMap nautical chart */}
        <TileLayer
          url="https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png"
          maxZoom={19}
          opacity={1}
        />

        {/* Pan map to vessel + handle resize */}
        <MapUpdater position={vesselPos} />

        {/* Vessel marker (green arrow rotated by heading) */}
        <Marker position={vesselPos} icon={vesselIcon} />

        {/* Waypoint markers */}
        {waypoints.map((wp, index) => (
          <Marker key={index} position={[wp.x, wp.y] as LatLngExpression} icon={wpIcon}>
            {wp.label && (
              <Tooltip permanent direction="top" offset={[0, -12]}>
                {wp.label}
              </Tooltip>
            )}
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
