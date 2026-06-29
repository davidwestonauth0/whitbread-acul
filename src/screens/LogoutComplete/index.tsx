import React, { useState } from 'react';
import LogoutCompleteInstance from '@auth0/auth0-acul-js/logout-complete';
import { LogoutCompleteView } from '../../components/logout/LogoutCompleteView';

const LogoutComplete: React.FC = () => {
  const [logoutCompleteManager] = useState(() => new LogoutCompleteInstance());
  return <LogoutCompleteView logoutCompleteManager={logoutCompleteManager} />;
};

export default LogoutComplete;
