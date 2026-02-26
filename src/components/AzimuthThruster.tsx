import React from 'react';
import { PanelExtensionContext } from '@foxglove/extension';
import { ObcAzimuthThruster } from '@oicl/openbridge-webcomponents-react/navigation-instruments/azimuth-thruster/azimuth-thruster';
import { useThrusterData } from '../hooks/useThrusterData';

interface AzimuthThrusterProps {
  context: PanelExtensionContext;
  angleTopic: string;
  thrustTopic: string;
}

export const AzimuthThruster: React.FC<AzimuthThrusterProps> = ({
  context,
  angleTopic,
  thrustTopic,
}) => {
  const { angle, thrust } = useThrusterData(context, angleTopic, thrustTopic);

  return (
    <div data-obc-theme="day">
      <ObcAzimuthThruster
        angle={angle}
        thrust={thrust}
      />
    </div>
  );
};

export default AzimuthThruster;
