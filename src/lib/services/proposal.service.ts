import { prisma } from '../prisma';

export async function createProposal(
  orderId: number,
  workerId: number,
  data: {
    price: number;
    duration: string;
    description: string;
  }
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

  return prisma.proposal.create({
    data: {
      orderId,
      workerId,
      ...data,
    },
  });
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

  return prisma.$transaction([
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
}

export async function rejectProposal(proposalId: number, customerId: number) {
  const proposal = await prisma.proposal.findUnique({
    where: { id: proposalId },
    include: { order: true },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.order.customerId !== customerId) throw new Error('Forbidden');

  return prisma.proposal.update({
    where: { id: proposalId },
    data: { status: 'REJECTED' },
  });
}

export async function cancelProposal(proposalId: number, workerId: number) {
  const proposal = await prisma.proposal.findUnique({
    where: { id: proposalId },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.workerId !== workerId) throw new Error('Forbidden');
  if (proposal.status !== 'PENDING') throw new Error('Cannot cancel');

  return prisma.proposal.update({
    where: { id: proposalId },
    data: { status: 'CANCELLED' },
  });
}
