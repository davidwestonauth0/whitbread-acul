import React, { useState } from "react";
import ResetPasswordInstance from "@auth0/auth0-acul-js/reset-password";
import { ResetPasswordView } from '../../../components/reset-password/ResetPasswordView';

const ResetPassword: React.FC = () => {
  const [resetPasswordManager] = useState(() => new ResetPasswordInstance());
  return (
    <ResetPasswordView
      resetPasswordManager={resetPasswordManager}
    />
  );
};

export default ResetPassword;