import { verifyToken } from '@/lib/services/auth.register.service';
import { createPaymentAndCheckoutSession } from '@/lib/services/payment.service';

export async function POST(
  request: Request,
  context: { params: { orderId: string } },
) {
  try {
    const { orderId } = await context.params;

    const id = Number(orderId);

    if (isNaN(id)) {
      return Response.json({ error: 'Invalid orderId' }, { status: 400 });
    }

    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];

    const payload = verifyToken(token);
    if (!payload) {
      return Response.json(
        { error: 'Invalid or expired token' },
        { status: 401 },
      );
    }

    const customerId = payload.userId;
    const result = await createPaymentAndCheckoutSession({
      orderId: id,
      customerId,
    });

    return Response.json(result, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 400 });
  }
}
