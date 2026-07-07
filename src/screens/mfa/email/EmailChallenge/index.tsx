import React, { useState } from "react";
import MfaEmailChallenge from '@auth0/auth0-acul-js/mfa-email-challenge';
import { EmailChallengeView } from '../../../../components/mfa/email/EmailChallengeView';

const EmailChallenge: React.FC = () => {
  const [emailChallengeManager] = useState(() => new MfaEmailChallenge());

  return (
    <EmailChallengeView
      emailChallengeManager={emailChallengeManager}
    />
  );
};

export default EmailChallenge;