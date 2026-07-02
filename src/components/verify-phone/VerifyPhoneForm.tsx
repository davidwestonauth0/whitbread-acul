import React, { useRef } from 'react';
import { GreenButton } from '../GreenButton';
import { FloatLabelInput } from '../FloatLabelInput';

type VerifyPhoneFormProps = {
  onContinue: (code: string) => void;
  onBack: () => void;
  onResend: () => void;
};

export const VerifyPhoneForm: React.FC<VerifyPhoneFormProps> = ({
  onContinue,
  onResend,
  onBack
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const code = codeRef.current?.value ?? "";
    onContinue(code);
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
            onClick={onBack}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
            Back
        </button></p>
        <p><button
            type="button"
            onClick={onResend}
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
