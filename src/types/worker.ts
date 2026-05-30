export type WorkerProfileDetailSkill = {
  id: number;
  name: string;
};

export type WorkerProfileDetailLanguage = {
  id: number;
  name: string;
};

export type WorkerProfileDetailVerification = {
  type?: string | null; // ✅ أضف السطر ده
  documentNumber?: string | null;
  email?: string | null;
};

export type WorkerProfileDetailTag = {
  id: number;
  name: string;
};

import type { ReactNode } from 'react';

export type WorkerProfileDetailPortfolio = {
  id: number;
  url: string;
  title?: string | null;
};

export type WorkerExternalProfile = {
  id?: number;
  platform?: string;
  profileUrl?: string;
  logoUrl?: string | null;
};

export type WorkerProfileDetail = {
  id: number;
  skillId?: number | null;
  subSkillId?: number | null;
  skillProficiency?: number | null;
  specializationId?: number | null;
  languageId?: number | null;
  languageProficiency?: number | null;
  tagId?: number | null;
  portfolioId?: number | null;
  verificationId?: number | null;
  workerExternalProfileId?: number | null;
  skill?: WorkerProfileDetailSkill | null;
  subSkill?: { id: number; name: string } | null;
  language?: WorkerProfileDetailLanguage | null;
  tag?: WorkerProfileDetailTag | null;
  verification?: WorkerProfileDetailVerification | null;
  portfolio?: WorkerProfileDetailPortfolio | null;
  workerExternalProfiles?: WorkerExternalProfile | null;
};

export type WorkerSummarySkill = {
  id: number;
  name: string;
};

export type WorkerProfileUser = {
  id?: number;
  email?: string | null;
  phone?: string | null;
  image?: string | null;
  isOnline?: boolean;
  fullName?: string | null;
  completionRate?: number | null;
  createdAt?: string | Date | null;
};

export type WorkerDetail = {
  userId: number;
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  nationality: string;
  country: string;
  city: string;
  jobTitle: string;
  bio: string;
  completedJobs: number;
  totalClients: number;
  ratingQuality: number;
  district?: string | null;
  nationalId?: string | null;
  skills?: WorkerSummarySkill[];
  workerProfileDetails?: WorkerProfileDetail[];
  user?: WorkerProfileUser | null;
  reviewsList?: Array<{ rating: number }>;
};

export type WorkerListUser = {
  id: number;
  email: string;
  phone: string;
  image?: string | null;
  isOnline: boolean;
  fullName?: string | null;
  completionRate: number;
  createdAt?: string | Date | null;
};

export type WorkerListItem = {
  userId: number;
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  nationality: string;
  country: string;
  city: string;
  jobTitle: string;
  bio: string;
  completedJobs: number;
  totalClients: number;
  ratingQuality: number;
  district?: string | null;
  skills?: { id: number; name: string }[];
  workerProfileDetails?: WorkerProfileDetail[];
  user?: WorkerListUser | null;
};

export interface ProgressBarProps {
  value: number;
}

export interface StarsProps {
  rating: number;
}

export interface WorkerCardProps {
  worker: WorkerListItem;
}

export type WorkerDetailItem = {
  id: number;
  skillId: number | null;
  subSkillId: number | null;
  skill?: { id: number; name: string } | null;
  language?: { id: number; name: string } | null;
  tag?: { id: number; name: string } | null;
  verification?: {
    type: string;
    documentNumber?: string | null;
    email?: string | null;
  } | null;
  portfolio?: { url: string; title?: string | null } | null;
  workerExternalProfiles?: {
    platform: string;
    profileUrl: string;
    logoUrl?: string | null;
  } | null;
};

export interface LookupSkillItem {
  id: number;
  name: string;
}

export interface FilterSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export interface WorkerGridBlocksProps {
  level: number;
}

export interface StarRowProps {
  value: number;
  max?: number;
}

export interface VerifyItemProps {
  text: string;
  verified: boolean;
}

export interface WorkerProfileSectionCardProps {
  title: string;
  children?: ReactNode;
  emptyMessage?: string;
  isEmpty?: boolean;
}
