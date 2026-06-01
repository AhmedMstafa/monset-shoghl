'use client';

import React, { useMemo, useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Country } from 'country-state-city';
import countriesIcons from 'i18n-iso-countries';
import arabicLocale from 'i18n-iso-countries/langs/ar.json';

import { registerUserAction } from '@/lib/actions/register';
import { MasterRegistrationInput } from '@/lib/validations/auth';
import {
  resetRegistration,
  updateLocation,
} from '@/redux/features/auth-registration-slice';
import { toast } from 'sonner';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormLabel from '../form/form-label';
import LocationFields from '../form/location-input';
import dictData from '@/dictionaries/ar.json';
import router from 'next/router';
import type { StepBackProps } from '@/types/register';
import { logger } from '@/lib/logger';

countriesIcons.registerLocale(arabicLocale);

export default function WorkerLocation({ onPrev }: StepBackProps) {
  const dispatch = useDispatch();
  const [isPending, startTransition] = useTransition();
  const ALL_COUNTRIES_STATIC = Country.getAllCountries();
  const t = dictData.auth.register.sharedLocation;

  const registrationData = useSelector(
    (state: RootState) => state.authRegistration,
  );
  const savedLocation = registrationData.location;

  const internalCountryCode = useMemo(() => {
    const countryName = savedLocation?.country;
    if (!countryName) return '';
    return (
      ALL_COUNTRIES_STATIC.find(
        (c) =>
          countriesIcons.getName(c.isoCode, 'ar') === countryName ||
          c.name === countryName,
      )?.isoCode || ''
    );
  }, [savedLocation?.country, ALL_COUNTRIES_STATIC]);

  const isFormValid = !!(
    savedLocation?.country &&
    savedLocation?.city &&
    savedLocation?.district
  );

  const handleRegister = () => {
    if (!isFormValid || isPending) return;

    const finalPayload: MasterRegistrationInput = {
      phone: registrationData.phone || '',
      email: registrationData.email || '',
      password: registrationData.password || '',
      accountType: 'WORKER',
      entityType: 'INDIVIDUAL',
      image: registrationData.image || '',
      location: {
        country: savedLocation?.country || '',
        city: savedLocation?.city || '',
        district: savedLocation?.district || '',
      },
      workerProfile: {
        firstName: registrationData.workerProfile?.firstName || '',
        lastName: registrationData.workerProfile?.lastName || '',
        gender: registrationData.workerProfile?.gender || 'MALE',
        bio: registrationData.workerProfile?.bio || '',
        jobTitle: registrationData.workerProfile?.jobTitle || '',
        nationality: registrationData.workerProfile?.nationality || '',
        nationalId: registrationData.workerProfile?.nationalId || '',
      },
      skills: registrationData.skills || [],
      subSkills: registrationData.subSkills || [],

      portfolioImages: registrationData.portfolioImages || [],
      companyDetails: undefined,
      customerProfile: undefined,
    };

    startTransition(async () => {
      try {
        const result = await registerUserAction(finalPayload);

        if (result.success) {
          toast.success(result.message);
          window.location.assign('/');

          dispatch(resetRegistration());
        } else {
          toast.error(result.message);
          if (result.errors) {
            logger.error('Validation Errors:');
          }
        }
      } catch (error) {
        toast.error('unexpected error, please try again later');
        logger.error(error);
      }
    });
  };

  return (
    <Form>
      <FormHeader />
      <FormBody>
        <div className="w-full max-w-[520px] mx-auto">
          <FormLabel subtitle={t.description}>{t.title}</FormLabel>

          <LocationFields
            countryCode={internalCountryCode}
            cityName={savedLocation?.city || ''}
            district={savedLocation?.district || ''}
            showDistrict={true}
            showNationality={false}
            onCountryChange={(_, name) => {
              dispatch(
                updateLocation({ country: name, city: '', district: '' }),
              );
            }}
            onCityChange={(name) => {
              dispatch(
                updateLocation({ ...savedLocation, city: name, district: '' }),
              );
            }}
            onDistrictChange={(val) => {
              dispatch(updateLocation({ ...savedLocation, district: val }));
            }}
          />
        </div>
      </FormBody>

      <FormFooter>
        <FormBTN
          text={t.prev}
          type="button"
          onClick={onPrev}
          variant="ghost"
          disabled={isPending}
        />
        <FormBTN
          text={isPending ? t.loading : t.submit}
          onClick={handleRegister}
          disabled={!isFormValid || isPending}
          variant="primary"
          type="button"
        />
      </FormFooter>
    </Form>
  );
}
