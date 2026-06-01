export type OrderStatus =
  | 'CANCELLED'
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'CLOSED'
  | 'PAUSED';

export type RequiredSkill = {
  id: number;
  skill?: { id?: number; name: string } | null;
  subSkill?: { id?: number; name: string } | null;
};

export type OrderAttachment = {
  id: number;
  fileUrl: string;
};

export type OrderCustomer = {
  firstName: string;
  lastName: string;
  image?: string | null;
  completionRate?: number | null;
  country?: string | null;
  city?: string | null;
  user?: { image?: string | null };
};

export type AcceptedProposalWorker = {
  firstName: string;
  lastName: string;
  jobTitle?: string | null;
  ratingQuality?: number;
  completedJobs?: number;
  user?: { image?: string | null };
};

export type ProposalSummary = {
  id: number;
  workerId?: number;
  price: number;
  duration: string;
  description: string;
  status: string;
  worker: AcceptedProposalWorker & { id?: number };
};

import type { Skill } from './order';

export type Order = {
  id: number;
  title: string;
  description: string;
  budget?: number | null;
  expectedDuration?: string | null;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
  customerId: number;
  customer?: OrderCustomer | null;
  requiredSkills: RequiredSkill[];
  attachments: OrderAttachment[];
  proposals?: ProposalSummary[];
  delivery?: {
    id: number;
    details: string;
    attachments?: { url: string }[];
  } | null;
  payments?: { status: string } | null;
  acceptedProposal?: {
    workerId?: number;
    worker: AcceptedProposalWorker;
  } | null;
};

export interface CustomerOrdersTabsProps {
  orders: {
    inProgress: Order[];
    open: Order[];
    closed: Order[];
  };
}

export interface CustomerOrdersEmptyStateProps {
  tab: OrdersTabId;
}

export interface OrderMetaProps {
  order: Order;
}

export interface InProgressCardProps {
  order: Order;
}

export interface OpenOrderCardProps {
  order: Order;
}

export interface ClosedOrderCardProps {
  order: Order;
}

export type OrdersTabId = 'inProgress' | 'open' | 'closed';

export interface OrdersClientProps {
  orders: Order[];
  availableSkills: Skill[];
  currentUserId: string | null;
  accountType: 'CUSTOMER' | 'WORKER' | null;
}
