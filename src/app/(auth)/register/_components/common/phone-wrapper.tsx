'use client';

import type { PhoneWrapperProps } from '@/types/register';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { auth } from '@/lib/firebase';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { updateUserData } from '@/redux/features/auth-registration-slice';
import { logger } from '@/lib/logger';

export default function PhoneWrapper({ children }: PhoneWrapperProps) {
  const dispatch = useDispatch();
  const { phone } = useSelector((state: RootState) => state.authRegistration);

  const handleResendOtp = async (): Promise<void> => {
    if (!phone) return;

    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          'recaptcha-container',
          { size: 'invisible' },
        );
      }

      const confirmation: ConfirmationResult = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier,
      );

      dispatch(
        updateUserData({
          confirmationResult: confirmation,
        }),
      );
    } catch (error) {
      logger.error('Resend Error:', error);
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = undefined;
      }
      throw error;
    }
  };

  return (
    <div className="relative w-full">
      <div id="recaptcha-container" className="hidden"></div>

      {React.cloneElement(React.Children.only(children), {
        onResend: handleResendOtp,
      })}
    </div>
  );
}
