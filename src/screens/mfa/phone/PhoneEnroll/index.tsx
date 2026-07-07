import React, { useState } from "react";
import MfaPhoneEnrollment from '@auth0/auth0-acul-js/mfa-phone-enrollment';
import { PhoneEnrollView } from '../../../../components/mfa/phone/PhoneEnrollView';

const PhoneEnroll: React.FC = () => {
  const [phoneEnrollManager] = useState(() => new MfaPhoneEnrollment());

  return (
    <PhoneEnrollView
      phoneEnrollManager={phoneEnrollManager}
    />
  );
};

export default PhoneEnroll;