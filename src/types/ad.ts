import type { Attachment } from '@/types/media';

export type Category = {
  id: number;
  name: string;
};

export type AdAttachment = Attachment;

export type AdWorkerUser = {
  id?: number | string;
  image?: string | null;
  isOnline?: boolean;
};

export type WorkerReview = {
  rating: number;
};

export type AdWorker = {
  id?: number;
  userId?: number;
  firstName?: string;
  lastName?: string;
  jobTitle?: string | null;
  city?: string;
  country?: string;
  user?: AdWorkerUser | null;
  reviews: WorkerReview[];
};

export type AdSummary = {
  id: number;
  title: string;
  description: string;
  price: number | null;
  createdAt: string;
  category?: Category | null;
  categoryId?: number;
  attachments: AdAttachment[];
  worker?: AdWorker | null;
  reviews: { rating: number }[];
};

export type AdDetail = AdSummary & {
  worker?: AdWorker | null;
  category?: Category | null;
  tags?: { id: number; name: string }[];
};

export type SimilarAd = AdSummary;

export type CreateAdAttachmentInput = {
  url: string;
  type: 'IMAGE' | 'VIDEO' | 'FILE';
};

export type CreateAdWithAttachmentsInput = {
  title: string;
  description: string;
  price?: number | null;
  categoryId?: number;
  isActive?: boolean;
  attachments?: CreateAdAttachmentInput[];
};

export type WorkerAd = AdSummary & {
  isActive: boolean;
};

export type AdsClientProps = {
  ads: AdSummary[];
  categories: Category[];
  currentUserId: string | null;
  accountType: 'CUSTOMER' | 'WORKER' | null;
};

export type WorkerAdsManagerProps = {
  ads: WorkerAd[];
};

export interface EmptyAdsProps {
  onAdd: () => void;
}

export interface WorkerAdCardProps {
  ad: WorkerAd;
  onDeleted: (id: number) => void;
}

export interface AddAdFormProps {
  categories: Category[];
}
