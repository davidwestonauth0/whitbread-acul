import React, { useState } from 'react';
import LoginEmailVerificationInstance from '@auth0/auth0-acul-js/login-email-verification';
import { LoginEmailVerificationView } from '../../components/login/LoginEmailVerificationView';

const LoginEmailVerification: React.FC = () => {
  const [manager] = useState(() => new LoginEmailVerificationInstance());
  console.log(manager);
  return <LoginEmailVerificationView manager={manager} />;
};

export default LoginEmailVerification;
