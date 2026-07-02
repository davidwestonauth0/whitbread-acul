import React, { useRef } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { FloatLabelInput } from "../../../FloatLabelInput";

type RecoveryCodeChallengeViewProps = {
  recoveryCodeChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string) => void;
};

export const RecoveryCodeChallengeView: React.FC<
  RecoveryCodeChallengeViewProps
> = ({ recoveryCodeChallengeManager, onContinue }) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    onContinue(code);
  };

  const handleTryAnotherMethod = async () => {
    await recoveryCodeChallengeManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{recoveryCodeChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p>
        {recoveryCodeChallengeManager.screen.texts?.description ?? 'Enter your recovery code.'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={recoveryCodeChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="code"
            label={recoveryCodeChallengeManager.screen.texts?.recoveryCodeLabel ?? 'Recovery Code'}
            ref={codeRef}
            required
            autoFocus
          />
        </div>
        <GreenButton type="submit">
          {recoveryCodeChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {recoveryCodeChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
