import React, { useState } from "react";
import RedeemTicket from "@auth0/auth0-acul-js/redeem-ticket";
import { RedeemTicketView } from '../../components/redeem-ticket/RedeemTicketView';

const RedeemTicketScreen: React.FC = () => {
  const [manager] = useState(() => new RedeemTicket());
  console.log(manager);
  return <RedeemTicketView manager={manager} />;
};

export default RedeemTicketScreen;
