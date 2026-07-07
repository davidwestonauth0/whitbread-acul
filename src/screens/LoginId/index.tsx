import React, { useState } from "react";
import LoginIdInstance from "@auth0/auth0-acul-js/login-id";
import { LoginView } from '../../components/login/LoginView';

const LoginId: React.FC = () => {
  const [manager] = useState(() => new LoginIdInstance());
  console.log(manager);

  return (
    <LoginView
      manager={manager}
    />
  );
};

export default LoginId;