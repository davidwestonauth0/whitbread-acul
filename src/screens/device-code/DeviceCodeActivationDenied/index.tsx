import React, { useState } from "react";
import DeviceCodeActivationDeniedSdk from "@auth0/auth0-acul-js/device-code-activation-denied";
import { DeviceCodeActivationDeniedView } from '../../../components/device-code/DeviceCodeActivationDeniedView';

const DeviceCodeActivationDenied: React.FC = () => {
  const [deviceCodeActivationDeniedManager] = useState(() => new DeviceCodeActivationDeniedSdk());
  console.log(deviceCodeActivationDeniedManager);

  return (
    <DeviceCodeActivationDeniedView
        deviceCodeActivationDeniedManager={deviceCodeActivationDeniedManager}
    />
  );
};

export default DeviceCodeActivationDenied;