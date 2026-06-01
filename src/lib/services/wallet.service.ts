import { prisma } from '@/lib/prisma';

export async function getOrCreateWallet(workerId: number) {
  return prisma.wallet.upsert({
    where: { workerId },
    create: { workerId, balance: 0 },
    update: {},
    include: {
      transactions: {
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
    },
  });
}

export async function getWalletByWorkerId(workerId: number) {
  return prisma.wallet.findUnique({
    where: { workerId },
    include: {
      transactions: {
        orderBy: { createdAt: 'desc' },
        take: 20,
      },
    },
  });
}

export async function creditWallet(
  workerId: number,
  amount: number,
  description: string,
  orderId?: number,
) {
  return prisma.$transaction(async (tx) => {
    const wallet = await tx.wallet.upsert({
      where: { workerId },
      create: { workerId, balance: amount },
      update: { balance: { increment: amount } },
    });

    await tx.walletTransaction.create({
      data: {
        walletId: wallet.id,
        amount,
        type: 'CREDIT',
        description,
        orderId: orderId ?? null,
      },
    });

    return wallet;
  });
}
