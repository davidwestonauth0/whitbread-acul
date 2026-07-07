import React from 'react';
import { VerifyPhoneForm } from './VerifyPhoneForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type VerifyPhoneViewProps = {
  manager: any;
};

export const VerifyPhoneView: React.FC<VerifyPhoneViewProps> = ({ manager }) => (
  <ScreenLayout>
    <h2 className="text-3xl font-bold mb-6">{manager.screen.texts?.title ?? 'Verify your phone number'}</h2>

    <VerifyPhoneForm manager={manager} />

    <ErrorMessageNew title="An error occurred" errors={manager.transaction.errors} />
  </ScreenLayout>
);
