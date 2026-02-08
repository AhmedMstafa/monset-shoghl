import { prisma } from '@/lib/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-12-15.clover',
});

type CreatePaymentForOrderInput = {
  orderId: number;
  customerId: number;
};

export async function createPaymentAndCheckoutSession({
  orderId,
  customerId,
}: CreatePaymentForOrderInput) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { customer: true },
  });

  if (!order) throw new Error('Order not found');
  if (order.customerId !== customerId) throw new Error('Unauthorized');
  if (order.acceptedProposalId === null)
    throw new Error('No accepted proposal');

  const commissionRate = 0.1;
  const platformFee = order.budget * commissionRate;
  const workerAmount = order.budget - platformFee;

  const payment = await prisma.payment.upsert({
    where: { orderId },
    create: {
      orderId,
      amount: order.budget,
      platformFee,
      workerAmount,
      currency: 'usd',
    },
    update: {
      platformFee,
      workerAmount,
    },
  });

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: { name: `Order #${order.id} - ${order.title}` },
          unit_amount: Math.round(order.budget * 100),
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/orders/${orderId}?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/orders/${orderId}?payment=cancel`,
    metadata: {
      orderId: orderId.toString(),
      customerId: order.customerId.toString(),
      paymentId: payment.id,
    },
  });

  await prisma.payment.update({
    where: { id: payment.id },
    data: { stripeCheckoutSessionId: session.id },
  });

  return {
    sessionId: session.id,
    url: session.url!,
    paymentId: payment.id,
  };
}

export async function handleCheckoutCompleted(event: Stripe.Event) {
  const session = event.data.object as Stripe.Checkout.Session;

  const orderIdStr = session.metadata?.orderId;
  const paymentId = session.metadata?.paymentId;

  if (!orderIdStr || !paymentId) return;

  const orderId = Number(orderIdStr);

  await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: 'SUCCEEDED',
        stripePaymentIntentId: session.payment_intent as string,
        paidAt: new Date(),
      },
    });

    await tx.order.update({
      where: { id: orderId },
      data: { status: 'CLOSED' },
    });
  });
}
