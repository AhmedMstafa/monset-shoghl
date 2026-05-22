import { prisma, client } from '../prisma';
import { NotificationService } from './notification.service';
import { CreateProposalInput } from '@/lib/validations/proposal.validator';

export async function createProposal(
  orderId: number,
  workerId: number,
  data: CreateProposalInput,
) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) throw new Error('Order not found');
  if (order.status !== 'OPEN') throw new Error('Order not open');

  const exists = await prisma.proposal.findUnique({
    where: {
      orderId_workerId: { orderId, workerId },
    },
  });

  if (exists) throw new Error('You already sent a proposal');

  const proposal = await prisma.proposal.create({
    data: {
      orderId,
      workerId,
      ...data,
    },
  });

  await NotificationService.create({
    userId: order.customerId,
    type: client.NotificationType.PROPOSAL_SUBMITTED,
    title: 'عرض جديد على أوردرك',
    message: `تم تقديم عرض جديد بقيمة ${data.price} جنيه`,
    data: { orderId, proposalId: proposal.id },
  });

  return proposal;
}

export async function getOrderProposals(orderId: number) {
  return prisma.proposal.findMany({
    where: { orderId },
    include: {
      worker: true,
    },
    orderBy: { createdAt: 'asc' },
  });
}

export async function acceptProposal(proposalId: number, customerId: number) {
  const proposal = await prisma.proposal.findUnique({
    where: { id: proposalId },
    include: { order: true },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.order.customerId !== customerId) throw new Error('Forbidden');
  if (proposal.status !== 'PENDING') throw new Error('Invalid proposal state');

  const [updatedProposal] = await prisma.$transaction([
    prisma.proposal.update({
      where: { id: proposalId },
      data: { status: 'ACCEPTED' },
    }),
    prisma.proposal.updateMany({
      where: {
        orderId: proposal.orderId,
        id: { not: proposalId },
      },
      data: { status: 'REJECTED' },
    }),
    prisma.order.update({
      where: { id: proposal.orderId },
      data: {
        status: 'IN_PROGRESS',
        acceptedProposalId: proposalId,
      },
    }),
  ]);

  await NotificationService.create({
    userId: proposal.workerId,
    type: client.NotificationType.PROPOSAL_ACCEPTED,
    title: 'تم قبول عرضك!',
    message: `تم قبول عرضك على الأوردر "${proposal.order.title}"`,
    data: { orderId: proposal.orderId, proposalId },
  });

  await NotificationService.create({
    userId: customerId,
    type: client.NotificationType.PROPOSAL_ACCEPTED,
    title: 'تم قبول عرض',
    message: `لقد قبلت عرضًا على الأوردر "${proposal.order.title}"`,
    data: { orderId: proposal.orderId, proposalId },
  });

  return updatedProposal;
}

export async function rejectProposal(proposalId: number, customerId: number) {
  const proposal = await prisma.proposal.findUnique({
    where: { id: proposalId },
    include: { order: true },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.order.customerId !== customerId) throw new Error('Forbidden');

  const updatedProposal = await prisma.proposal.update({
    where: { id: proposalId },
    data: { status: 'REJECTED' },
  });

  await NotificationService.create({
    userId: proposal.workerId,
    type: client.NotificationType.PROPOSAL_REJECTED,
    title: 'تم رفض عرضك!',
    message: `تم رفض عرضك على الأوردر "${proposal.order.title}"`,
    data: { orderId: proposal.orderId, proposalId },
  });

  return updatedProposal;
}

export async function cancelProposal(proposalId: number, workerId: number) {
  const proposal = await prisma.proposal.findUnique({
    where: { id: proposalId },
    include: {
      order: { select: { title: true } },
    },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.workerId !== workerId) throw new Error('Forbidden');
  if (proposal.status !== 'PENDING') throw new Error('Cannot cancel');

  const updatedProposal = await prisma.proposal.update({
    where: { id: proposalId },
    data: { status: 'CANCELLED' },
  });

  await NotificationService.create({
    userId: proposal.workerId,
    type: client.NotificationType.PROPOSAL_REJECTED,
    title: 'تم إلغاء عرضك!',
    message: `تم إلغاء عرضك على الأوردر "${proposal.order.title}"`,
    data: { orderId: proposal.orderId, proposalId },
  });

  return updatedProposal;
}

export async function findWorkerProposalsByOrderStatus(
  workerId: number,
  orderStatus: 'IN_PROGRESS' | 'OPEN' | 'CLOSED',
) {
  return prisma.proposal.findMany({
    where: {
      workerId,
      order: {
        status: orderStatus,
        deletedAt: null,
      },
    },
    include: {
      order: {
        include: {
          delivery: true, // ← جديد
          requiredSkills: {
            include: { skill: true, subSkill: true },
          },
          customer: {
            select: {
              userId: true,
              firstName: true,
              lastName: true,
              country: true,
              city: true,
              user: { select: { image: true } }, // ← جديد
            },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}
