import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type RecoveryCodeEnrollmentViewProps = {
  manager: any;
};

export const RecoveryCodeEnrollmentView: React.FC<
  RecoveryCodeEnrollmentViewProps
> = ({ manager }) => {
  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts?.title ?? 'Save your recovery code'}
      </h2>

      <ErrorMessageNew
        title="An error occurred"
        errors={manager.transaction.errors}
      />
      <div className="mb-4">
        <p className="text-gray-600 mb-6">{manager.screen.texts?.description ?? 'Copy or write down this recovery code and store it somewhere safe. You can use it to log in if you lose access to your authenticator app.'}</p>
        <p className="mb-6 text-center font-mono text-lg bg-gray-100 p-3 rounded">
          {manager.screen?.data?.textCode ??
            "******-******"}
        </p>

        <GreenButton
          onClick={manager.continue({isCodeCopied: true})}
        >
          {manager.screen.texts?.buttonText ?? 'I have saved the code'}
        </GreenButton>
      </div>
    </ScreenLayout>
  );
};
