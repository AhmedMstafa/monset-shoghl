export type ProposalFormData = {
  price: number;
  duration: string;
  description: string;
};

export type ProposalStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED';

export interface ExistingProposal {
  id: number;
  price: number;
  duration: string;
  description: string;
  status: ProposalStatus;
}

export interface WorkerProposalFormProps {
  orderId: number;
  workerId: number;
  orderStatus: string;
  existingProposal: ExistingProposal | null;
}

export interface ProposalActionsProps {
  proposalId: number;
  orderId: number;
  customerId: number;
}

export interface CustomerSnippet {
  firstName: string;
  lastName: string;
  city?: string | null;
  country?: string | null;
  user?: { image?: string | null };
}

export type ProposalOrderSummary = {
  id: number;
  title: string;
  description: string;
  budget?: number | null;
  expectedDuration?: string | null;
  status: string;
  delivery?: { id: number } | null;
  requiredSkills?: {
    skill?: { name: string } | null;
    subSkill?: { name: string } | null;
  }[];
  customer?: CustomerSnippet;
};

export type ProposalWithOrder = {
  id: number;
  price: number;
  duration: string;
  description: string;
  status: string;
  createdAt: string;
  order: ProposalOrderSummary;
};

export interface WorkerProposalsTabsProps {
  proposals: {
    inProgress: ProposalWithOrder[];
    pending: ProposalWithOrder[];
    closed: ProposalWithOrder[];
  };
}

export interface ProposalEmptyStateProps {
  tab: ProposalTabId;
}

export interface ProposalCardProps {
  proposal: ProposalWithOrder;
  tab: ProposalTabId;
}

export type ProposalTabId = 'inProgress' | 'pending' | 'closed';
