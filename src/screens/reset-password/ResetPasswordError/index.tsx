import React, { useState } from "react";
import ResetPasswordError from '@auth0/auth0-acul-js/reset-password-error';
import { ResetPasswordErrorView } from '../../../components/reset-password/ResetPasswordErrorView';

const ResetPasswordErrorScreen: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordError());
  return (
    <ResetPasswordErrorView
      resetPasswordErrorManager={manager}
    />
  );
};

export default ResetPasswordErrorScreen;