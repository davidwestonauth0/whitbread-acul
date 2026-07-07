import React, { useState } from "react";
import MfaWebAuthnRoamingChallenge from '@auth0/auth0-acul-js/reset-password-mfa-webauthn-roaming-challenge';
import { WebAuthnRoamingChallengeView } from '../../../../../components/reset-password/mfa/webauthn/WebAuthnRoamingChallengeView';

const WebAuthnRoamingChallenge: React.FC = () => {
  const [webauthnRoamingChallengeManager] = useState(() => new MfaWebAuthnRoamingChallenge());

  return (
    <WebAuthnRoamingChallengeView
      webauthnRoamingChallengeManager={webauthnRoamingChallengeManager}
    />
  );
};

export default WebAuthnRoamingChallenge;