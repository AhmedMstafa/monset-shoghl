import Stripe from 'stripe';
import { handleCheckoutCompleted } from '@/lib/services/payment.service';
import { headers } from 'next/headers';
import { NotificationService } from '@/lib/services/notification.service';
import { client, prisma } from '@/lib/prisma';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-12-15.clover',
});

export async function POST(request: Request) {
  const payload = await request.text();
  const headerList = await headers();
  const sig = headerList.get('stripe-signature');

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    console.error('[WEBHOOK] Missing signature or secret');
    return new Response('Webhook Secret or Signature missing', { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      payload,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error: unknown) {
    console.error('[WEBHOOK] Signature verification failed:', error);
    return new Response('Signature verification failed', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    try {
      await handleCheckoutCompleted(event);
    } catch (error) {
      console.error('[WEBHOOK] Handler failed:', error);
      return new Response('Handler failed', { status: 500 });
    }
    const session = event.data.object as Stripe.Checkout.Session;
    const orderIdStr = session.metadata?.orderId;
    const customerIdStr = session.metadata?.customerId;

    if (!orderIdStr || !customerIdStr) {
      console.warn('[WEBHOOK] Missing metadata');
      return new Response('Missing metadata', { status: 400 });
    }

    const orderId = Number(orderIdStr);
    const customerId = Number(customerIdStr);

    // جيب الـ order عشان نستخدم title في الرسالة
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      select: { title: true },
    });

    if (!order) {
      console.error('[WEBHOOK] Order not found');
      return new Response('Order not found', { status: 400 });
    }

    console.log(
      customerId,
      orderId,
      '[WEBHOOK] Creating notification for user',
    );

    // ← هنا جزئية النوتيفيكيشن!
    await NotificationService.create({
      userId: customerId,
      type: client.NotificationType.PAYMENT_SUCCEEDED,
      title: 'تم الدفع بنجاح',
      message: `تم دفع الأوردر "${order.title}" بنجاح`,
      data: { orderId },
    });
  }

  return new Response('Success', { status: 200 });
}
// stripe listen --forward-to http://localhost:3000/api/stripe/webhook
// stripe trigger checkout.session.completed
