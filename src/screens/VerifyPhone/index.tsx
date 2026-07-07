import React, { useState } from "react";
import VerifyPhoneInstance from "@auth0/auth0-acul-js/phone-identifier-challenge";
import { VerifyPhoneView } from '../../components/verify-phone/VerifyPhoneView';

const VerifyPhone: React.FC = () => {
  const [manager] = useState(() => new VerifyPhoneInstance());
  console.log(manager);
  return <VerifyPhoneView manager={manager} />;
};

export default VerifyPhone;
