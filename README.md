# OpenBridge Foxglove Extension

A [Foxglove Studio](https://foxglove.dev/) extension panel for maritime vessel teleoperation, built with the [OpenBridge Design System](https://www.openbridge.no/). Provides a real-time interface displaying navigation maps, thruster controls, and vessel telemetry — all driven by ROS 2 topics.

![Version](https://img.shields.io/badge/version-0.1.7-blue)
![Foxglove](https://img.shields.io/badge/Foxglove-Extension-purple)
![License](https://img.shields.io/badge/license-UNLICENSED-red)

## Features

- **Navigation Map** — Leaflet-based map with OpenStreetMap tiles and OpenSeaMap nautical overlay. Displays vessel position, heading arrow, and waypoint markers in real time.
- **Azimuth Thrusters** — Dual thruster visualization (left/right) showing angle and thrust percentage via OpenBridge web components.
- **Telemetry Meters** — Instrument panel for thrust, speed, and vessel motion (roll, pitch, heave).
- **Signal Monitoring** — Top bar with 5G, SatComms, and WiFi signal strength indicators and a live clock.
- **Sidebar Navigation** — Quick-access sidebar for Telemetry, Manual Control, Energy, Weather, and Planning views.
- **Gamepad Support** — Configurable gamepad input for vessel control via `react-gamepad`.
- **OpenBridge Theming** — Full day-theme implementation with 400+ design tokens.

## Panel Layout

```
┌───────────────────────────────────────────────────────────────┐
│ Sidebar │           Topbar (Signal Strength, Clock)           │
│         ├─────────────────────────────────────────────────────┤
│         │ Left (65%)                │ Right (35%)             │
│  Nav    │ ┌────────────────────┐    │ ┌────────────────────┐  │
│  Icons  │ │ Map (70%)          │    │ │ Azimuth Thruster   │  │
│         │ │ - Position         │    │ │ (Left)             │  │
│         │ │ - Heading          │    │ ├────────────────────┤  │
│         │ │ - Waypoints        │    │ │ Azimuth Thruster   │  │
│         │ └────────────────────┘    │ │ (Right)            │  │
│         │ ┌────────────────────┐    │ └────────────────────┘  │
│         │ │ Meters (30%)       │    │                         │
│         │ │ - Thrust / Speed   │    │                         │
│         │ │ - Motion           │    │                         │
│         │ └────────────────────┘    │                         │
└───────────────────────────────────────────────────────────────┘
```

## ROS Topics

| Topic | Message Type | Component | Description |
|-------|-------------|-----------|-------------|
| `/sensor/gnss/position/fix`           | `sensor_msgs/msg/NavSatFix`        | Map | Vessel latitude & longitude |
| `/sensor/gnss/heading/true_heading`   | `automatepro_msgs/msg/GNSSHeading` | Map | Vessel heading (quaternion → yaw) |
| `/navigation/waypoints`               | Waypoint array                     | Map | Navigation waypoint list |
| `/thruster/left/thrust`               | Thrust message                     | Meters, Thruster | Left thruster thrust (%) |
| `/thruster/left/angle`                | Angle message                      | Thruster | Left thruster angle (0–360°) |
| `/thruster/right/thrust`              | Thrust message                     | Thruster | Right thruster thrust (%) |
| `/thruster/right/angle`               | Angle message                      | Thruster | Right thruster angle (0–360°) |
| `/sensors/speed`                      | Speed message                      | Meters | Vessel speed (knots) |
| `/sensors/motion`                     | Motion message                     | Meters | Roll, pitch, heave |

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [Foxglove Studio](https://foxglove.dev/) (desktop or web)

## Getting Started

### Install dependencies

```bash
npm install
```

### Build the extension

```bash
npm run build
```

### Install locally into Foxglove Studio

```bash
npm run local-install
```

Then open Foxglove Studio, add a panel, and select **Main Interface Panel**.

### Package for distribution

```bash
npm run package
```

This produces a `.foxe` file that can be shared and installed in Foxglove Studio.

## Development

### Lint

```bash
npm run lint        # auto-fix
npm run lint:ci     # CI mode (report only)
```

### Project Structure

```
src/
├── index.ts                  # Extension entry point — registers the panel
├── mainInterfacePanel.tsx    # Main panel layout and composition
├── openbridge-init.ts        # Patches customElements.define to prevent duplicate registration
├── styles.css                # OpenBridge day theme tokens, component styles
├── types.ts                  # TopicConfig and GamepadConfig type definitions
├── assets/                   # Static assets
├── components/
│   ├── AzimuthThruster.tsx   # Thruster angle + thrust visualization
│   ├── MapComponent.tsx      # Leaflet map with vessel marker and waypoints
│   ├── MetersPanel.tsx       # Thrust, speed, and motion gauges
│   ├── Sidebar.tsx           # Navigation sidebar
│   └── Topbar.tsx            # Signal strength and clock bar
└── hooks/
    ├── useMapData.ts         # Subscribes to position, heading, and waypoint topics
    ├── useMetersData.ts      # Subscribes to thrust, speed, and motion topics
    └── useThrusterData.ts    # Subscribes to thruster angle and thrust topics
```

### Webpack Configuration

Custom webpack overrides in `config.ts`:

- **Module resolution** — Disables `fullySpecified` for `.mjs`/`.js` imports (required by OpenBridge web components).
- **Font inlining** — Converts `.ttf` fonts to base64 data URIs for Content Security Policy compliance.

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Foxglove Extension API](https://docs.foxglove.dev/docs/visualization/extensions/introduction) | Panel registration and ROS topic subscriptions |
| [React 18](https://react.dev/) | UI framework |
| [OpenBridge Web Components](https://github.com/oicl-ifi/openbridge-webcomponents) | Maritime-grade design components |
| [Leaflet](https://leafletjs.com/) / [react-leaflet](https://react-leaflet.js.org/) | Interactive map rendering |
| [OpenSeaMap](https://www.openseamap.org/) | Nautical chart overlay |
| [react-gamepad](https://www.npmjs.com/package/react-gamepad) | Gamepad input handling |
| [TypeScript 5.5](https://www.typescriptlang.org/) | Type safety |
| [Webpack 5](https://webpack.js.org/) | Bundling |

## License

This project is currently **UNLICENSED**. See the [LICENSE](LICENSE) file for details.
