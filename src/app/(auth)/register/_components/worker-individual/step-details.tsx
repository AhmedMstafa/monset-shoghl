'use client';

import type { StepNavProps } from '@/types/register';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateUserData,
  updateWorkerProfile,
} from '@/redux/features/auth-registration-slice';
import { RootState } from '@/redux/store';
import { checkEmailAvailability } from '@/lib/actions/register';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormInput from '../form/form-input';
import FormLabel from '../form/form-label';

import dictData from '@/dictionaries/ar.json';
import { logger } from '@/lib/logger';

const { customerDetails: t, errors: te, common } = dictData.auth.register;

export default function WorkerBasicDetails({ onNext, onPrev }: StepNavProps) {
  const dispatch = useDispatch();
  const savedData = useSelector((state: RootState) => state.authRegistration);

  const [formData, setFormData] = useState({
    firstName: savedData.workerProfile?.firstName || '',
    lastName: savedData.workerProfile?.lastName || '',
    email: savedData.email || '',
    password: savedData.password || '',
    confirmPassword: savedData.password || '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof formData, string>>
  >({});

  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof typeof formData, string>> = {};
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (formData.firstName.trim().length < 2)
      newErrors.firstName = te.firstName;
    if (formData.lastName.trim().length < 2) newErrors.lastName = te.lastName;

    if (!formData.email.trim() || !emailPattern.test(formData.email)) {
      newErrors.email = te.email;
    }

    if (formData.password.length < 8) newErrors.password = te.password;
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = te.mismatch;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.BaseSyntheticEvent) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const check = await checkEmailAvailability(formData.email);

      if (check.exists) {
        setErrors((prev) => ({
          ...prev,
          email: check.message || te.emailExists,
        }));
        setLoading(false);
        return;
      }

      if (check.error) {
        alert(check.error);
        setLoading(false);
        return;
      }

      dispatch(
        updateUserData({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      );
      dispatch(
        updateWorkerProfile({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
        }),
      );
      onNext();
    } catch (err) {
      logger.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form>
      <FormHeader />

      <FormBody>
        <FormLabel subtitle={t.workerDescription}>{t.workerTitle}</FormLabel>

        <FormInput
          label={t.firstName}
          placeholder={t.placeholders.firstName}
          error={errors.firstName}
          value={formData.firstName}
          required
          min={2}
          onChange={(e) => {
            setFormData({ ...formData, firstName: e.target.value });
            if (errors.firstName)
              setErrors({ ...errors, firstName: undefined });
          }}
        />

        <FormInput
          label={t.lastName}
          placeholder={t.placeholders.lastName}
          error={errors.lastName}
          value={formData.lastName}
          required
          min={2}
          onChange={(e) => {
            setFormData({ ...formData, lastName: e.target.value });
            if (errors.lastName) setErrors({ ...errors, lastName: undefined });
          }}
        />

        <FormInput
          label={t.email}
          dir="ltr"
          type="email"
          autoComplete="email"
          placeholder={t.placeholders.email}
          error={errors.email}
          value={formData.email}
          required
          onChange={(e) => {
            const val = e.target.value.replace(/\s/g, '');
            setFormData({ ...formData, email: val });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
        />

        <FormInput
          label={t.password}
          type="password"
          autoComplete="new-password"
          placeholder={t.placeholders.password}
          error={errors.password}
          value={formData.password}
          required
          min={8}
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
        />

        <FormInput
          label={t.confirmPassword}
          type="password"
          autoComplete="new-password"
          placeholder=""
          error={errors.confirmPassword}
          value={formData.confirmPassword}
          required
          min={8}
          onChange={(e) => {
            setFormData({ ...formData, confirmPassword: e.target.value });
            if (errors.confirmPassword)
              setErrors({ ...errors, confirmPassword: undefined });
          }}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={common.back}
          onClick={onPrev}
          variant="ghost"
          type="button"
        />
        <FormBTN
          text={common.next}
          onClick={handleSubmit}
          variant="primary"
          type="button"
          isLoading={loading}
          disabled={loading}
        />
      </FormFooter>
    </Form>
  );
}
