export type AccountType = 'CUSTOMER' | 'WORKER';

export type UserImage = string | null;

export type ConversationUserProfile = {
  firstName: string;
  lastName: string;
  jobTitle?: string | null;
};

export type ConversationUser = {
  id: number;
  image?: string | null;
  accountType?: AccountType;
  workerProfile?: ConversationUserProfile | null;
  customerProfile?: { firstName: string; lastName: string } | null;
  companyDetails?: { companyName?: string | null } | null;
};

export type UserMenuUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export interface UserMenuProps {
  user: UserMenuUser;
}
