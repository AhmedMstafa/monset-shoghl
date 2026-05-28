import type {
  ButtonHTMLAttributes,
  ComponentPropsWithRef,
  ReactElement,
  ReactNode,
} from 'react';
import type { ConfirmationResult } from 'firebase/auth';
import type { LucideIcon } from 'lucide-react';

export interface StepNavProps {
  onNext: () => void;
  onPrev: () => void;
}

export interface StepBackProps {
  onPrev: () => void;
}

export interface StepSkipProps extends StepNavProps {
  onSkip: () => void;
}

export type StepPersonalInfoProps = StepNavProps;
export type StepCompanyInfoProps = StepSkipProps;
export type StepOtpProps = StepNavProps & {
  phoneNumber: string;
  confirmationResult: ConfirmationResult | null;
  onResend?: () => Promise<void>;
};
export type StepAccountTypeProps = StepNavProps;
export type StepEntityTypeProps = StepNavProps;
export type WorkerIndividualDetailsProps = StepNavProps;
export type WorkerCompanyDetailsProps = StepNavProps;
export type StepBioProps = StepNavProps;
export type StepCompanyBioProps = StepNavProps;
export type CustomerDetailsProps = StepNavProps;
export type StepRendererProps = {
  currentStep: string;
  goToStep: (step: string) => void;
};

export interface ChildWithResendProps {
  onResend?: () => Promise<void>;
}

export interface PhoneWrapperProps {
  children: ReactElement<ChildWithResendProps>;
}

export interface SelectionOption<T> {
  id: T;
  label: string;
  icon: string;
}

export interface SelectionGroupProps<T> {
  title: string;
  description: string;
  value: T | null;
  onChange: (val: T) => void;
  options: SelectionOption<T>[];
}

export interface PhoneInputFormProps {
  label: string;
  value?: string;
  onChange?: (value?: string) => void;
  errorText?: string;
  required?: boolean;
}

export interface OTPFormInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  isError?: boolean;
  disabled?: boolean;
  maxLength?: number;
}

export interface LocationFieldsProps {
  countryCode: string;
  cityName: string;
  district: string;
  area?: string;
  nationalityCode?: string;
  showNationality?: boolean;
  showArea?: boolean;
  showDistrict?: boolean;
  onCountryChange: (code: string, name: string) => void;
  onCityChange: (name: string) => void;
  onDistrictChange: (value: string) => void;
  onAreaChange?: (value: string) => void;
  onNationalityChange?: (code: string) => void;
  errors?: Record<string, string> | null;
}

export interface GenderSelectorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

export interface CustomLabelProps {
  children: ReactNode;
  subtitle?: string;
  className?: string;
  required?: boolean;
}

export interface FormInputProps extends ComponentPropsWithRef<'input'> {
  label: string;
  error?: string;
  required?: boolean;
  multiline?: boolean;
  icon?: LucideIcon;
  rows?: number;
}

export interface FormBTNProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  text: string;
  isLoading?: boolean;
}

export interface FileUploadGroupProps {
  label: string;
  onUrlsChange: (urls: string[]) => void;
}

export interface AvatarUploadProps {
  initialImage?: string;
  onImageChange: (url: string) => void;
}

export interface CustomerLocationProps {
  onNext: () => void;
  onPrev: () => void;
}

export interface StepPhoneProps {
  onNext: () => void;
}

export type StepSkillsProps = StepNavProps;

export interface RegisterFormProps {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
}
