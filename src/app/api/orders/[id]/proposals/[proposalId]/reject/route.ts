import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { rejectProposal } from '@/lib/services/proposal.service';

export async function POST(
  req: Request,
  context: { params: { proposalId: string } }
) {
  try {
    const { proposalId: proposalIdParam } = await context.params;
    const proposalId = Number(proposalIdParam);
    if (isNaN(proposalId)) {
      return NextResponse.json(
        { error: 'Invalid proposal ID' },
        { status: 400 }
      );
    }
    const authHeader = req.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    if (payload.accountType !== 'CUSTOMER')
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const result = await rejectProposal(proposalId, payload.userId);

    return NextResponse.json(result);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }
}
