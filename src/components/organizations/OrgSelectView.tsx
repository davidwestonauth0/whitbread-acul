import React, { useRef } from 'react';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';
import { FloatLabelInput } from '../FloatLabelInput';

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
          <p className="text-gray-600 mb-6">{orgSelectManager.screen.texts?.description ?? 'Enter organization name'}</p>

        <ErrorMessageNew title="An error occurred" errors={orgSelectManager.transaction.errors} />
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <FloatLabelInput
            type="text"
            id="org"
            label={orgSelectManager.screen.texts?.orgCodeLabel ?? 'One time code'}
            ref={orgRef}
            autoFocus
            required
          />
        </div>
      <GreenButton type="submit">
        {orgSelectManager.screen.texts?.buttonText ?? 'Continue'}
      </GreenButton>
      </form>


  </ScreenLayout>
);
};
