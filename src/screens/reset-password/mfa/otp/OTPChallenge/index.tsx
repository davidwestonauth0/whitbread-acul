import React, { useState } from "react";
import MfaOtpChallenge from '@auth0/auth0-acul-js/reset-password-mfa-otp-challenge';
import { OTPChallengeView } from '../../../../../components/reset-password/mfa/otp/OTPChallengeView';

const OTPChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaOtpChallenge());
  return <OTPChallengeView manager={manager} />;
};

export default OTPChallenge;
