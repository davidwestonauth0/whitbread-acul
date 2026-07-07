import React, { useState } from "react";
import MfaPhoneChallenge from '@auth0/auth0-acul-js/mfa-phone-challenge';
import { PhoneChallengeView } from '../../../../components/mfa/phone/PhoneChallengeView';

const PhoneChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaPhoneChallenge());
  return <PhoneChallengeView manager={manager} />;
};

export default PhoneChallenge;