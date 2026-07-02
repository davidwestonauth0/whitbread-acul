import React from "react";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type EnrollResultViewProps = {
  enrollResultManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const EnrollResultView: React.FC<EnrollResultViewProps> = ({
  enrollResultManager,
}) => (
  <ScreenLayout showBack={false}>
    <h2 className="text-2xl font-bold text-gray-900 mb-2">
      {enrollResultManager.screen.texts.title}
    </h2>
    <p className="text-gray-600 mb-6">{enrollResultManager.screen.texts.description}</p>

    <ErrorMessageNew title="An error occurred" errors={enrollResultManager.transaction.errors} />
  </ScreenLayout>
);
