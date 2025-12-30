import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { findCustomerOrders } from '@/lib/services/order.service';

export async function GET(req: Request) {
  try {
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
    const userId = Number(payload.userId);

    const orders = await findCustomerOrders(userId);
    if (orders.length === 0) {
      return NextResponse.json({ message: 'No orders found' }, { status: 404 });
    }

    return NextResponse.json(orders, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
}
