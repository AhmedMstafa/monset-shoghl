export type Gender = 'MALE' | 'FEMALE';

export type LookupItem = {
  id: number;
  name: string;
};

export type SubSkill = {
  id?: number;
  skillId?: number;
  subSkillId?: number;
  name: string;
  level: number;
};

export type Certification = {
  id?: number;
  name: string;
  level: number;
};

export type LanguageItem = {
  id?: number;
  languageId?: number;
  name: string;
  level: number;
};

export type Badge = {
  id?: number;
  tagId?: number;
  name: string;
};

export type ExternalProfileItem = {
  id?: number;
  detailId?: number;
  platform: string;
  profileUrl: string;
};

export type SkillItem = {
  id: number;
  name: string;
  subSkills: SubSkill[];
};

export type Lookups = {
  categories?: LookupItem[];
  skills?: SkillItem[];
  languages?: LookupItem[];
  specializations?: LookupItem[];
  tags?: LookupItem[];
  workerExternalProfiles?: ExternalProfileItem[];
};

export type SocialLinks = {
  khamsat?: string;
  mostaql?: string;
  bahr?: string;
  pinterest?: string;
  fiverr?: string;
  upwork?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  other?: string;
};

export type BaseProfile = {
  firstName: string;
  lastName: string;
  gender: Gender;
  nationality: string;
  country: string;
  city: string;
  district?: string | null;
  nationalId?: string | null;
  socialLinks?: SocialLinks | null;
  email?: string;
  phone?: string;
};

export type CustomerProfile = BaseProfile & {
  role: 'customer';
};

export type WorkerProfile = BaseProfile & {
  role: 'worker';
  fullName?: string;
  categoryId?: number;
  jobTitle?: string;
  bio?: string;
  skills?: SubSkill[];
  certifications?: Certification[];
  languages?: LanguageItem[];
  badges?: Badge[];
  externalProfiles?: ExternalProfileItem[];
  portfolioUrls?: string[];
};

export type CustomerFormValues = {
  firstName: string;
  lastName: string;
  gender: Gender;
  nationality: string;
  country: string;
  city: string;
  district?: string;
  nationalId?: string;
};

export type WorkerFormValues = CustomerFormValues & {
  fullName: string;
  jobTitle: string;
  categoryId?: number;
  bio?: string;
  skills?: SubSkill[];
  certifications?: Certification[];
  languages?: LanguageItem[];
  badges?: Badge[];
  externalProfiles?: ExternalProfileItem[];
  portfolioUrls?: string[];
  socialLinks?: SocialLinks;
};

export type ProfileSidebarData = {
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  city?: string;
  country?: string;
  completionRate?: number;
  imageUrl?: string;
  isOnline?: boolean;
};

export interface ProfileSidebarProps {
  profile: ProfileSidebarData;
  onToggleAvailability?: () => Promise<{ success: boolean; message?: string }>;
  onSaveImage?: (
    url: string,
  ) => Promise<{ success: boolean; message?: string }>;
}

export interface SidebarProps extends ProfileSidebarProps {
  userType: 'customer' | 'worker';
}

export interface EditProfileFormProps {
  profile: CustomerProfile | WorkerProfile;
  lookups?: Lookups | null;
}

export interface AvailabilityToggleProps {
  initialStatus?: boolean;
  isAvailable?: boolean;
  onToggle?: () => void;
}

import type { ElementType, ReactNode } from 'react';
import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from 'react-hook-form';

export interface SectionCardProps {
  icon: ElementType;
  title: string;
  children: ReactNode;
}

export interface StarRatingProps {
  value: number;
  onChange: (v: number) => void;
}

export interface SkillTagProps {
  name: string;
  onRemove: () => void;
}

export interface PersonalInfoSectionProps {
  register: UseFormRegister<CustomerFormValues | WorkerFormValues>;
  control: Control<CustomerFormValues | WorkerFormValues>;
  errors: FieldErrors<CustomerFormValues | WorkerFormValues>;
  profile: CustomerProfile | WorkerProfile;
  showJobTitle?: boolean;
  showBio?: boolean;
  countryCode: string;
  setCountryCode: (code: string) => void;
  setValue: UseFormSetValue<CustomerFormValues | WorkerFormValues>;
  watch: UseFormWatch<CustomerFormValues | WorkerFormValues>;
}

export interface CustomerFormProps {
  profile: CustomerProfile;
}

export interface WorkerFormProps {
  profile: WorkerProfile;
  lookups?: Lookups | null;
}
