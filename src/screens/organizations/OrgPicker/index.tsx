import React, { useState } from "react";
import OrganizationPicker from "@auth0/auth0-acul-js/organization-picker";
import { OrgPickerView } from '../../../components/organizations/OrgPickerView';

const OrgPicker: React.FC = () => {
  const [orgPickerManager] = useState(() => new OrganizationPicker());
  console.log(orgPickerManager);
  return (
    <OrgPickerView
      orgPickerManager={orgPickerManager}
    />
  );
};

export default OrgPicker;