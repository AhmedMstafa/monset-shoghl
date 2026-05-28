'use server';

import { auth } from '@/lib/auth';
import { getWalletByWorkerId } from '@/lib/services/wallet.service';
import type { ActionResponse } from '@/types/api';

export async function getWalletAction(): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'Unauthorized' };
  }

  const workerId = parseInt(session.user.id);

  try {
    const wallet = await getWalletByWorkerId(workerId);
    return { success: true, data: wallet };
  } catch {
    return { success: false, message: 'Failed to fetch wallet' };
  }
}
