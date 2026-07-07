import React, { useState } from "react";
import MfaRecoveryCodeChallenge from '@auth0/auth0-acul-js/reset-password-mfa-recovery-code-challenge';
import { RecoveryCodeChallengeView } from '../../../../../components/reset-password/mfa/recovery-code/RecoveryCodeChallengeView';

const RecoveryCodeChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaRecoveryCodeChallenge());
  return <RecoveryCodeChallengeView manager={manager} />;
};

export default RecoveryCodeChallenge;
