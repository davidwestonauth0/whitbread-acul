import React, { useState } from "react";
import MfaSmsChallenge from '@auth0/auth0-acul-js/reset-password-mfa-sms-challenge';
import { SMSChallengeView } from '../../../../../components/reset-password/mfa/sms/SMSChallengeView';

const SMSChallenge: React.FC = () => {
  const [smsChallengeManager] = useState(() => new MfaSmsChallenge());
  return <SMSChallengeView manager={smsChallengeManager} />;
};

export default SMSChallenge;