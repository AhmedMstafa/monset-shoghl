import { prisma } from '@/lib/prisma';

// ─── getOrCreateWallet ────────────────────────────────────────────────────────
export async function getOrCreateWallet(workerId: number) {
  return prisma.wallet.upsert({
    where: { workerId },
    create: { workerId, balance: 0 },
    update: {},
    include: {
      transactions: {
        orderBy: { createdAt: 'desc' },
        take: 20, // pagination بدل ما تجيب كل الـ transactions
      },
    },
  });
}

// ─── getWalletByWorkerId ──────────────────────────────────────────────────────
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

// ─── creditWallet ─────────────────────────────────────────────────────────────
// دمج الـ upsert والـ transaction في $transaction واحدة لضمان consistency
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
