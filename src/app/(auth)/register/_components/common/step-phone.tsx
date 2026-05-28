'use client';

import type { StepPhoneProps } from '@/types/register';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateUserData } from '@/redux/features/auth-registration-slice';
import { isValidPhoneNumber } from 'react-phone-number-input';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import dict from '@/dictionaries/ar.json';

import { checkPhoneAvailability } from '@/lib/actions/register';

import Form from '../form';
import FormBody from '../form/form-body';
import FormHeader from '../form/form-header';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormLabel from '../form/form-label';
import PhoneInputForm from '../form/phone-input-form';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

const { phone: phoneDict } = dict.auth.register;

export default function StepPhone({ onNext }: StepPhoneProps) {
  const [value, setValue] = useState<string | undefined>();
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const dispatch = useDispatch();

  const handleSendOtp = async () => {
    if (!value || !acceptedTerms || !isValidPhoneNumber(value)) return;

    setLoading(true);
    setDbError(null);

    try {
      const check = await checkPhoneAvailability(value);

      if (check && check.exists) {
        setDbError(phoneDict.alreadyRegistered);
        setLoading(false);
        return;
      }

      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          'recaptcha-container',
          { size: 'invisible' },
        );
      }

      const confirmation = await signInWithPhoneNumber(
        auth,
        value,
        window.recaptchaVerifier,
      );

      dispatch(
        updateUserData({
          phone: value,
          confirmationResult: confirmation,
        }),
      );

      onNext();
    } catch {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      }
      setDbError(phoneDict.alert);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        handleSendOtp();
      }}
    >
      <div id="recaptcha-container"></div>

      <FormBody>
        <FormHeader />

        <div className="w-full space-y-6">
          <FormLabel>{phoneDict.createAccount}</FormLabel>

          <div className="w-full flex flex-col gap-1">
            <PhoneInputForm
              label={phoneDict.title}
              value={value}
              onChange={(val) => {
                setValue(val);
                if (dbError) setDbError(null);
              }}
              required
              errorText={dbError || phoneDict.invalidPhone}
            />
            {dbError && (
              <p
                className="text-red-500 text-xs mt-1 text-right w-full"
                dir="rtl"
              >
                {dbError}
              </p>
            )}
          </div>

          <div
            className="w-full flex flex-row-reverse items-start sm:items-center justify-end gap-3 px-1"
            dir="rtl"
          >
            <Label
              htmlFor="terms"
              className="text-sm flex flex-col sm:flex-row items-start text-[#37383B]/70 cursor-pointer text-right"
            >
              {phoneDict.agreeTerms}{' '}
              <span className="text-[#26aba4] underline font-bold">
                {phoneDict.termsLink}
              </span>
            </Label>
            <Checkbox
              id="terms"
              checked={acceptedTerms}
              onCheckedChange={(checked) => setAcceptedTerms(!!checked)}
              className="border-[#D1DBE1] data-[state=checked]:bg-[#26aba4] data-[state=checked]:border-[#26aba4]"
            />
          </div>
        </div>
      </FormBody>

      <FormFooter>
        <FormBTN
          onClick={(e) => {
            if (e) e.preventDefault();
            handleSendOtp();
          }}
          disabled={
            !value || !isValidPhoneNumber(value) || !acceptedTerms || loading
          }
          isLoading={loading}
          text={phoneDict.send}
          variant="primary"
          type="submit"
        />
      </FormFooter>
    </Form>
  );
}
