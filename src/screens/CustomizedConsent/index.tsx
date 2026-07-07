import React, { useState } from 'react';
import CustomizedConsentInstance from '@auth0/auth0-acul-js/customized-consent';
import { CustomizedConsentView } from '../../components/consent/CustomizedConsentView';

const CustomizedConsent: React.FC = () => {
  const [manager] = useState(() => new CustomizedConsentInstance());
  console.log(manager);
  return <CustomizedConsentView manager={manager} />;
};

export default CustomizedConsent;
