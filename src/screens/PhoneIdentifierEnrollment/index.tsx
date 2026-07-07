import React, { useState } from 'react';
import PhoneIdentifierEnrollmentInstance from '@auth0/auth0-acul-js/phone-identifier-enrollment';
import { PhoneIdentifierEnrollmentView } from '../../components/phone/PhoneIdentifierEnrollmentView';

const PhoneIdentifierEnrollment: React.FC = () => {
  const [manager] = useState(() => new PhoneIdentifierEnrollmentInstance());
  console.log(manager);
  return <PhoneIdentifierEnrollmentView manager={manager} />;
};

export default PhoneIdentifierEnrollment;
