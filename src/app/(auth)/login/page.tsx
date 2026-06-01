'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import Form from '../register/_components/form';
import FormHeader from '../register/_components/form/form-header';
import FormBody from '../register/_components/form/form-body';
import FormLabel from '../register/_components/form/form-label';
import FormFooter from '../register/_components/form/form-footer';
import FormBTN from '../register/_components/form/form-btn';
import FormInput from '../register/_components/form/form-input';

import { loginUserAction } from '@/lib/actions/login';
import Link from '@/components/link';
import { Routs } from '@/constants/enums';

import { auth } from '@/dictionaries/ar.json';
import { logger } from '@/lib/logger';
const t = auth.login;

export default function Login() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof formData, string>>
  >({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Partial<Record<keyof typeof formData, string>> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = t.fields.email.errorRequired;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t.fields.email.errorInvalid;
    }

    if (formData.password.length < 1) {
      newErrors.password = t.fields.password.errorRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e?: React.BaseSyntheticEvent) => {
    if (e) e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await loginUserAction({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (result.success) {
        router.refresh();
        router.push('/');
      } else {
        setErrors({ email: result.message });
      }
    } catch (err) {
      logger.error('Login Error:', err);
      setErrors({ email: t.serverError });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-[480px] h-full bg-background mx-auto p-4 rounded-[5px] animate-in fade-in duration-700 shadow-sm">
      <Form onSubmit={handleSubmit}>
        <FormHeader />

        <FormBody>
          <FormLabel subtitle={t.subtitle}>{t.title}</FormLabel>

          <FormInput
            dir="ltr"
            label={t.fields.email.label}
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t.fields.email.placeholder}
            required
            error={errors.email}
            value={formData.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const val = e.target.value.replace(/\s/g, '');
              setFormData({ ...formData, email: val });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
          />

          <FormInput
            label={t.fields.password.label}
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder={t.fields.password.placeholder}
            required
            error={errors.password}
            value={formData.password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setFormData({ ...formData, password: e.target.value });
              if (errors.password)
                setErrors({ ...errors, password: undefined });
            }}
          />

          <div className="w-full flex justify-start px-1">
            <button
              type="button"
              className="text-xs text-[#26aba4] font-bold hover:underline"
              onClick={() => router.push('/forgot-password')}
            >
              {t.forgotPassword}
            </button>
          </div>
        </FormBody>

        <FormFooter>
          <FormBTN
            text={t.submit}
            onClick={handleSubmit}
            variant="primary"
            type="submit"
            isLoading={loading}
            disabled={loading}
            className="w-full"
          />
        </FormFooter>

        <div className="text-center mt-4 text-sm text-slate-500">
          {t.noAccount}{' '}
          <Link href={Routs.REGISTER} className="text-[#26aba4] font-bold">
            {t.createNewAccount}
          </Link>
        </div>
      </Form>
    </section>
  );
}
