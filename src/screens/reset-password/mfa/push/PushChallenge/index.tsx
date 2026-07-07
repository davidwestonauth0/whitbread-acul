import React, { useState } from "react";
import MfaPushChallengePush from '@auth0/auth0-acul-js/reset-password-mfa-push-challenge-push';
import { PushChallengeView } from '../../../../../components/reset-password/mfa/push/PushChallengeView';

const PushChallenge: React.FC = () => {
  const [pushChallengeManager] = useState(() => new MfaPushChallengePush());
  return (
    <PushChallengeView
      pushChallengeManager={pushChallengeManager}
    />
  );
};

export default PushChallenge;