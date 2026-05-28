export type MessageSender = {
  id: number;
  image: string | null;
  workerProfile?: { firstName: string; lastName: string } | null;
  customerProfile?: { firstName: string; lastName: string } | null;
};

export type MessageItem = {
  id: number;
  content: string;
  senderId: number;
  createdAt: string;
  sender: MessageSender;
};

export type MessageConversation = {
  id: number;
  otherUserId: number;
  otherName: string;
  otherImage: string | null;
  otherJobTitle: string;
  lastMessage: string;
  lastMessageAt: string;
  updatedAt: string;
};

export interface MessagesClientProps {
  conversations: MessageConversation[];
  currentUserId: number;
}

export interface StartConversationButtonProps {
  recipientId: number;
  label?: string;
  className?: string;
  variant?: 'default' | 'outline' | 'ghost';
}
