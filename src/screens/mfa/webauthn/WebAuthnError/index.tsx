import React, { useState } from "react";
import MfaWebAuthnError from '@auth0/auth0-acul-js/mfa-webauthn-error';
import { WebAuthnErrorView } from '../../../../components/mfa/webauthn/WebAuthnErrorView';

const WebAuthnError: React.FC = () => {
  const [webauthnErrorManager] = useState(() => new MfaWebAuthnError());

  return (
    <WebAuthnErrorView
      webauthnErrorManager={webauthnErrorManager}
    />
  );
};

export default WebAuthnError;