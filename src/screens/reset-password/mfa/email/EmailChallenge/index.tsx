import React, { useState } from "react";
import MfaEmailChallenge from '@auth0/auth0-acul-js/reset-password-mfa-email-challenge';
import { EmailChallengeView } from '../../../../../components/reset-password/mfa/email/EmailChallengeView';

const EmailChallenge: React.FC = () => {
  const [emailChallengeManager] = useState(() => new MfaEmailChallenge());
  return <EmailChallengeView manager={emailChallengeManager} />;
};

export default EmailChallenge;