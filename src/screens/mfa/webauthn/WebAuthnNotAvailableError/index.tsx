import React, { useState } from 'react';
import WebAuthnNotAvailableErrorInstance from '@auth0/auth0-acul-js/mfa-webauthn-not-available-error';
import { WebAuthnNotAvailableErrorView } from '../../../../components/mfa/webauthn/WebAuthnNotAvailableErrorView';

const WebAuthnNotAvailableError: React.FC = () => {
  const [manager] = useState(() => new WebAuthnNotAvailableErrorInstance());
  return <WebAuthnNotAvailableErrorView manager={manager} />;
};

export default WebAuthnNotAvailableError;
