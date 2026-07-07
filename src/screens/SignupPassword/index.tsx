import React, { useState } from "react";
import SignupPasswordInstance from "@auth0/auth0-acul-js/signup-password";
import { SignupPasswordView } from '../../components/signup/SignupPasswordView';

const SignupPassword: React.FC = () => {
  const [signupPasswordManager] = useState(() => new SignupPasswordInstance());
  console.log(signupPasswordManager);
  return (
    <SignupPasswordView
      signupPasswordManager={signupPasswordManager}
    />
  );
};

export default SignupPassword;