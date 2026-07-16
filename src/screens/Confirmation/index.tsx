import React, { useState } from 'react';
import Confirmation from '@auth0/auth0-acul-js/confirmation';
import { ConfirmationView } from '../../components/confirmation/ConfirmationView';

const ConfirmationScreen: React.FC = () => {
  const [manager] = useState(() => new Confirmation());
  return <ConfirmationView manager={manager} />;
};

export default ConfirmationScreen;
