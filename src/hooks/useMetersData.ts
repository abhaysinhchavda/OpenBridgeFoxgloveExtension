import { useState, useEffect } from 'react';
import { PanelExtensionContext } from '@foxglove/extension';

/**
 * Interface for meters sensor data
 * Contains all the telemetry values displayed in the MetersPanel
 */
interface MetersData {
  leftMeterValue: number;  // Left thruster thrust percentage (0-100)
  speed: number;           // Vessel speed (knots or other units)
  roll: number;            // Roll angle in degrees (lateral tilting)
  pitch: number;           // Pitch angle in degrees (forward/backward tilting)
  heave: number;           // Heave displacement in meters (vertical motion)
}

/**
 * Custom hook for subscribing to meters sensor topics
 * 
 * Subscribes to three ROS topics via Foxglove panel context:
 * 1. leftThrusterTopic - Provides thrust percentage data
 * 2. speedTopic - Provides vessel speed data  
 * 3. motionTopic - Provides roll, pitch, and heave motion sensor data
 * 
 * Pattern: Follows Foxglove panel extension pattern with context.subscribe()
 * and context.onRender() handler chaining similar to AzimuthThruster
 * 
 * @param context - Foxglove PanelExtensionContext for topic subscriptions
 * @param leftThrusterTopic - ROS topic path for thruster data (e.g., "/thruster/left/thrust")
 * @param speedTopic - ROS topic path for speed data (e.g., "/sensors/speed")
 * @param motionTopic - ROS topic path for motion data (e.g., "/sensors/motion")
 * @returns MetersData object with real-time sensor values
 */
export function useMetersData(
  context: PanelExtensionContext,
  leftThrusterTopic: string,
  speedTopic: string,
  motionTopic: string
): MetersData {
  const [leftMeterValue, setLeftMeterValue] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(0);
  const [roll, setRoll] = useState<number>(0);
  const [pitch, setPitch] = useState<number>(0);
  const [heave, setHeave] = useState<number>(0);

  useEffect(() => {
    // Subscribe to all three topics for real-time data updates
    // Foxglove will call onRender whenever new messages arrive on these topics
    context.subscribe([
      { topic: leftThrusterTopic },
      { topic: speedTopic },
      { topic: motionTopic }
    ]);

    /**
     * Render handler - processes incoming ROS messages
     * Called by Foxglove when new data is available on subscribed topics
     * @param renderState - Contains currentFrame with array of messages
     * @param done - Callback to signal processing is complete
     */
    const renderHandler = (renderState: any, done: () => void) => {
      if (renderState.currentFrame && renderState.currentFrame.length > 0) {
        renderState.currentFrame.forEach((message: any) => {
          const data = message.message;
          
          // Process thruster data
          if (message.topic === leftThrusterTopic) {
            // Support multiple message formats: { data: number }, { thrust: number }, or direct number
            const thrustValue = data?.data ?? data?.thrust ?? data?.value ?? data;
            if (typeof thrustValue === 'number') {
              setLeftMeterValue(thrustValue);
            }
          } 
          // Process speed data
          else if (message.topic === speedTopic) {
            // Support multiple message formats: { data: number }, { speed: number }, or direct number
            const speedValue = data?.data ?? data?.speed ?? data?.value ?? data;
            if (typeof speedValue === 'number') {
              setSpeed(speedValue);
            }
          } 
          // Process motion sensor data (roll, pitch, heave)
          else if (message.topic === motionTopic) {
            // Expecting combined motion data: { roll: number, pitch: number, heave: number }
            if (data?.roll !== undefined) {
              setRoll(data.roll);
            }
            if (data?.pitch !== undefined) {
              setPitch(data.pitch);
            }
            if (data?.heave !== undefined) {
              setHeave(data.heave);
            }
          }
        });
      }
      done(); // Signal that message processing is complete
    };

    // Store the original onRender handler if it exists (for handler chaining)
    const originalHandler = context.onRender;
    
    // Chain handlers together to avoid overwriting existing handlers
    // This allows multiple hooks to coexist in the same panel
    context.onRender = (renderState: any, done: () => void) => {
      if (originalHandler) {
        originalHandler(renderState, () => {});
      }
      renderHandler(renderState, done);
    };

    return () => {
      // Restore original handler on cleanup
      if (originalHandler) {
        context.onRender = originalHandler;
      }
    };
  }, [context, leftThrusterTopic, speedTopic, motionTopic]);

  return { leftMeterValue, speed, roll, pitch, heave };
}
