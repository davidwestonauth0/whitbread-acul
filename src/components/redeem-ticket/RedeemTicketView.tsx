import React from 'react';
import { ScreenLayout } from '../ScreenLayout';

type RedeemTicketViewProps = {
  manager: any;
};

export const RedeemTicketView: React.FC<RedeemTicketViewProps> = ({
  manager
}) => {

  manager.continue()

  return (
    <ScreenLayout showBack={false}>
      <></>
    </ScreenLayout>
  );
};
