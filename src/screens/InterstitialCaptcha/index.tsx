import React, { useState } from 'react';
import InterstitialCaptchaInstance from '@auth0/auth0-acul-js/interstitial-captcha';
import { InterstitialCaptchaView } from '../../components/captcha/InterstitialCaptchaView';

const InterstitialCaptcha: React.FC = () => {
  const [manager] = useState(() => new InterstitialCaptchaInstance());
  console.log(manager);
  return <InterstitialCaptchaView manager={manager} />;
};

export default InterstitialCaptcha;
