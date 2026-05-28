'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import {
  getUserConversations,
  getConversationMessages,
  sendMessage,
  getOrCreateConversation,
  getUnreadCount,
} from '@/lib/services/message.service';
import {
  sendMessageSchema,
  createConversationSchema,
} from '@/lib/validations/message.validator';

export async function getConversationsAction(): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  try {
    const userId = parseInt(session.user.id);
    const conversations = await getUserConversations(userId);
    return { success: true, data: conversations };
  } catch {
    return { success: false, message: 'Failed to fetch conversations' };
  }
}

export async function getMessagesAction(
  conversationId: number,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  try {
    const userId = parseInt(session.user.id);
    const conversation = await getConversationMessages(conversationId, userId);
    return { success: true, data: conversation };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function sendMessageAction(
  conversationId: number,
  formData: { content: string },
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  const parsed = sendMessageSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  try {
    const userId = parseInt(session.user.id);
    const message = await sendMessage(
      conversationId,
      userId,
      parsed.data.content,
    );

    revalidatePath('/messages');
    revalidatePath(`/messages/${conversationId}`);

    return { success: true, data: message };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function startConversationAction(formData: {
  recipientId: number;
  content: string;
}): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  const parsed = createConversationSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  try {
    const userId = parseInt(session.user.id);
    const conversation = await getOrCreateConversation(
      userId,
      parsed.data.recipientId,
    );

    await sendMessage(conversation.id, userId, parsed.data.content);

    revalidatePath('/messages');

    return { success: true, data: { conversationId: conversation.id } };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function getUnreadCountAction(): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  try {
    const userId = parseInt(session.user.id);
    const count = await getUnreadCount(userId);
    return { success: true, data: count };
  } catch {
    return { success: false, message: 'Failed to fetch unread count' };
  }
}
