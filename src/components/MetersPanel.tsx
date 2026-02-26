import React from "react";
import { PanelExtensionContext } from "@foxglove/extension";
// import { useMetersData } from "../hooks/useMetersData";
// import { ObcThruster } from "@oicl/openbridge-webcomponents-react/navigation-instruments/thruster/thruster";
// import { ObcRudder } from "@oicl/openbridge-webcomponents-react/navigation-instruments/rudder/rudder";

interface MetersPanelProps {
  context: PanelExtensionContext;
  // Topic subscriptions for real-time data
  leftThrusterTopic: string;
  speedTopic: string;
  motionTopic: string;
  // Static configuration properties
  leftMeterMax?: number;
  leftMeterUnit?: string;
  //   leftMeterLabel?: string;
  //   speedMax?: number;
  speedUnit?: string;
  //   rollUnit?: string;
  //   pitchUnit?: string;
  //   heaveUnit?: string;
}

export const MetersPanel: React.FC<MetersPanelProps> = ({
  //   context,
  //   leftThrusterTopic,
  //   speedTopic,
  //   motionTopic,
  leftMeterMax = 100,
  leftMeterUnit = "%",
  //   leftMeterLabel = "LEFT THRUSTER",
  //   speedMax = 25,
  speedUnit = "kn",
  //   rollUnit = "DEG",
  //   pitchUnit = "DEG",
  //   heaveUnit = "m",
}) => {
  // Subscribe to ROS topics and extract real-time sensor data
  // useMetersData hook handles topic subscription via PanelExtensionContext
  //   const { /*leftMeterValue, speed,*/ roll, pitch, heave } = useMetersData(
  //     context,
  //     leftThrusterTopic,
  //     speedTopic,
  //     motionTopic,
  //   );

  return (
    <div style={styles.metersContainer}>
      {/* Left Meter - Thrust/Power with Circular Progress */}
      <div style={styles.meterCard}>
        <div style={styles.circularMeterContent}>
          {/* <obc-compass></obc-compass> */}

          <div style={styles.rangeText}>
            0 - {leftMeterMax} {leftMeterUnit}
          </div>
        </div>
      </div>

      {/* Middle Meter - Speedometer with Semi-circle Gauge */}
      <div style={styles.meterCard}>
        <div style={styles.speedMeterContent}>
          {/* 
            TODO: Use Openbridge speed-gauge component when available
            The obc-speed-gauge component is not available in @oicl/openbridge-webcomponents-react v0.0.17
            Once available, replace the SVG implementation below with:
            
            <obc-speed-gauge
              speed={speed.toString()}
              maxSpeed={speedMax.toString()}
              needleType="full"
              enhanced
              labels
              showReadout
              tickmarkInterval="5"
              setpoint="15"
            />
            
          */}

          {/* Semi-circle speedometer - Custom SVG Implementation */}

          <div style={styles.rangeText}>Speed {speedUnit}</div>
        </div>
      </div>

      {/* Right Meter - Roll, Pitch, Heave with Bar Indicators */}
      <div style={styles.meterCard}>
        <div style={styles.motionContent}>
          {/* 
            Motion sensor display showing vessel movement in 3 axes:
            - Roll: Lateral tilting motion (port/starboard)
            - Pitch: Forward/backward tilting motion (bow/stern)
            - Heave: Vertical motion (up/down)
            Each measurement shown as horizontal bar indicator with positive/negative values
          */}

          {/* Overlapped Thruster and Rudder Components */}
          <div style={styles.overlapContainer}>
            <div style={styles.overlapItem}>
              {/* <ObcThruster /> */}
            </div>
            <div style={styles.overlapItem}>
              {/* <ObcRudder /> */}
            </div>
          </div>

          {/* Visual Motion Indicator */}
          <div style={styles.visualIndicator}></div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  metersContainer: {
    display: "flex",
    gap: "16px",
    height: "100%",
  },
  meterCard: {
    flex: 1,
    minWidth: 0,
  } as React.CSSProperties,
  cardTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "11px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  titleIcon: {
    width: "18px",
    height: "18px",
  } as React.CSSProperties,
  circularMeterContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    height: "100%",
  },
  circularSvg: {
    width: "100%",
    maxWidth: "120px",
    height: "auto",
  },
  speedMeterContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    height: "100%",
  },
  speedSvg: {
    width: "100%",
    maxWidth: "140px",
    height: "auto",
  },
  rangeText: {
    fontSize: "10px",
    color: "#9ca3af",
    marginTop: "12px",
    textAlign: "center",
  },
  motionContent: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "16px",
    height: "100%",
  },
  motionRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  motionLabelRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    minWidth: "90px",
  },
  motionIcon: {
    width: "16px",
    height: "16px",
    color: "#9ca3af",
  } as React.CSSProperties,
  motionLabel: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#d1d5db",
    textTransform: "uppercase",
  },
  progressContainer: {
    flex: 1,
    height: "18px",
    backgroundColor: "#2a2e33",
    borderRadius: "9px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: "9px",
    transition: "width 0.3s ease, background-color 0.3s ease",
  },
  valueDisplay: {
    minWidth: "85px",
    fontSize: "13px",
    fontWeight: "700",
    color: "#f9fafb",
    textAlign: "right",
    fontFamily: "monospace",
  },
  visualIndicator: {
    marginTop: "8px",
    display: "flex",
    justifyContent: "center",
    padding: "8px",
  },
  visualSvg: {
    width: "100px",
    height: "100px",
    border: "1px solid #374151",
    borderRadius: "4px",
    backgroundColor: "#1f2937",
  },
  // Overlapping components container
  overlapContainer: {
    position: "relative",
    width: "43px",
    height: "43px",
  } as React.CSSProperties,
  overlapItem: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  } as React.CSSProperties,
};
