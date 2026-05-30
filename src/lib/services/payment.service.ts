import { client, prisma } from '@/lib/prisma';
import Stripe from 'stripe';
import { NotificationService } from './notification.service';
import { creditWallet } from './wallet.service';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-02-25.clover',
});

export async function getPaymentByOrderId(orderId: number) {
  return prisma.payment.findUnique({ where: { orderId } });
}

export async function createPaymentAndCheckoutSession({
  orderId,
  customerId,
}: {
  orderId: number;
  customerId: number;
}) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      title: true,
      customerId: true,
      budget: true,
      acceptedProposalId: true,
      acceptedProposal: { select: { price: true } },
    },
  });

  if (!order) throw new Error('Order not found');
  if (order.customerId !== customerId) throw new Error('Unauthorized');
  if (!order.acceptedProposalId) throw new Error('No accepted proposal');

  const amount = order.budget ?? order.acceptedProposal?.price;
  if (!amount) throw new Error('Cannot determine payment amount');

  const platformFee = amount * 0.1;
  const workerAmount = amount - platformFee;

  const payment = await prisma.payment.upsert({
    where: { orderId },
    create: { orderId, amount, platformFee, workerAmount, currency: 'usd' },
    update: { platformFee, workerAmount },
  });

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: { name: `Order #${order.id} - ${order.title}` },
          unit_amount: Math.round(amount * 100),
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/customer-dashboard/orders/${orderId}?payment=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/customer-dashboard/orders/${orderId}?payment=cancel`,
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

  return { sessionId: session.id, url: session.url!, paymentId: payment.id };
}

export async function handleCheckoutCompleted(event: Stripe.Event) {
  const session = event.data.object as Stripe.Checkout.Session;
  const orderIdStr = session.metadata?.orderId;
  const paymentId = session.metadata?.paymentId;
  const customerIdStr = session.metadata?.customerId;

  if (!orderIdStr || !paymentId || !customerIdStr) return;

  const orderId = Number(orderIdStr);
  const customerId = Number(customerIdStr);

  // update الـ payment والـ order في transaction واحدة
  const order = await prisma.$transaction(async (tx) => {
    await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: 'SUCCEEDED',
        stripePaymentIntentId: session.payment_intent as string,
        paidAt: new Date(),
      },
    });

    return tx.order.update({
      where: { id: orderId },
      data: { status: 'CLOSED' },
      select: { title: true, acceptedProposal: { select: { workerId: true } } },
    });
  });

  const workerId = order.acceptedProposal?.workerId;

  if (workerId) {
    const payment = await prisma.payment.findUnique({
      where: { orderId },
      select: { workerAmount: true },
    });
    const workerAmount = payment?.workerAmount ?? 0;

    // إضافة للمحفظة وإشعار الـ worker في نفس الوقت
    await Promise.all([
      creditWallet(
        workerId,
        workerAmount,
        `مستحقات الأوردر "${order.title}"`,
        orderId,
      ),
      NotificationService.create({
        userId: workerId,
        type: client.NotificationType.PAYMENT_SUCCEEDED,
        title: 'تم إضافة المبلغ لمحفظتك 💰',
        message: `تمت إضافة ${workerAmount.toFixed(2)} $ لمحفظتك مقابل الأوردر "${order.title}"`,
        data: { orderId },
      }),
    ]);
  }

  void NotificationService.create({
    userId: customerId,
    type: client.NotificationType.PAYMENT_SUCCEEDED,
    title: 'تم الدفع بنجاح',
    message: `تم دفع الأوردر "${order.title}" بنجاح`,
    data: { orderId },
  });
}
