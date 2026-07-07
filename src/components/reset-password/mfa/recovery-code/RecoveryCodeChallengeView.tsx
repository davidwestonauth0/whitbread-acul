import React, { useRef } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";
import GreenButton from "../../../GreenButton";
import { FloatLabelInput } from "../../../FloatLabelInput";

type RecoveryCodeChallengeViewProps = {
  manager: any;
};

export const RecoveryCodeChallengeView: React.FC<
  RecoveryCodeChallengeViewProps
> = ({ manager }) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    manager.continue(code);
  };

  const handleTryAnotherMethod = async () => {
    await manager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{manager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p>
        {manager.screen.texts?.description ?? 'Enter your recovery code.'}
      </p>
      <ErrorMessageNew title="An error occurred" errors={manager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="code"
            label={manager.screen.texts?.recoveryCodeLabel ?? 'Recovery Code'}
            ref={codeRef}
            required
            autoFocus
          />
        </div>
        <GreenButton type="submit">
          {manager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {manager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
