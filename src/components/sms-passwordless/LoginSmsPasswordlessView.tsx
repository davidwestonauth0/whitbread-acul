import React from 'react';
import { LoginSmsPasswordlessForm } from './LoginSmsPasswordlessForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { AuthLinks } from '../AuthLinks';
import { ScreenLayout } from '../ScreenLayout';


type LoginSmsPasswordlessViewProps = {
  manager: any;
};

export const LoginSmsPasswordlessView: React.FC<LoginSmsPasswordlessViewProps> = ({
  manager
}) => (
  <ScreenLayout>
    <h2 className="text-3xl font-bold mb-6">{manager.screen.texts?.title ?? 'Log in'}</h2>

    <LoginSmsPasswordlessForm
      manager={manager}
      username={manager.screen.data.username}
      editLink={manager.screen.editIdentifierLink}
      isCaptchaAvailable={manager.screen.isCaptchaAvailable}
      captchaImage={manager.screen.captchaImage}
    />

    <form method='post' data-form-secondary='true'>
      <input type='hidden' name='state' value={manager.transaction.state}></input>
      <input type='hidden' name='connection' value='WithUsername'></input>
      <button type='submit' id='switchConnectionButton' data-action-button-secondary='true' className="text-[#00798E] hover:underline">
          {manager.screen.texts?.switchToPasswordActionText ?? 'Login with your password'}
      </button>
   </form>


    {manager.screen.links && (
      <AuthLinks
        resetPasswordLink={manager.screen.resetPasswordLink}
      />
    )}

    <ErrorMessageNew title={manager.screen.texts?.errorTitle ?? 'An error occurred'} errors={manager.transaction.errors} />
  </ScreenLayout>
);
