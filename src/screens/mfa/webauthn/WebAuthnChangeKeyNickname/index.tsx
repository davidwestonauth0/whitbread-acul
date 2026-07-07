import React, { useState } from "react";
import MfaWebAuthnChangeKeyNickname from '@auth0/auth0-acul-js/mfa-webauthn-change-key-nickname';
import { WebAuthnChangeKeyNicknameView } from '../../../../components/mfa/webauthn/WebAuthnChangeKeyNicknameView';

const WebAuthnChangeKeyNickname: React.FC = () => {
  const [webauthnChangeKeyNicknameManager] = useState(() => new MfaWebAuthnChangeKeyNickname());

  return (
    <WebAuthnChangeKeyNicknameView
      webauthnChangeKeyNicknameManager={webauthnChangeKeyNicknameManager}
    />
  );
};

export default WebAuthnChangeKeyNickname;