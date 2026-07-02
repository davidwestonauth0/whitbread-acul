// components/LoginView.tsx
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
    <h2 className="text-xl text-center font-bold mb-6">
      {enrollResultManager.screen.texts.title}
    </h2>
    <p>{enrollResultManager.screen.texts.description}</p>

    <div className="border-t border-gray-300 my-4" />

    <ErrorMessageNew title="An error occurred" errors={enrollResultManager.transaction.errors} />
  </ScreenLayout>
);
