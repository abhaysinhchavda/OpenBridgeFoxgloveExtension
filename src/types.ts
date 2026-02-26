export type TopicConfig = {
  topic: string;
  msgType: string;
  publishRate: number;
  advertise: boolean;
  gamepad: string;
  deadzone: number; // Add deadzone to config
  cruiseVelocity: number; // Current cruise velocity (-1.0-1.0)
  velocityStep: number; // Step for velocity changes (0.0-1.0)
  expCurveA: number; // Curve sharpness for angular velocity
};

export type GamepadConfig = {
  name: string;
  id: string; // Optional ID for the gamepad
  mapping: {
    linearX: number;
    linearY: number;
    angularZ: number;
  };
  multiplier: {
    linearX: number;
    linearY: number;
    angularZ: number;
  };
};
