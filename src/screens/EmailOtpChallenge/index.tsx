import React, { useState } from 'react';
import EmailOtpChallengeInstance from '@auth0/auth0-acul-js/email-otp-challenge';
import { EmailOtpChallengeView } from '../../components/email-otp/EmailOtpChallengeView';

const EmailOtpChallenge: React.FC = () => {
  const [manager] = useState(() => new EmailOtpChallengeInstance());
  console.log(manager);
  return <EmailOtpChallengeView manager={manager} />;
};

export default EmailOtpChallenge;
