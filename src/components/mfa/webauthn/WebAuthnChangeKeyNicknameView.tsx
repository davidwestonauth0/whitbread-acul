import React, { useState, ChangeEvent } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";
import { FloatLabelInput } from "../../FloatLabelInput";

type WebAuthnChangeKeyNicknameViewProps = {
  webauthnChangeKeyNicknameManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnChangeKeyNicknameView: React.FC<WebAuthnChangeKeyNicknameViewProps> = ({
  webauthnChangeKeyNicknameManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const currentNickname = webauthnChangeKeyNicknameManager.screen.data?.nickname ?? 'Unknown Key';
  const texts = webauthnChangeKeyNicknameManager.screen.texts ?? {};
  const [newNickname, setNewNickname] = useState<string>(webauthnChangeKeyNicknameManager.screen.data?.nickname ?? '');

  const handleNicknameChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setNewNickname(event.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnChangeKeyNicknameManager.continueWithNewNickname({nickname: newNickname});
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {webauthnChangeKeyNicknameManager.screen.texts?.title ?? 'Change Key Nickname'}
      </h2>
      <p className="text-gray-600 mb-6">
          {texts.description ?? `Update the nickname for your security key. The current nickname is "${currentNickname}".`}
      </p>
      <ErrorMessageNew title="An error occurred" errors={webauthnChangeKeyNicknameManager.transaction.errors} />
      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="current-nickname"
            label={texts.currentNicknameLabel ?? 'Current Nickname'}
            value={currentNickname}
            readOnly
            disabled={true}
          />
        </div>

        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="new-nickname"
            label={texts.newNicknameLabel ?? 'New Nickname'}
            value={newNickname}
            onChange={handleNicknameChange}
            autoFocus
            required
            disabled={isLoading}
          />
        </div>

        <GreenButton type="submit" disabled={isLoading}>
          {webauthnChangeKeyNicknameManager.screen.texts?.buttonText ?? 'Save Nickname'}
        </GreenButton>
      </form>
    </ScreenLayout>
  );
};
