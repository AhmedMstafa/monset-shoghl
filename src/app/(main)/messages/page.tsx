import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getUserConversations } from '@/lib/services/message.service';
import MessagesClient from '@/components/messages/messages-client';
import { messages } from '@/dictionaries/ar.json';

export default async function MessagesPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const userId = parseInt(session.user.id);
  const conversations = await getUserConversations(userId);

  const normalized = conversations.map((conv) => {
    const other = conv.participants.find((p) => p.userId !== userId);
    const otherUser = other?.user;

    const name = otherUser?.workerProfile
      ? `${otherUser.workerProfile.firstName} ${otherUser.workerProfile.lastName}`
      : otherUser?.customerProfile
        ? `${otherUser.customerProfile.firstName} ${otherUser.customerProfile.lastName}`
        : (otherUser?.companyDetails?.companyName ?? messages.defaultUserName);

    const jobTitle =
      otherUser?.workerProfile?.jobTitle ??
      (otherUser?.accountType === 'CUSTOMER'
        ? messages.defaultCustomerType
        : messages.defaultCompanyType);

    const lastMessage = conv.messages[0];

    return {
      id: conv.id,
      otherUserId: otherUser?.id ?? 0,
      otherName: name,
      otherImage: otherUser?.image ?? null,
      otherJobTitle: jobTitle,
      lastMessage: lastMessage?.content ?? '',
      lastMessageAt: lastMessage?.createdAt
        ? new Date(lastMessage.createdAt).toISOString()
        : new Date(conv.createdAt).toISOString(),
      updatedAt: new Date(conv.updatedAt).toISOString(),
    };
  });

  return <MessagesClient conversations={normalized} currentUserId={userId} />;
}
