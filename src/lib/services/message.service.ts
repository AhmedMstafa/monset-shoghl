import { unstable_noStore as noStore } from 'next/cache';
import { prisma } from '@/lib/prisma';

const participantUserSelect = {
  select: {
    id: true,
    image: true,
    accountType: true,
    workerProfile: {
      select: { firstName: true, lastName: true, jobTitle: true },
    },
    customerProfile: { select: { firstName: true, lastName: true } },
    companyDetails: { select: { companyName: true } },
  },
} as const;

const senderSelect = {
  select: {
    id: true,
    image: true,
    workerProfile: { select: { firstName: true, lastName: true } },
    customerProfile: { select: { firstName: true, lastName: true } },
  },
} as const;

export async function getOrCreateConversation(
  userId1: number,
  userId2: number,
) {
  const existing = await prisma.conversation.findFirst({
    where: {
      AND: [
        { participants: { some: { userId: userId1 } } },
        { participants: { some: { userId: userId2 } } },
      ],
    },
    include: {
      participants: { include: { user: participantUserSelect } },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: { sender: senderSelect },
      },
    },
  });

  if (existing) return existing;

  return prisma.conversation.create({
    data: {
      participants: { create: [{ userId: userId1 }, { userId: userId2 }] },
    },
    include: {
      participants: { include: { user: participantUserSelect } },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: { sender: senderSelect },
      },
    },
  });
}

export async function getUserConversations(userId: number) {
  noStore();

  return prisma.conversation.findMany({
    where: { participants: { some: { userId } } },
    include: {
      participants: { include: { user: participantUserSelect } },
      messages: { orderBy: { createdAt: 'desc' }, take: 1 },
    },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function getConversationMessages(
  conversationId: number,
  userId: number,
  page = 1,
  limit = 50,
) {
  noStore();

  const participant = await prisma.conversationParticipant.findUnique({
    where: { conversationId_userId: { conversationId, userId } },
    select: { id: true },
  });

  if (!participant) throw new Error('غير مصرح لك');

  const [, conversation] = await Promise.all([
    prisma.message.updateMany({
      where: { conversationId, senderId: { not: userId }, isRead: false },
      data: { isRead: true },
    }),
    prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        participants: { include: { user: participantUserSelect } },
        messages: {
          orderBy: { createdAt: 'asc' },
          skip: (page - 1) * limit,
          take: limit,
          include: { sender: senderSelect },
        },
      },
    }),
  ]);

  return conversation;
}

export async function sendMessage(
  conversationId: number,
  senderId: number,
  content: string,
) {
  const participant = await prisma.conversationParticipant.findUnique({
    where: { conversationId_userId: { conversationId, userId: senderId } },
    select: { id: true },
  });

  if (!participant) throw new Error('غير مصرح لك');

  const [message] = await prisma.$transaction([
    prisma.message.create({
      data: { conversationId, senderId, content },
      include: { sender: senderSelect },
    }),
    prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    }),
  ]);

  return message;
}

export async function getUnreadCount(userId: number) {
  noStore();

  return prisma.message.count({
    where: {
      conversation: { participants: { some: { userId } } },
      senderId: { not: userId },
      isRead: false,
    },
  });
}
