import React, { useState } from "react";
import MfaPushEnrollmentQr from '@auth0/auth0-acul-js/mfa-push-enrollment-qr';
import { PushEnrollQRView } from '../../../../components/mfa/push/PushEnrollQRView';

const PushEnrollQR: React.FC = () => {
  const [pushEnrollQRManager] = useState(() => new MfaPushEnrollmentQr());
  return (
    <PushEnrollQRView
      pushEnrollQRManager={pushEnrollQRManager}
    />
  );
};

export default PushEnrollQR;