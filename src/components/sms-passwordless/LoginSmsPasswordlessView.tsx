import React from 'react';
import { LoginSmsPasswordlessForm } from './LoginSmsPasswordlessForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { AuthLinks } from '../AuthLinks';
import { ScreenLayout } from '../ScreenLayout';


type LoginSmsPasswordlessViewProps = {
  loginPasswordlessSmsManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (username: string, otp: string, captcha: string) => void;
  onResend: () => void;
};

export const LoginSmsPasswordlessView: React.FC<LoginSmsPasswordlessViewProps> = ({
  loginPasswordlessSmsManager,
  onContinue,
  onResend
}) => (
  <ScreenLayout>
    <h2 className="text-3xl font-bold mb-6">{loginPasswordlessSmsManager.screen.texts?.title ?? 'Log in'}</h2>

    <LoginSmsPasswordlessForm
      onContinue={onContinue}
      onResend={onResend}
      username={loginPasswordlessSmsManager.screen.data.username}
      editLink={loginPasswordlessSmsManager.screen.editIdentifierLink}
      isCaptchaAvailable={loginPasswordlessSmsManager.screen.isCaptchaAvailable}
      captchaImage={loginPasswordlessSmsManager.screen.captchaImage}
    />

    <form method='post' data-form-secondary='true'>
      <input type='hidden' name='state' value={loginPasswordlessSmsManager.transaction.state}></input>
      <input type='hidden' name='connection' value='WithUsername'></input>
      <button type='submit' id='switchConnectionButton' data-action-button-secondary='true' className="text-[#00798E] hover:underline">
          {loginPasswordlessSmsManager.screen.texts?.switchToPasswordActionText ?? 'Login with your password'}
      </button>
   </form>


    {loginPasswordlessSmsManager.screen.links && (
      <AuthLinks
        resetPasswordLink={loginPasswordlessSmsManager.screen.resetPasswordLink}
      />
    )}

    <ErrorMessageNew title={loginPasswordlessSmsManager.screen.texts?.errorTitle ?? 'An error occurred'} errors={loginPasswordlessSmsManager.transaction.errors} />
  </ScreenLayout>
);
