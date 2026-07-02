import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type RecoveryCodeEnrollmentViewProps = {
  recoveryCodeEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const RecoveryCodeEnrollmentView: React.FC<
  RecoveryCodeEnrollmentViewProps
> = ({ recoveryCodeEnrollmentManager }) => {
  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {recoveryCodeEnrollmentManager.screen.texts?.title ?? 'Save your recovery code'}
      </h2>

      <ErrorMessageNew
        title="An error occurred"
        errors={recoveryCodeEnrollmentManager.transaction.errors}
      />
      <div className="mb-4">
        <p className="text-gray-600 mb-6">{recoveryCodeEnrollmentManager.screen.texts?.description ?? 'Copy or write down this recovery code and store it somewhere safe. You can use it to log in if you lose access to your authenticator app.'}</p>
        <p className="mb-6 text-center font-mono text-lg bg-gray-100 p-3 rounded">
          {recoveryCodeEnrollmentManager.screen?.data?.textCode ??
            "******-******"}
        </p>

        <GreenButton
          onClick={recoveryCodeEnrollmentManager.continue({isCodeCopied: true})}
        >
          {recoveryCodeEnrollmentManager.screen.texts?.buttonText ?? 'I have saved the code'}
        </GreenButton>
      </div>
    </ScreenLayout>
  );
};
