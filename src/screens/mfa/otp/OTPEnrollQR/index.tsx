import React, { useState } from "react";
import MfaOtpEnrollmentQr from '@auth0/auth0-acul-js/mfa-otp-enrollment-qr';
import { OTPEnrollQRView } from '../../../../components/mfa/otp/OTPEnrollQRView';

const OTPEnrollQR: React.FC = () => {
  const [manager] = useState(() => new MfaOtpEnrollmentQr());
  return <OTPEnrollQRView manager={manager} />;
};

export default OTPEnrollQR;