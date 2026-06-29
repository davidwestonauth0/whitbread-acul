import React, { useState } from 'react';
import RecoveryCodeChallengeNewCodeInstance from '@auth0/auth0-acul-js/mfa-recovery-code-challenge-new-code';
import { RecoveryCodeChallengeNewCodeView } from '../../../../components/mfa/recovery-code/RecoveryCodeChallengeNewCodeView';

const RecoveryCodeChallengeNewCode: React.FC = () => {
  const [manager] = useState(() => new RecoveryCodeChallengeNewCodeInstance());
  return <RecoveryCodeChallengeNewCodeView manager={manager} />;
};

export default RecoveryCodeChallengeNewCode;
