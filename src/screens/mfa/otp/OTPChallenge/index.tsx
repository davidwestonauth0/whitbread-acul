import React, { useState } from "react";
import MfaOtpChallenge from '@auth0/auth0-acul-js/mfa-otp-challenge';
import { OTPChallengeView } from '../../../../components/mfa/otp/OTPChallengeView';

const OTPChallenge: React.FC = () => {
  const [otpChallengeManager] = useState(() => new MfaOtpChallenge());
  return (
    <OTPChallengeView
      otpChallengeManager={otpChallengeManager}
    />
  );
};

export default OTPChallenge;