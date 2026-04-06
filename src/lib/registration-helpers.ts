import { RegistrationStep } from '@/constants/enums';

export const getRegistrationPercentage = (step: string | null): number => {
  const stepsMap: Record<string, number> = {
    [RegistrationStep.PHONE]: 10,
    [RegistrationStep.OTP]: 20,
    [RegistrationStep.ACCOUNT_TYPE]: 30,
    [RegistrationStep.IDENTITY]: 40,

    [RegistrationStep.WORKER_DETAILS]: 50,
    [RegistrationStep.WORKER_BIO]: 60,
    [RegistrationStep.PERSONAL_INFO]: 75,

    [RegistrationStep.COMPANY_DETAILS]: 50,
    [RegistrationStep.COMPANY_BIO]: 60,
    [RegistrationStep.COMPANY_INFO]: 75,

    [RegistrationStep.SKILLS]: 90,

    [RegistrationStep.DETAILS]: 70,

    [RegistrationStep.LOCATION]: 100,
  };

  return step ? stepsMap[step] || 10 : 10;
};
