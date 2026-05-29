'use client';

import { useMemo, useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Country } from 'country-state-city';
import countriesIcons from 'i18n-iso-countries';
import arabicLocale from 'i18n-iso-countries/langs/ar.json';

import {
  updateLocation,
  updateCustomerProfile,
  resetRegistration,
} from '@/redux/features/auth-registration-slice';
import { registerUserAction } from '@/lib/actions/register';
import { MasterRegistrationInput } from '@/lib/validations/auth';
import dictData from '@/dictionaries/ar.json';
import { toast } from 'sonner';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormLabel from '../form/form-label';
import LocationFields from '../form/location-input';
import router from 'next/router';
countriesIcons.registerLocale(arabicLocale);
const ALL_COUNTRIES_STATIC = Country.getAllCountries();

import type { CustomerLocationProps } from '@/types/register';
import { logger } from '@/lib/logger';

export default function CustomerLocation({ onPrev }: CustomerLocationProps) {
  const dispatch = useDispatch();
  const [isPending, startTransition] = useTransition();

  const t = dictData.auth.register.customerLocation;

  const registrationData = useSelector(
    (state: RootState) => state.authRegistration,
  );

  const { location, customerProfile } = registrationData;
  const countryName = location?.country || '';
  const nationalityName = customerProfile?.nationality || '';

  const internalCountryCode = useMemo(() => {
    if (!countryName) return '';
    return (
      ALL_COUNTRIES_STATIC.find(
        (c) =>
          countriesIcons.getName(c.isoCode, 'ar') === countryName ||
          c.name === countryName,
      )?.isoCode || ''
    );
  }, [countryName]);

  const internalNationalityCode = useMemo(() => {
    if (!nationalityName) return '';
    return (
      ALL_COUNTRIES_STATIC.find(
        (c) => countriesIcons.getName(c.isoCode, 'ar') === nationalityName,
      )?.isoCode || ''
    );
  }, [nationalityName]);

  const handleRegister = () => {
    if (!isFormValid || isPending) return;

    const safeDistrict = location?.district || undefined;

    const finalPayload: MasterRegistrationInput = {
      phone: registrationData.phone || '',
      email: registrationData.email || '',
      password: registrationData.password || '',
      accountType: 'CUSTOMER',
      entityType: 'INDIVIDUAL',
      image: registrationData.image || '',
      location: {
        country: location?.country || '',
        city: location?.city || '',
        district: safeDistrict,
      },
      customerProfile: {
        firstName: customerProfile?.firstName || '',
        lastName: customerProfile?.lastName || '',
        gender: customerProfile?.gender || 'MALE',
        nationality: nationalityName,
        country: location?.country || '',
        city: location?.city || '',
        district: safeDistrict,
        nationalId: undefined,
      },
      workerProfile: undefined,
      companyDetails: undefined,
      skills: [],
      subSkills: [],
      portfolioImages: [],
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
        }
      } catch (error) {
        toast.error('unexpected error, please try again later');
        logger.error(error);
      }
    });
  };

  const isFormValid = !!(
    location?.country &&
    location?.city &&
    nationalityName
  );

  return (
    <Form>
      <FormHeader />
      <FormBody>
        <div className="w-full max-w-[520px] mx-auto">
          <FormLabel subtitle={t.description}>{t.title}</FormLabel>

          <LocationFields
            countryCode={internalCountryCode}
            cityName={location?.city || ''}
            district=""
            showDistrict={false}
            showNationality={true}
            nationalityCode={internalNationalityCode}
            onCountryChange={(_, name) => {
              dispatch(
                updateLocation({ country: name, city: '', district: '' }),
              );
            }}
            onCityChange={(name) => {
              dispatch(
                updateLocation({ ...location, city: name, district: '' }),
              );
            }}
            onNationalityChange={(code) => {
              const name = countriesIcons.getName(code, 'ar') || '';
              dispatch(updateCustomerProfile({ nationality: name }));
            }}
            onDistrictChange={() => {}}
          />
        </div>
      </FormBody>

      <FormFooter>
        <FormBTN
          text={t.back}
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
