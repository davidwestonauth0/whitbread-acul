import React, { useState } from "react";
import MfaSmsEnrollment from '@auth0/auth0-acul-js/mfa-sms-enrollment';
import { SMSEnrollView } from '../../../../components/mfa/sms/SMSEnrollView';

const SMSEnroll: React.FC = () => {
  const [manager] = useState(() => new MfaSmsEnrollment());
  return <SMSEnrollView manager={manager} />;
};

export default SMSEnroll;