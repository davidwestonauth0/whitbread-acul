import React, { useState } from 'react';
import LogoutInstance from '@auth0/auth0-acul-js/logout';
import { LogoutView } from '../../components/logout/LogoutView';

const Logout: React.FC = () => {
  const [logoutManager] = useState(() => new LogoutInstance());
  console.log(logoutManager);
  return <LogoutView logoutManager={logoutManager} />;
};

export default Logout;
