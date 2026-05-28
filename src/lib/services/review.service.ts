// ═══════════════════════════════════════════════════════════════════════════
// review.service.ts
// ═══════════════════════════════════════════════════════════════════════════
import { client, prisma } from '../prisma';
import { CreateReviewInput } from '@/lib/validations/review.validator';
import { NotificationService } from './notification.service';

export async function createReview(
  orderId: number,
  customerId: number,
  data: CreateReviewInput,
) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      acceptedProposal: { select: { workerId: true } },
      review: { select: { id: true } },
      customer: { select: { firstName: true, lastName: true } },
    },
  });

  if (!order) throw new Error('Order not found');
  if (order.customerId !== customerId)
    throw new Error('Only the customer can review this order');
  if (order.status !== 'CLOSED')
    throw new Error('Order must be closed to leave a review');
  if (order.review) throw new Error('A review already exists for this order');
  if (!order.acceptedProposal)
    throw new Error('No accepted proposal for this order');

  const review = await prisma.review.create({
    data: {
      orderId,
      customerId,
      workerId: order.acceptedProposal.workerId,
      rating: data.rating,
      comment: data.comment,
    },
  });

  void NotificationService.create({
    userId: review.workerId,
    type: client.NotificationType.REVIEW_RECEIVED,
    title: 'تقييم جديد',
    message: `حصلت على تقييم ${review.rating} نجوم من ${order.customer.firstName} ${order.customer.lastName}`,
    data: { reviewId: review.id, orderId: review.orderId },
  });

  return review;
}

export async function getReviewsForWorker(workerId: number) {
  const reviews = await prisma.review.findMany({
    where: { workerId },
    select: {
      id: true,
      rating: true,
      comment: true,
      createdAt: true,
      customer: { select: { firstName: true, lastName: true } },
      order: { select: { title: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  const averageRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return { reviews, averageRating };
}

export async function getReviewForOrder(orderId: number) {
  return prisma.review.findUnique({
    where: { orderId },
    include: {
      customer: { select: { firstName: true, lastName: true } },
      worker: { select: { firstName: true, lastName: true } },
    },
  });
}
