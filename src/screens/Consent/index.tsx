import React, { useState } from 'react';
import ConsentInstance from '@auth0/auth0-acul-js/consent';
import { ConsentView } from '../../components/consent/ConsentView';

const Consent: React.FC = () => {
  const [manager] = useState(() => new ConsentInstance());
  console.log(manager);
  return <ConsentView manager={manager} />;
};

export default Consent;
