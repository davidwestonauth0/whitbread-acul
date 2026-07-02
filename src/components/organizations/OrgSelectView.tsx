
// components/LoginView.tsx
import React, { useRef } from 'react';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type OrgSelectViewProps = {
  orgSelectManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (org: string) => void;
};

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({
  orgSelectManager,
  onContinue
}) => {
     const orgRef = useRef<HTMLInputElement>(null);
      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
         const org = orgRef.current?.value ?? "";
         onContinue(org);
       };

   return (
  <ScreenLayout>
          <h2 className="text-3xl font-bold mb-6">{orgSelectManager.screen.texts?.title ?? 'Organization Name'}</h2>
          <p>{orgSelectManager.screen.texts?.description ?? 'Enter organization name'}</p>
                            <div className="mt-4 space-y-2"></div>

        <div className="mt-4 space-y-2"></div>
        <ErrorMessageNew title="An error occurred" errors={orgSelectManager.transaction.errors} />
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
           {orgSelectManager.screen.texts?.orgCodeLabel ?? 'One time code'}
          </label>
          <input
            type="text"
            id="org"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={orgSelectManager.screen.texts?.orgNamePlaceholder ?? 'Enter the organization name'}
            required
            ref={orgRef}
          />
        </div>
      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        {orgSelectManager.screen.texts?.buttonText ?? 'Continue'}
      </button>
      </form>

      <div className="border-t border-gray-300 my-4" />



  </ScreenLayout>
);
};
