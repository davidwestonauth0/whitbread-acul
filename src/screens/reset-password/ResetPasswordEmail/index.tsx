import React, { useState } from "react";
import ResetPasswordEmail from '@auth0/auth0-acul-js/reset-password-email';
import { ResetPasswordEmailView } from '../../../components/reset-password/ResetPasswordEmailView';

const ResetPasswordEmailScreen: React.FC = () => {
  const [resetPasswordEmailManager] = useState(() => new ResetPasswordEmail());
  return (
    <ResetPasswordEmailView
      resetPasswordEmailManager={resetPasswordEmailManager}
    />
  );
};

export default ResetPasswordEmailScreen;