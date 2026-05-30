import Stripe from 'stripe';
import { handleCheckoutCompleted } from '@/lib/services/payment.service';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { logger } from '@/lib/logger';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
});

export async function POST(request: Request) {
  const payload = await request.text();
  const headerList = await headers();
  const sig = headerList.get('stripe-signature');

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    logger.error('[WEBHOOK] Missing signature or secret');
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
    logger.error('[WEBHOOK] Signature verification failed:', error);
    return new Response('Signature verification failed', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    try {
      await handleCheckoutCompleted(event);
    } catch (error) {
      logger.error('[WEBHOOK] Handler failed:', error);
      return new Response('Handler failed', { status: 500 });
    }

    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      revalidatePath('/customer-dashboard/orders');
      revalidatePath(`/customer-dashboard/orders/${orderId}`);
      revalidatePath(`/worker-dashboard/orders/${orderId}`);
    }
  }

  return new Response('Success', { status: 200 });
}

// stripe listen --forward-to http://localhost:3000/api/stripe/webhook
// stripe trigger checkout.session.completed
