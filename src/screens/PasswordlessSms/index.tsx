import React, { useState } from "react";
import LoginPasswordlessSmsInstance from "@auth0/auth0-acul-js/login-passwordless-sms-otp";
import { LoginSmsPasswordlessView } from '../../components/sms-passwordless/LoginSmsPasswordlessView';

const PasswordlessSms: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordlessSmsInstance());
  console.log(manager);
  return <LoginSmsPasswordlessView manager={manager} />;
};

export default PasswordlessSms;