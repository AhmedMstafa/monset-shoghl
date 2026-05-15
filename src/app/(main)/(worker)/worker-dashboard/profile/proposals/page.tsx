import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getWorkerProposalsAction } from '@/lib/actions/proposal';
import WorkerProposalsTabs from '@/components/profile/worker-proposals-tabs';

export default async function WorkerProposalsPage() {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER')
    redirect('/login');

  const [inProgress, pending, closed] = await Promise.all([
    getWorkerProposalsAction('IN_PROGRESS'),
    getWorkerProposalsAction('PENDING'),
    getWorkerProposalsAction('CLOSED'),
  ]);

  return (
    <WorkerProposalsTabs
      proposals={{
        inProgress: inProgress.success ? (inProgress.data ?? []) : [],
        pending: pending.success ? (pending.data ?? []) : [],
        closed: closed.success ? (closed.data ?? []) : [],
      }}
    />
  );
}
