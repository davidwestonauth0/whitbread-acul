import React, { useRef } from 'react';
import GreenButton from '../GreenButton';
import { FloatLabelInput } from '../FloatLabelInput';

type VerifyPhoneFormProps = {
  manager: any;
};

export const VerifyPhoneForm: React.FC<VerifyPhoneFormProps> = ({ manager }) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const code = codeRef.current?.value ?? "";
    manager.submitPhoneChallenge({ code });
  };

  return (
    <div className="mb-4">
      <div className="mb-4">
        <FloatLabelInput
          type="text"
          id="code"
          label="Code"
          ref={codeRef}
          required
        />
        <p><button
            type="button"
            onClick={() => manager.returnToPrevious()}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
            Back
        </button></p>
        <p><button
            type="button"
            onClick={() => manager.resendCode()}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
            Resend
        </button></p>
      </div>


      <GreenButton onClick={handleSubmit}>
        Continue
      </GreenButton>
    </div>
  );
};
