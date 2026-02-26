import React from "react";
import { PanelExtensionContext } from "@foxglove/extension";
import { createRoot } from "react-dom/client";
import Topbar from "./components/Topbar";
import { AzimuthThruster } from "./components/AzimuthThruster";
import MapComponent from './components/MapComponent';
// import TestMap from './components/test';
import { MetersPanel } from './components/MetersPanel';
import { Sidebar } from "./components/Sidebar";
import "./styles.css";

/**
 * MainInterfacePanel - Primary Container for Teleop Extension
 * 
 * LAYOUT STRUCTURE:
 * ┌─────────────────────────────────────────────────────────────┐
 * │ Sidebar │         Topbar (Signal Strength, Clock)           │
 * │         ├───────────────────────────────────────────────────┤
 * │         │ Left (65%)              │ Right (35%)             │
 * │  Nav    │ ┌──────────────────┐    │ ┌──────────────────┐    │
 * │  Icons  │ │ Map (70%)        │    │ │ Azimuth          │    │
 * │         │ │ - Position       │    │ │ Thruster Left    │    │
 * │         │ │ - Heading        │    │ │                  │    │
 * │         │ │ - Waypoints      │    │ ├──────────────────┤    │
 * │         │ └──────────────────┘    │ │ Azimuth          │    │
 * │         │ ┌──────────────────┐    │ │ Thruster Right   │    │
 * │         │ │ Meters (30%)     │    │ │                  │    │
 * │         │ │ - Thrust         │    │ └──────────────────┘    │
 * │         │ │ - Speed          │    │                         │
 * │         │ │ - Motion         │    │                         │
 * │         │ └──────────────────┘    │                         │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * ROS TOPIC CONFIGURATION:
 * Navigation (from AutomatePro GNSS docs):
 *   - /sensor/gnss/position/fix          → MapComponent (sensor_msgs/msg/NavSatFix: latitude, longitude)
 *   - /sensor/gnss/heading/true_heading   → MapComponent (automatepro_msgs/msg/GNSSHeading: quaternion heading)
 *   - /navigation/waypoints              → MapComponent (waypoint array)
 * 
 * Sensors:
 *   - /sensors/speed        → MetersPanel (vessel speed in knots)
 *   - /sensors/motion       → MetersPanel (roll, pitch, heave)
 * 
 * Thrusters:
 *   - /thruster/left/thrust  → MetersPanel & AzimuthThruster (thrust %)
 *   - /thruster/left/angle   → AzimuthThruster (angle 0-360°)
 *   - /thruster/right/thrust → AzimuthThruster (thrust %)
 *   - /thruster/right/angle  → AzimuthThruster (angle 0-360°)
 * 
 * DESIGN SYSTEM: Openbridge Web Components (@oicl/openbridge-webcomponents-react)
 */

export const MainInterfacePanel: React.FC<{ context: PanelExtensionContext }> = ({ context }) => {
  return (
    <div
      className="main-interface-panel"
      style={{ height: "100%", display: "flex", flexDirection: "row" }}
    >
      <Sidebar />

      {/* Main content area - everything except sidebar */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Topbar at the top */}
        <Topbar signalStrength={{ fiveG: 85, satComms: 60, wifi: 70 }} />

        {/* Main Content Area - Horizontal Split */}
        <div style={{ flex: 1, display: "flex", gap: "16px", padding: "16px", overflow: "hidden" }}>
          {/* Left Section (65%) - Map and Meters */}
          <div
            style={{
              width: "65%",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              overflow: "auto",
            }}
          >
            {/* Map Component - Takes up 70% of the vertical space */}
            <div style={{ flex: 7, minHeight: "50px" }}>
              <MapComponent 
                context={context}
                coordinatesTopic="/sensor/gnss/position/fix"
                headingTopic="/sensor/gnss/heading/true_heading"
                waypointsTopic="/navigation/waypoints"
              />
              {/* <TestMap /> */}
            </div>

            {/* Meters Panel - Takes up 30% of the vertical space */}
            <div style={{ flex: 3, minHeight: "25px" }}>
              <MetersPanel 
                context={context}
                leftThrusterTopic="/thruster/left/thrust"
                speedTopic="/sensors/speed"
                motionTopic="/sensors/motion"
                leftMeterMax={100}
                leftMeterUnit="%"
                // leftMeterLabel="THRUST"
                // speedMax={25}
                speedUnit="kn"
                // rollUnit="deg"
                // pitchUnit="deg"
                // heaveUnit="m"
              />
            </div>
          </div>

          {/* Right Section (35%) - Reserved for future development */}
          <div
            style={{
              width: "35%",
              display: "flex",
              gap: "16px",
              overflow: "auto",
            }}
          >
            <AzimuthThruster
              context={context}
              angleTopic="/thruster/left/angle"
              thrustTopic="/thruster/left/thrust"
            />
            <AzimuthThruster
              context={context}
              angleTopic="/thruster/right/angle"
              thrustTopic="/thruster/right/thrust"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export function initPanel(context: PanelExtensionContext): () => void {
  // Use React 18 createRoot API
  const root = createRoot(context.panelElement);
  root.render(<MainInterfacePanel context={context} />);

  // Return a function to run when the panel is removed
  return () => {
    root.unmount();
  };
}
