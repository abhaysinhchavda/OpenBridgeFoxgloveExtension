import { useState, useEffect } from 'react';
import { PanelExtensionContext } from '@foxglove/extension';

/**
 * Interface for navigation map data
 * Contains vessel position (lat/lng), heading, and waypoint information
 * 
 * ROS2 Topics (from AutomatePro docs):
 * - Position: /sensor/gnss/position/fix  →  sensor_msgs/msg/NavSatFix
 *     Fields: { latitude: number, longitude: number, altitude: number, ... }
 * - Heading:  /sensor/gnss/heading/true_heading  →  automatepro_msgs/msg/GNSSHeading
 *     Fields: quaternion-based heading (converted to degrees internally)
 * - Waypoints: custom topic (array of {x, y, label?})
 */
interface MapData {
  coordinates: { x: number; y: number };  // x = latitude, y = longitude
  heading: number;                         // Vessel heading in degrees (0-360)
  waypoints: Array<{ x: number; y: number; label?: string }>;
}

/**
 * Default coordinates: Rostock, Germany
 */
const DEFAULT_LAT = 54.1900072;
const DEFAULT_LNG = 12.1000802;

/**
 * Convert a quaternion (w, x, y, z) to a yaw angle in degrees (0-360).
 * Used to extract heading from GNSSHeading quaternion messages.
 */
function quaternionToYawDeg(w: number, x: number, y: number, z: number): number {
  const sinyCosp = 2.0 * (w * z + x * y);
  const cosyCosp = 1.0 - 2.0 * (y * y + z * z);
  let yawRad = Math.atan2(sinyCosp, cosyCosp);
  let yawDeg = (yawRad * 180.0) / Math.PI;
  if (yawDeg < 0) yawDeg += 360;
  return yawDeg;
}

export function useMapData(
  context: PanelExtensionContext,
  coordinatesTopic: string,
  headingTopic: string,
  waypointsTopic: string
): MapData {
  const [coordinates, setCoordinates] = useState<{ x: number; y: number }>({ x: DEFAULT_LAT, y: DEFAULT_LNG });
  const [heading, setHeading] = useState<number>(0);
  const [waypoints, setWaypoints] = useState<Array<{ x: number; y: number; label?: string }>>([]);

  useEffect(() => {
    // Subscribe to all navigation topics for real-time map updates
    context.subscribe([
      { topic: coordinatesTopic },
      { topic: headingTopic },
      { topic: waypointsTopic }
    ]);

    /**
     * Render handler - processes incoming navigation messages
     * Follows the same pattern as useThrusterData (AzimuthThruster)
     */
    const renderHandler = (renderState: any, done: () => void) => {
      if (renderState.currentFrame && renderState.currentFrame.length > 0) {
        renderState.currentFrame.forEach((message: any) => {
          const data = message.message;
          
          // ── Position: sensor_msgs/msg/NavSatFix ──
          // Fields: latitude, longitude, altitude, status, ...
          if (message.topic === coordinatesTopic) {
            if (data?.latitude !== undefined && data?.longitude !== undefined) {
              // NavSatFix format (primary)
              setCoordinates({ x: data.latitude, y: data.longitude });
            } else if (data?.x !== undefined && data?.y !== undefined) {
              // Fallback: generic {x, y} format
              setCoordinates({ x: data.x, y: data.y });
            } else if (data?.data) {
              setCoordinates(data.data);
            }
          } 
          // ── Heading: automatepro_msgs/msg/GNSSHeading ──
          // Expected field: quaternion { w, x, y, z } or heading_deg
          else if (message.topic === headingTopic) {
            if (data?.quaternion) {
              // GNSSHeading quaternion → yaw degrees
              const q = data.quaternion;
              setHeading(quaternionToYawDeg(q.w, q.x, q.y, q.z));
            } else if (data?.heading_deg !== undefined) {
              // Direct heading in degrees (if available)
              setHeading(data.heading_deg);
            } else {
              // Fallback: { data: number }, { heading: number }, or direct number
              const headingValue = data?.data ?? data?.heading ?? data;
              if (typeof headingValue === 'number') {
                setHeading(headingValue);
              }
            }
          } 
          // ── Waypoints: custom format ──
          else if (message.topic === waypointsTopic) {
            if (data?.waypoints && Array.isArray(data.waypoints)) {
              setWaypoints(data.waypoints);
            } else if (Array.isArray(data)) {
              setWaypoints(data);
            }
          }
        });
      }
      done();
    };

    // Store the original onRender handler if it exists (for handler chaining)
    const originalHandler = context.onRender;
    
    // Chain handlers together to support multiple hooks (same pattern as useThrusterData)
    context.onRender = (renderState: any, done: () => void) => {
      if (originalHandler) {
        originalHandler(renderState, () => {});
      }
      renderHandler(renderState, done);
    };

    return () => {
      if (originalHandler) {
        context.onRender = originalHandler;
      }
    };
  }, [context, coordinatesTopic, headingTopic, waypointsTopic]);

  return { coordinates, heading, waypoints };
}
