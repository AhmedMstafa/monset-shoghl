import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { closeOrder } from '@/lib/services/order.service';

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const orderId = Number(id);

    if (isNaN(orderId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid order ID' },
        { status: 400 }
      );
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload || payload.accountType !== 'CUSTOMER') {
      return NextResponse.json(
        { success: false, error: 'Forbidden' },
        { status: 403 }
      );
    }

    const closedOrder = await closeOrder(orderId, payload.userId);

    return NextResponse.json(
      {
        success: true,
        message: 'Order closed successfully',
        order: closedOrder,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
