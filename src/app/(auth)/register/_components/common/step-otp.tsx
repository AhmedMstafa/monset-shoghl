'use client';

import { useState, useEffect, useCallback } from 'react';
import { ConfirmationResult } from 'firebase/auth';
import dict from '@/dictionaries/ar.json';

import Form from '../form';
import FormBody from '../form/form-body';
import FormHeader from '../form/form-header';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import OTPFormInput from '../form/otp-form-input';
import { Routs } from '@/constants/enums';
import Link from '@/components/link';

const otpDict = dict.auth.register.otp;

interface StepOtpProps {
  onNext: () => void;
  onPrev: () => void;
  phoneNumber: string;
  confirmationResult: ConfirmationResult | null;
  onResend?: () => Promise<void>;
}

export default function StepOtp({
  onNext,
  phoneNumber,
  confirmationResult,
  onResend,
}: StepOtpProps) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = useCallback(
    async (code: string) => {
      if (code.length !== 6 || !confirmationResult) return;

      setLoading(true);
      setIsError(false);

      try {
        await confirmationResult.confirm(code);
        onNext();
      } catch {
        setIsError(true);
        setOtp('');
      } finally {
        setLoading(false);
      }
    },
    [confirmationResult, onNext],
  );

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (isError) setIsError(false);
    if (value.length === 6) {
      handleVerify(value);
    }
  };

  const handleResendClick = async () => {
    if (!onResend || loading) return;

    setOtp('');
    setIsError(false);
    setLoading(true);

    setTimer(60);

    try {
      await onResend();
    } catch {
      setTimer(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form>
      <FormBody>
        <FormHeader />

        <div className="w-full flex flex-col items-center space-y-8">
          <h2 className="text-xl font-bold text-[#37383B]">{otpDict.title}</h2>

          <OTPFormInput
            value={otp}
            onChange={handleOtpChange}
            isError={isError}
            disabled={loading}
            maxLength={6}
          />

          <div className="text-sm text-center">
            <p className="text-[#64748b] mb-2">
              {otpDict.resendHint}{' '}
              <span dir="ltr" className="font-bold text-[#26aba4]">
                {phoneNumber}
              </span>
            </p>
            <span className="text-[#37383B]/60">{otpDict.didNotReceive}</span>
            {timer > 0 ? (
              <span className="text-[#26aba4] font-medium">
                ({timer}) {otpDict.seconds}
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResendClick}
                disabled={loading}
                className="text-[#26aba4] font-bold underline decoration-dotted underline-offset-4 disabled:opacity-50 cursor-pointer"
              >
                {otpDict.resend}
              </button>
            )}
          </div>
        </div>
      </FormBody>

      <FormFooter>
        <FormBTN
          onClick={() => handleVerify(otp)}
          disabled={otp.length !== 6 || loading}
          isLoading={loading}
          text={otpDict.next}
          variant="primary"
        />
      </FormFooter>
      <div className="w-full pt-4 border-t border-[#D1DBE1] mt-6 text-center">
        <p className="text-sm text-[#37383B]">
          {otpDict.alreadyHaveAccount}{' '}
          <Link href={Routs.LOGIN} className="text-[#26aba4] font-bold">
            {otpDict.login}
          </Link>
        </p>
      </div>
      <div id="recaptcha-container" className="hidden"></div>
    </Form>
  );
}
