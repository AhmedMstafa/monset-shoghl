export type Gender = 'MALE' | 'FEMALE';

export type SubSkill = {
  id: number;
  name: string;
};

export type Skill = {
  id: number;
  name: string;
  subSkills: SubSkill[];
};

export type AttachmentInput = {
  url: string;
  type: 'IMAGE' | 'VIDEO' | 'FILE';
};

export type CreateOrderInput = {
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  budget?: number | null;
  expectedDuration?: string | null;
  skillIds?: number[];
  subSkillIds?: number[];
  attachments?: AttachmentInput[];
};

export type UpdateOrderInput = Partial<{
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  budget?: number | null;
  expectedDuration?: string | null;
  skillIds?: number[];
  subSkillIds?: number[];
  attachments?: AttachmentInput[];
  orderId: number;
}>;

export type Order = {
  id: number;
  title: string;
  description: string;
  budget?: number | null;
  expectedDuration?: string | null;
  customerId: number;
  requiredSkills?: Array<{
    skill?: { id: number; name: string } | null;
    subSkill?: { id: number; name: string } | null;
  }> | null;
};

export interface EditOrderFormProps {
  order: Order;
  availableSkills: Skill[];
}

export interface AddOrderFormProps {
  availableSkills: Skill[];
}

export interface OrderActionsProps {
  orderId: number;
  customerId: number;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'CANCELLED' | 'PAUSED';
  initialData: {
    title: string;
    description: string;
    budget: number;
  };
}
