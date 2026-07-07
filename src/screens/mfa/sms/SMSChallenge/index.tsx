import React, { useState } from "react";
import MfaSmsChallenge from '@auth0/auth0-acul-js/mfa-sms-challenge';
import { SMSChallengeView } from '../../../../components/mfa/sms/SMSChallengeView';

const SMSChallenge: React.FC = () => {
  const [smsChallengeManager] = useState(() => new MfaSmsChallenge());
  return (
    <SMSChallengeView
      smsChallengeManager={smsChallengeManager}
    />
  );
};

export default SMSChallenge;