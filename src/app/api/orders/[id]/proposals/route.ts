import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import {
  createProposal,
  getOrderProposals,
} from '@/lib/services/proposal.service';
import { createProposalSchema } from '@/lib/validators/proposal.validator';

export async function GET(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const orderId = Number(id);
    if (isNaN(orderId)) {
      return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 });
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

    if (payload.accountType !== 'WORKER')
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const proposals = await getOrderProposals(orderId);
    if (proposals.length === 0) {
      return NextResponse.json(
        { error: 'No proposals found for this order' },
        { status: 404 }
      );
    }
    return NextResponse.json(proposals, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }
}

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const orderId = Number(id);
    if (isNaN(orderId)) {
      return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 });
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

    if (payload.accountType !== 'WORKER')
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = createProposalSchema.parse(await req.json());

    const proposal = await createProposal(orderId, payload.userId, body);

    return NextResponse.json(proposal, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message || 'Internal Server Error' },
        { status: 500 }
      );
    }
  }
}
