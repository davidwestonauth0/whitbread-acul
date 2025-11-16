import React, { useRef, useState, useEffect } from 'react';
// import Select, { SelectInstance } from "react-select";
import AuthChallenge from "../AuthChallenge";
import PasswordChecklist from "react-password-checklist"
import Loader from "../Loader";

type SignupPasswordFormProps = {
  signupPasswordManager: any;
};

export const SignupPasswordForm: React.FC<SignupPasswordFormProps> = ({
  signupPasswordManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);

//   const confirmPasswordRef = useRef<HTMLInputElement>(null);
//   const firstNameRef = useRef<HTMLInputElement>(null);
//   const lastNameRef = useRef<HTMLInputElement>(null);
//   interface Option {
//     value: string;
//     label: string;
//   }
//   const prefLanguageRef = useRef<SelectInstance<Option> | null>(null);

    useEffect(() => {
        setIsLoading(false);
  //       if (loginPasswordManager.untrustedData.submittedFormData['ulp-password'] && loginPasswordManager.transaction.hasErrors === false) {
  //           const username = userNameRef.current?.value ?? "";
  //           const password = loginPasswordManager.untrustedData.submittedFormData['ulp-password'];
  //
  //           const rememberDevice = loginPasswordManager.untrustedData.submittedFormData['ulp-remember-me']
  //           var captcha = "";
  //           if (loginPasswordManager.screen.isCaptchaAvailable) {
  //               captcha = (document.getElementById('captcha') as HTMLInputElement).value
  //           }
  //           loginPasswordManager.login({username, password, 'ulp-remember-me': rememberDevice, captcha: loginPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
  //       } else {
  //         setIsLoading(false);
  //       }
    }, []);

//   const options: Option[] = [
//       { value: 'english', label: 'English' },
//     { value: 'spanish', label: 'Spanish' },
//     { value: 'dutch', label: 'Dutch' },
//     { value: 'german', label: 'German' }]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

//     const confirmPassword = confirmPasswordRef.current?.value ?? "";
//     const firstName = firstNameRef.current?.value ?? "";
//     const lastName = lastNameRef.current?.value ?? "";
//     const prefLanguage = prefLanguageRef.current?.getValue()[0].value ?? "";
    var captcha = "";
    if (signupPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }

    if (isValidPassword) {
        //signupPasswordManager.signup({email, 'ulp-first-name': firstName, 'ulp-last-name': lastName, 'ulp-preferred-language': prefLanguage, password, captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
        signupPasswordManager.signup({email, password, "ulp-remember-me": rememberDevice, captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : ""})

    }
    setIsLoading(false)
  };

      const emailChange = async () => {
          setIsLoading(true);
          console.log("in email change")
          window.location.href=signupPasswordManager.screen.editIdentifierLink
          //setIsLoading(false);
      };

  const [password, setPassword] = useState("")
//   const [passwordAgain, setPasswordAgain] = useState("")
  const [isValidPassword, setIsValidPassword] = useState(false)
        const [isPasswordVisible, setIsPasswordVisible] = useState(false);
//         const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
          <>
          {isLoading && (
            <div className="flex-grow flex items-center justify-center">
            <Loader />
            </div>

          )}
    <div className="mb-4">
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          {signupPasswordManager.screen.texts.emailPlaceholder}
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-3 py-2 bg-gray-100 border border-black-300 rounded-md focus:outline-none"
          placeholder={signupPasswordManager.screen.texts.emailPlaceholder}
          value={signupPasswordManager.screen.data.email}
            onClick={emailChange}
            onFocus={emailChange}
          required
          defaultValue={signupPasswordManager.screen.data.email}
          ref={emailRef}
        />
      </div>


          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                value={password}
                autoComplete="new-password"
                onChange={e => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 pr-16"
                placeholder="Enter your password"
                autoFocus
                required
                ref={passwordRef}
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-bold text-gray-600 border-l border-gray-300 bg-gray-50 rounded-r-md hover:bg-gray-100"
              >
                {isPasswordVisible ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>


        <PasswordChecklist
                rules={["minLength","number","lowercase","capital"]}
                minLength={signupPasswordManager.transaction.passwordPolicy.minLength}
                value={password}
                onChange={(isValid) => {setIsValidPassword(isValid)}}
        />
<div className="mt-4 space-y-2"></div>
      {signupPasswordManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={signupPasswordManager.screen.captcha.siteKey}
          />
        </div>
      )}


        <div className="mb-4">
          <label
            htmlFor="rememberDevice"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              disabled={isLoading}
              className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            />
            &nbsp;Stay logged in on this device?
          </label>
        </div>




        <div className="mb-4">
          <label
            htmlFor="terms"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              disabled={isLoading}
              className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            />
            &nbsp;I have read, understood and agree to the <a href="https://www.premierinn.com/gb/en/terms/booking-terms-and-conditions.html" target="_blank">Terms and Conditions</a> and <a href="https://www.premierinn.com/gb/en/terms/privacy-policy.html" target="_blank">Privacy Policy</a>. Find out more about <a href="https://www.premierinn.com/gb/en/terms/privacy-policy.html" target="_blank">how we use your data</a>.
          </label>
        </div>

      <button
        type="submit"
        className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
      >
        {signupPasswordManager.screen.texts.buttonText}
      </button>

      </form>
    </div>
    </>
  );
};

