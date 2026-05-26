import { unstable_noStore as noStore } from 'next/cache';
import { prisma } from '@/lib/prisma';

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
      participants: { include: { user: true } },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: { sender: true },
      },
    },
  });

  if (existing) return existing;

  return prisma.conversation.create({
    data: {
      participants: {
        create: [{ userId: userId1 }, { userId: userId2 }],
      },
    },
    include: {
      participants: { include: { user: true } },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: { sender: true },
      },
    },
  });
}

export async function getUserConversations(userId: number) {
  noStore();

  return prisma.conversation.findMany({
    where: {
      participants: { some: { userId } },
    },
    include: {
      participants: {
        include: {
          user: {
            select: {
              id: true,
              image: true,
              accountType: true,
              workerProfile: {
                select: { firstName: true, lastName: true, jobTitle: true },
              },
              customerProfile: {
                select: { firstName: true, lastName: true },
              },
              companyDetails: {
                select: { companyName: true },
              },
            },
          },
        },
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
    },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function getConversationMessages(
  conversationId: number,
  userId: number,
) {
  noStore();

  const participant = await prisma.conversationParticipant.findUnique({
    where: {
      conversationId_userId: { conversationId, userId },
    },
  });

  if (!participant) throw new Error('غير مصرح لك');

  await prisma.message.updateMany({
    where: {
      conversationId,
      senderId: { not: userId },
      isRead: false,
    },
    data: { isRead: true },
  });

  return prisma.conversation.findUnique({
    where: { id: conversationId },
    include: {
      participants: {
        include: {
          user: {
            select: {
              id: true,
              image: true,
              accountType: true,
              workerProfile: {
                select: { firstName: true, lastName: true, jobTitle: true },
              },
              customerProfile: {
                select: { firstName: true, lastName: true },
              },
              companyDetails: {
                select: { companyName: true },
              },
            },
          },
        },
      },
      messages: {
        orderBy: { createdAt: 'asc' },
        include: {
          sender: {
            select: {
              id: true,
              image: true,
              workerProfile: {
                select: { firstName: true, lastName: true },
              },
              customerProfile: {
                select: { firstName: true, lastName: true },
              },
            },
          },
        },
      },
    },
  });
}

export async function sendMessage(
  conversationId: number,
  senderId: number,
  content: string,
) {
  const participant = await prisma.conversationParticipant.findUnique({
    where: {
      conversationId_userId: { conversationId, userId: senderId },
    },
  });

  if (!participant) throw new Error('غير مصرح لك');

  const [message] = await prisma.$transaction([
    prisma.message.create({
      data: { conversationId, senderId, content },
      include: {
        sender: {
          select: {
            id: true,
            image: true,
            workerProfile: { select: { firstName: true, lastName: true } },
            customerProfile: { select: { firstName: true, lastName: true } },
          },
        },
      },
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
      conversation: {
        participants: { some: { userId } },
      },
      senderId: { not: userId },
      isRead: false,
    },
  });
}
