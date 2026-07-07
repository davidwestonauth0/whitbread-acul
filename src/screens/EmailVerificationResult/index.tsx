import React, { useState } from 'react';
import EmailVerificationResultInstance from '@auth0/auth0-acul-js/email-verification-result';
import { EmailVerificationResultView } from '../../components/email-verification-result/EmailVerificationResultView';

const EmailVerificationResult: React.FC = () => {
  const [manager] = useState(() => new EmailVerificationResultInstance());
  console.log(manager);
  return <EmailVerificationResultView manager={manager} />;
};

export default EmailVerificationResult;
