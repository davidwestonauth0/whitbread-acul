import React, { useState } from 'react';
import SignupInstance from '@auth0/auth0-acul-js/signup';
import { SignupCombinedView } from '../../components/signup/SignupCombinedView';

const Signup: React.FC = () => {
  const [manager] = useState(() => new SignupInstance());
  console.log(manager);
  return <SignupCombinedView manager={manager} />;
};

export default Signup;
