import React, { useState } from 'react';
import LogoutAbortedInstance from '@auth0/auth0-acul-js/logout-aborted';
import { LogoutAbortedView } from '../../components/logout/LogoutAbortedView';

const LogoutAborted: React.FC = () => {
  const [logoutAbortedManager] = useState(() => new LogoutAbortedInstance());
  console.log(logoutAbortedManager);
  return <LogoutAbortedView logoutAbortedManager={logoutAbortedManager} />;
};

export default LogoutAborted;
