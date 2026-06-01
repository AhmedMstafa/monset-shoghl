'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import * as ProposalService from '@/lib/services/proposal.service';
import { CreateProposalInput } from '../validations/proposal.validator';
import { logger } from '../logger';

export async function acceptProposalAction(
  proposalId: number,
  orderId: number,
  customerId: number,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user) {
    return { success: false, message: 'غير مصرح لك' };
  }

  if (parseInt(session.user.id) !== customerId) {
    return { success: false, message: 'غير مصرح لك بقبول هذا العرض' };
  }

  try {
    await ProposalService.acceptProposal(proposalId, customerId);

    revalidatePath(`/customer-dashboard/orders/${orderId}`);
    revalidatePath('/customer-dashboard/orders');

    return { success: true, message: 'تم قبول العرض بنجاح' };
  } catch (error) {
    logger.error('Accept Proposal Error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'حدث خطأ غير متوقع',
    };
  }
}

export async function rejectProposalAction(
  proposalId: number,
  orderId: number,
  customerId: number,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user) {
    return { success: false, message: 'غير مصرح لك' };
  }

  if (parseInt(session.user.id) !== customerId) {
    return { success: false, message: 'غير مصرح لك برفض هذا العرض' };
  }

  try {
    await ProposalService.rejectProposal(proposalId, customerId);

    revalidatePath(`/customer-dashboard/orders/${orderId}`);

    return { success: true, message: 'تم رفض العرض' };
  } catch (error) {
    logger.error('Reject Proposal Error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'حدث خطأ غير متوقع',
    };
  }
}

export async function createProposalAction(
  orderId: number,
  workerId: number,
  data: CreateProposalInput,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'غير مصرح لك' };
  }

  if (parseInt(session.user.id) !== workerId) {
    return { success: false, message: 'غير مصرح لك' };
  }

  try {
    await ProposalService.createProposal(orderId, workerId, data);

    revalidatePath(`/worker-dashboard/orders/${orderId}`);

    return { success: true, message: 'تم إرسال عرضك بنجاح' };
  } catch (error) {
    logger.error('Create Proposal Error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'حدث خطأ غير متوقع',
    };
  }
}

export async function cancelProposalAction(
  proposalId: number,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'غير مصرح لك' };
  }

  const workerId = parseInt(session.user.id);

  try {
    const proposal = await ProposalService.cancelProposal(proposalId, workerId);

    revalidatePath(`/worker-dashboard/orders/${proposal.orderId}`);
    revalidatePath('/worker-dashboard/orders');

    return { success: true, message: 'تم إلغاء عرضك' };
  } catch (error) {
    logger.error('Cancel Proposal Error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'حدث خطأ غير متوقع',
    };
  }
}

export async function getWorkerProposalsAction(
  orderStatus?: string,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const workerId = parseInt(session.user.id);

    const statusMap: Record<string, 'IN_PROGRESS' | 'OPEN' | 'CLOSED'> = {
      IN_PROGRESS: 'IN_PROGRESS',
      PENDING: 'OPEN',
      CLOSED: 'CLOSED',
    };

    const mappedStatus =
      statusMap[orderStatus ?? 'IN_PROGRESS'] ?? 'IN_PROGRESS';

    const proposals = await ProposalService.findWorkerProposalsByOrderStatus(
      workerId,
      mappedStatus,
    );

    return {
      success: true,
      data: proposals,
      message: 'Proposals fetched successfully',
    };
  } catch (error) {
    logger.error('Get Worker Proposals Error:', error);
    return {
      success: false,
      message: 'Failed to fetch proposals',
    };
  }
}
