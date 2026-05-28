import type { LucideIcon } from 'lucide-react';
import type { AdSummary, SimilarAd } from '@/types/ad';

export interface TopActionNavbarProps {
  backLink?: string;
  shareLink?: string;
  settingsLink?: string;
}

export interface ServiceCardProps {
  ad: AdSummary;
}

export interface HeroFeatureProps {
  Icon: LucideIcon;
  text: string;
}

export interface SimilarAdsProps {
  ads: SimilarAd[];
}

export interface ProgressBarProps {
  percentage?: number;
  isStatic?: boolean;
  height?: string;
}

export interface LogoutProps {
  route?: string;
}

export interface SectionTitleProps {
  children: React.ReactNode;
}

export interface InfoItemProps {
  label: string;
  value: string | null | undefined;
  ltr?: boolean;
}

export interface VerifyItemProps {
  text: string;
  verified: boolean;
}
