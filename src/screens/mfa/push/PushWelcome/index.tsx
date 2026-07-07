import React, { useState } from "react";
import MfaPushWelcome from '@auth0/auth0-acul-js/mfa-push-welcome';
import { PushWelcomeView } from '../../../../components/mfa/push/PushWelcomeView';

const PushWelcome: React.FC = () => {
  const [pushWelcomeManager] = useState(() => new MfaPushWelcome());

  return (
    <PushWelcomeView
      pushWelcomeManager={pushWelcomeManager}
    />
  );
};

export default PushWelcome;