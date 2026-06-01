'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import dict from '@/dictionaries/ar.json';

import type { StepRendererProps } from '@/types/register';
import StepPhone from './common/step-phone';
import StepOtp from './common/step-otp';
import StepAccountType from './common/account-type';
import StepEntityType from './common/entity';
import StepSkills from './common/step-skills';

import StepIndividualDetails from './worker-individual/step-details';
import StepBio from './worker-individual/step-bio';
import StepPersonalInfo from './worker-individual/step-personal-info';
import WorkerLocation from './worker-individual/step-location';

import StepCompanyDetails from './worker-company/step-details';
import StepCompanyBio from './worker-company/step-bio';
import StepCompanyInfo from './worker-company/step-company-info';
import CompanyLocation from './worker-company/step-location';

import CustomerDetails from './customer/step-details';
import CustomerLocation from './customer/step-location';

import { RegistrationStep, AccountType, EntityType } from '@/constants/enums';
import PhoneWrapper from '@/app/(auth)/register/_components/common/phone-wrapper';
import { logger } from '@/lib/logger';

export const StepRenderer = ({ currentStep, goToStep }: StepRendererProps) => {
  const { common } = dict.auth.register;

  const { accountType, entityType, phone, confirmationResult } = useSelector(
    (state: RootState) => state.authRegistration,
  );

  const getSkillsPrevStep = () => {
    return entityType === EntityType.COMPANY
      ? RegistrationStep.COMPANY_INFO
      : RegistrationStep.PERSONAL_INFO;
  };

  switch (currentStep) {
    case RegistrationStep.PHONE:
      return (
        <PhoneWrapper>
          <StepPhone onNext={() => goToStep(RegistrationStep.OTP)} />
        </PhoneWrapper>
      );

    case RegistrationStep.OTP:
      return (
        <PhoneWrapper>
          <StepOtp
            phoneNumber={phone!}
            confirmationResult={confirmationResult!}
            onNext={() => goToStep(RegistrationStep.ACCOUNT_TYPE)}
            onPrev={() => goToStep(RegistrationStep.PHONE)}
          />
        </PhoneWrapper>
      );

    case RegistrationStep.ACCOUNT_TYPE:
      return (
        <StepAccountType
          onNext={() => {
            if (accountType === AccountType.CUSTOMER) {
              goToStep(RegistrationStep.DETAILS);
            } else {
              goToStep(RegistrationStep.IDENTITY);
            }
          }}
          onPrev={() => goToStep(RegistrationStep.OTP)}
        />
      );

    case RegistrationStep.IDENTITY:
      return (
        <StepEntityType
          onNext={() => {
            if (entityType === EntityType.COMPANY) {
              goToStep(RegistrationStep.COMPANY_DETAILS);
            } else {
              goToStep(RegistrationStep.WORKER_DETAILS);
            }
          }}
          onPrev={() => goToStep(RegistrationStep.ACCOUNT_TYPE)}
        />
      );

    case RegistrationStep.WORKER_DETAILS:
      return (
        <StepIndividualDetails
          onNext={() => goToStep(RegistrationStep.WORKER_BIO)}
          onPrev={() => goToStep(RegistrationStep.IDENTITY)}
        />
      );

    case RegistrationStep.WORKER_BIO:
      return (
        <StepBio
          onNext={() => goToStep(RegistrationStep.PERSONAL_INFO)}
          onPrev={() => goToStep(RegistrationStep.WORKER_DETAILS)}
        />
      );

    case RegistrationStep.PERSONAL_INFO:
      return (
        <StepPersonalInfo
          onNext={() => goToStep(RegistrationStep.SKILLS)}
          onPrev={() => goToStep(RegistrationStep.WORKER_BIO)}
        />
      );

    case RegistrationStep.COMPANY_DETAILS:
      return (
        <StepCompanyDetails
          onNext={() => goToStep(RegistrationStep.COMPANY_BIO)}
          onPrev={() => goToStep(RegistrationStep.IDENTITY)}
        />
      );

    case RegistrationStep.COMPANY_BIO:
      return (
        <StepCompanyBio
          onNext={() => goToStep(RegistrationStep.COMPANY_INFO)}
          onPrev={() => goToStep(RegistrationStep.COMPANY_DETAILS)}
        />
      );

    case RegistrationStep.COMPANY_INFO:
      return (
        <StepCompanyInfo
          onNext={() => goToStep(RegistrationStep.SKILLS)}
          onPrev={() => goToStep(RegistrationStep.COMPANY_BIO)}
          onSkip={() => goToStep(RegistrationStep.SKILLS)}
        />
      );

    case RegistrationStep.SKILLS:
      return (
        <StepSkills
          onNext={() => goToStep(RegistrationStep.LOCATION)}
          onPrev={() => goToStep(getSkillsPrevStep())}
        />
      );

    case RegistrationStep.DETAILS:
      return (
        <CustomerDetails
          onNext={() => goToStep(RegistrationStep.LOCATION)}
          onPrev={() => goToStep(RegistrationStep.ACCOUNT_TYPE)}
        />
      );

    case RegistrationStep.LOCATION:
      if (accountType === AccountType.WORKER) {
        return entityType === EntityType.COMPANY ? (
          <CompanyLocation onPrev={() => goToStep(RegistrationStep.SKILLS)} />
        ) : (
          <WorkerLocation onPrev={() => goToStep(RegistrationStep.SKILLS)} />
        );
      }
      return (
        <CustomerLocation
          onPrev={() => goToStep(RegistrationStep.DETAILS)}
          onNext={() => logger.log('Final Step Customer')}
        />
      );

    default:
      return <div>{common.unknownStep}</div>;
  }
};
