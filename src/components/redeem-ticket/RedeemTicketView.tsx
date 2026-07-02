// components/LoginView.tsx
import React from 'react';
import { ScreenLayout } from '../ScreenLayout';

type RedeemTicketViewProps = {
  onContinue: () => void;
};

export const RedeemTicketView: React.FC<RedeemTicketViewProps> = ({
  onContinue
}) => {

  onContinue()

  return (
    <ScreenLayout showBack={false}>
      <></>
    </ScreenLayout>
  );
};
