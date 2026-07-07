import React, { useState } from "react";
import ResetPasswordSuccessInstance from "@auth0/auth0-acul-js/reset-password-success";
import { ResetPasswordSuccessView } from '../../../components/reset-password/ResetPasswordSuccessView';

const ResetPasswordSuccess: React.FC = () => {
  const [resetPasswordSuccessManager] = useState(() => new ResetPasswordSuccessInstance());
  return (
    <ResetPasswordSuccessView
      resetPasswordSuccessManager={resetPasswordSuccessManager}
    />
  );
};

export default ResetPasswordSuccess;