import { useState, useEffect } from 'react';
import { PanelExtensionContext } from '@foxglove/extension';

interface ThrusterData {
  angle: number;
  thrust: number;
}

export function useThrusterData(
  context: PanelExtensionContext,
  angleTopic: string,
  thrustTopic: string
): ThrusterData {
  const [angle, setAngle] = useState<number>(0);
  const [thrust, setThrust] = useState<number>(0);

  useEffect(() => {
    context.subscribe([{ topic: angleTopic }, { topic: thrustTopic }]);

    const renderHandler = (renderState: any, done: () => void) => {
      if (renderState.currentFrame && renderState.currentFrame.length > 0) {
        renderState.currentFrame.forEach((message: any) => {
          const data = (message.message as any).data ?? (message.message as any).angle ?? (message.message as any).thrust ?? 0;
          
          if (message.topic === angleTopic) {
            setAngle(data);
          } else if (message.topic === thrustTopic) {
            setThrust(data);
          }
        });
      }
      done();
    };

    // Store the original handler if it exists
    const originalHandler = context.onRender;
    
    // Chain handlers together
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
  }, [context, angleTopic, thrustTopic]);

  return { angle, thrust };
}
