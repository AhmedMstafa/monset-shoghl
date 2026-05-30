'use client';

import type { StepNavProps } from '@/types/register';
import { useState } from 'react';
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

const { customerDetails: dict, errors: dictError } = dictData.auth.register;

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
      newErrors.firstName = dictError.firstName;
    if (formData.lastName.trim().length < 2)
      newErrors.lastName = dictError.lastName;

    if (!formData.email.trim() || !emailPattern.test(formData.email)) {
      newErrors.email = dictError.email;
    }

    if (formData.password.length < 8) newErrors.password = dictError.password;
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = dictError.mismatch;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.BaseSyntheticEvent) => {
    if (e) e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const check = await checkEmailAvailability(formData.email);

      if (check.exists) {
        setErrors((prev) => ({
          ...prev,
          email: check.message || dictError.emailExists,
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
        <FormLabel subtitle={dict.workerDescription}>
          {dict.workerTitle}
        </FormLabel>

        <FormInput
          label={dict.firstName}
          placeholder={dict.placeholders.firstName}
          required
          min={2}
          error={errors.firstName}
          value={formData.firstName}
          onChange={(e) => {
            setFormData({ ...formData, firstName: e.target.value });
            if (errors.firstName)
              setErrors({ ...errors, firstName: undefined });
          }}
        />

        <FormInput
          label={dict.lastName}
          placeholder={dict.placeholders.lastName}
          required
          min={2}
          error={errors.lastName}
          value={formData.lastName}
          onChange={(e) => {
            setFormData({ ...formData, lastName: e.target.value });
            if (errors.lastName) setErrors({ ...errors, lastName: undefined });
          }}
        />

        <FormInput
          dir="ltr"
          label={dict.email}
          type="email"
          autoComplete="email"
          placeholder={dict.placeholders.email}
          required
          error={errors.email}
          value={formData.email}
          onChange={(e) => {
            const val = e.target.value.replace(/\s/g, '');
            setFormData({ ...formData, email: val });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
        />

        <FormInput
          label={dict.password}
          type="password"
          autoComplete="new-password"
          placeholder={dict.placeholders.password}
          required
          min={8}
          error={errors.password}
          value={formData.password}
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
        />

        <FormInput
          label={dict.confirmPassword}
          type="password"
          autoComplete="new-password"
          placeholder=""
          required
          min={8}
          error={errors.confirmPassword}
          value={formData.confirmPassword}
          onChange={(e) => {
            setFormData({ ...formData, confirmPassword: e.target.value });
            if (errors.confirmPassword)
              setErrors({ ...errors, confirmPassword: undefined });
          }}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={dict.back}
          onClick={onPrev}
          variant="ghost"
          type="button"
        />
        <FormBTN
          text={dict.next}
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
