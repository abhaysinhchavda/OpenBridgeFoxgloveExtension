import React from "react";
import { ObcClock } from "@oicl/openbridge-webcomponents-react/components/clock/clock";
import { ObiSatelliteFull } from "@oicl/openbridge-webcomponents-react/icons/icon-satellite-full";
import { ObiWifi2Google } from "@oicl/openbridge-webcomponents-react/icons/icon-wifi2-google";
// import { ObcCard } from "@oicl/openbridge-webcomponents-react/components/card/card";
// import { ObcIcon } from "@oicl/openbridge-webcomponents-react/components/icon/icon";

interface TopbarProps {
  // gnssValue?: number;
  // timeToDestination?: number;
  // missionTime?: number;
  // distanceToDestination?: number;
  // destinationETA?: number;
  signalStrength?: {
    fiveG: number;
    satComms: number;
    wifi: number;
  };
}

export const Topbar: React.FC<TopbarProps> = ({
  // gnssValue = 123,
  // timeToDestination = 123,
  // missionTime = 123,
  // distanceToDestination = 123,
  // destinationETA = 123,
  signalStrength = { fiveG: 85, satComms: 60, wifi: 70 },
}) => {
  return (
    <div style={styles.topbarContainer}>
      {/* Top Row - Metrics */}
      <div style={styles.topRow}>
        {/* Left Section -  */}

        {/* Center Section - Metrics Cards */}
        <div style={styles.metricsContainer}>
          {/* TELEM - GNSS Card */}
          {/* <ObcCard style={styles.card}>
            <div slot="title" style={styles.cardTitle}>
              <ObcIcon name="navigation-satellite-on" style={styles.titleIcon}></ObcIcon>
              TELEM
            </div>
            <div style={styles.cardContent}>
              <div style={styles.contentRow}>
                <ObcIcon name="navigation-satellite-on" style={styles.contentIcon}></ObcIcon>
                <div style={styles.contentText}>
                  <div style={styles.metricValue}>{gnssValue}</div>
                  <div style={styles.metricUnit}>GNSS Unit</div>
                </div>
              </div>
            </div>
          </ObcCard> */}

          {/* Time to Destination Card */}
          {/* <ObcCard style={styles.card}>
            <div slot="title" style={styles.cardTitle}>Time To Destination</div>
            <div style={styles.cardContent}>
              <div style={styles.contentRow}>
                <ObcIcon name="time" style={styles.contentIcon}></ObcIcon>
                <div style={styles.contentText}>
                  <div style={styles.metricValue}>{timeToDestination}</div>
                  <div style={styles.metricUnit}>Unit</div>
                </div>
              </div>
            </div>
          </ObcCard> */}

          {/* Mission Time Card */}
          {/* <ObcCard style={styles.card}>
            <div slot="title" style={styles.cardTitle}>Mission Time</div>
            <div style={styles.cardContent}>
              <div style={styles.contentRow}>
                <ObcIcon name="time" style={styles.contentIcon}></ObcIcon>
                <div style={styles.contentText}>
                  <div style={styles.metricValue}>{missionTime}</div>
                  <div style={styles.metricUnit}>Unit</div>
                </div>
              </div>
            </div>
          </ObcCard> */}

          {/* Distance to Destination Card */}
          {/* <ObcCard style={styles.card}>
            <div slot="title" style={styles.cardTitle}>Distance to Destination</div>
            <div style={styles.cardContent}>
              <div style={styles.contentRow}>
                <ObcIcon name="navigation-distance" style={styles.contentIcon}></ObcIcon>
                <div style={styles.contentText}>
                  <div style={styles.metricValue}>{distanceToDestination}</div>
                  <div style={styles.metricUnit}></div>
                </div>
              </div>
            </div>
          </ObcCard> */}

          {/* Destination ETA Card */}
          {/* <ObcCard style={styles.card}>
            <div slot="title" style={styles.cardTitle}>Destination ETA</div>
            <div style={styles.cardContent}>
              <div style={styles.contentRow}>
                <ObcIcon name="time" style={styles.contentIcon}></ObcIcon>
                <div style={styles.contentText}>
                  <div style={styles.metricValue}>{destinationETA}</div>
                  <div style={styles.metricUnit}>Unit</div>
                </div>
              </div>
            </div>
          </ObcCard> */}

          {/* Local Time Card - Shows real-time clock from system */}
          <div style={styles.timeBox}>
            <div style={styles.timeLabel}>LOCAL TIME</div>
            <ObcClock></ObcClock>
          </div>
        </div>

        {/* Right Section - Signal Indicators */}
        <div style={styles.signalContainer}>
          {/* 5G Signal */}
          <div style={styles.signalRowWrapper}>
            <div style={styles.iconWrapper}>
              <ObiSatelliteFull />
            </div>
            <div style={styles.signalLabel}>5G</div>
            <div style={styles.signalContent}>
              <div style={styles.signalBar}>
                <div style={{ ...styles.signalFill, width: `${signalStrength.fiveG}%` }}></div>
              </div>
            </div>
          </div>

          {/* SatComms Signal */}
          <div style={styles.signalRowWrapper}>
            <div style={styles.iconWrapper}>
              <ObiSatelliteFull />
            </div>
            <div style={styles.signalLabel}>SatComms</div>
            <div style={styles.signalContent}>
              <div style={styles.signalBar}>
                <div style={{ ...styles.signalFill, width: `${signalStrength.satComms}%` }}></div>
              </div>
            </div>
          </div>

          {/* WIFI Signal */}
          <div style={styles.signalRowWrapper}>
            <div style={styles.iconWrapper}>
              <ObiWifi2Google />
            </div>
            <div style={styles.signalLabel}>WIFI</div>
            <div style={styles.signalContent}>
              <div style={styles.signalBar}>
                <div style={{ ...styles.signalFill, width: `${signalStrength.wifi}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  topbarContainer: {
    position: "relative",
    width: "100%",
    background: "linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)",
    borderBottom: "1px solid #dee2e6",
    padding: "8px 16px",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "16px",
    marginBottom: "8px",
  },
  homeLabel: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#6c757d",
    letterSpacing: "0.5px",
    paddingTop: "4px",
  },
  metricsContainer: {
    display: "flex",
    gap: "12px",
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  card: {
    minWidth: "120px",
    flex: "0 1 auto",
  } as React.CSSProperties,
  cardTitle: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "10px",
    fontWeight: "600",
  },
  titleIcon: {
    width: "16px",
    height: "16px",
  } as React.CSSProperties,
  cardContent: {
    padding: "8px",
  },
  contentRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  contentIcon: {
    width: "24px",
    height: "24px",
    flexShrink: 0,
  } as React.CSSProperties,
  contentText: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  metricValue: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#212529",
    lineHeight: "1.2",
  },
  metricUnit: {
    fontSize: "9px",
    color: "#6c757d",
    marginTop: "2px",
    lineHeight: "1.2",
  },
  timeBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "6px 12px",
    background: "white",
    border: "1px solid #dee2e6",
    borderRadius: "4px",
    minWidth: "100px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  timeLabel: {
    fontSize: "9px",
    fontWeight: "600",
    color: "#6c757d",
    marginBottom: "4px",
    textAlign: "center",
  },
  signalContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    minWidth: "200px",
  },
  signalRowWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  signalContent: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    flex: 1,
  },
  iconsRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    gap: "8px",
    marginBottom: "8px",
  },
  signalRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  iconWrapper: {
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } as React.CSSProperties,
  signalLabel: {
    fontSize: "10px",
    fontWeight: "600",
    color: "#495057",
    minWidth: "70px",
  },
  signalBar: {
    height: "8px",
    background: "#e9ecef",
    borderRadius: "4px",
    overflow: "hidden",
  },
  signalFill: {
    height: "100%",
    background: "linear-gradient(90deg, #2563EB 0%, #60A5FA 100%)",
    transition: "width 0.3s ease",
  },
  wifiIconContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "white",
    padding: "8px",
    borderRadius: "50%",
    border: "2px solid #dee2e6",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  wifiIcon: {
    width: "24px",
    height: "24px",
    color: "#495057",
  } as React.CSSProperties,
  coordinatesContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: "8px",
  },
  coordinatesBox: {
    background: "#007bff",
    color: "white",
    padding: "4px 16px",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "700",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },
};

export default Topbar;
