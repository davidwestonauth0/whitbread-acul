import React, { useState } from "react";
import MfaVoiceChallenge from '@auth0/auth0-acul-js/reset-password-mfa-voice-challenge';
import { VoiceChallengeView } from '../../../../../components/reset-password/mfa/voice/VoiceChallengeView';

const VoiceChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaVoiceChallenge());
  return <VoiceChallengeView manager={manager} />;
};

export default VoiceChallenge;