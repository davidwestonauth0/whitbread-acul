import React, { useState } from "react";
import ResetPasswordRequestInstance from "@auth0/auth0-acul-js/reset-password-request";
import { ResetPasswordRequestView } from '../../../components/reset-password/ResetPasswordRequestView';

const ResetPasswordRequest: React.FC = () => {
  const [resetPasswordRequestManager] = useState(() => new ResetPasswordRequestInstance());
  return (
    <ResetPasswordRequestView
      resetPasswordRequestManager={resetPasswordRequestManager}
    />
  );
};

export default ResetPasswordRequest;