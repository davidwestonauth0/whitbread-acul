import React, { useState } from "react";
import SignupIdInstance from "@auth0/auth0-acul-js/signup-id";
import { SignupView } from '../../components/signup/SignupView';

const SignupId: React.FC = () => {
  const [signupIdManager] = useState(() => new SignupIdInstance());
  console.log(signupIdManager);
  return <SignupView signupIdManager={signupIdManager} />;
};

export default SignupId;
