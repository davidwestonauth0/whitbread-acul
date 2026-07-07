import React, { useState } from "react";
import AcceptInvitation from '@auth0/auth0-acul-js/accept-invitation';
import { AcceptInviteView } from '../../../components/organizations/AcceptInviteView';

const AcceptOrgInvite: React.FC = () => {
  const [manager] = useState(() => new AcceptInvitation());
  return <AcceptInviteView manager={manager} />;
};

export default AcceptOrgInvite;