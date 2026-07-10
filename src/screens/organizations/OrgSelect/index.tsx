import React, { useState } from "react";
import OrganizationSelection from '@auth0/auth0-acul-js/organization-selection';
import { OrgSelectView } from '../../../components/organizations/OrgSelectView';

const OrgSelect: React.FC = () => {
  const [manager] = useState(() => new OrganizationSelection());
  console.log(manager);
  return <OrgSelectView manager={manager} />;
};

export default OrgSelect;