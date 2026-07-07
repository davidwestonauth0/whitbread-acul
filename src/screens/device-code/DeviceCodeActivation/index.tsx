import React, { useState } from "react";
import DeviceCodeActivation from "@auth0/auth0-acul-js/device-code-activation";
import { DeviceCodeActivationView } from '../../../components/device-code/DeviceCodeActivationView';

const DeviceCodeActivationScreen: React.FC = () => {
  const [manager] = useState(() => new DeviceCodeActivation());
  console.log(manager);

  return (
    <DeviceCodeActivationView
        deviceCodeActivationManager={manager}
    />
  );
};

export default DeviceCodeActivationScreen;