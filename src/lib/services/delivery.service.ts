import { prisma, client } from '@/lib/prisma';
import { NotificationService } from './notification.service';
import { CreateDeliveryInput } from '@/lib/validations/delivery.validator';

export async function createDelivery(
  orderId: number,
  workerId: number,
  data: CreateDeliveryInput,
) {
  // جلب الـ order والتحقق من عدم وجود delivery في نفس الوقت
  const [order, existing] = await Promise.all([
    prisma.order.findUnique({
      where: { id: orderId },
      select: {
        status: true,
        customerId: true,
        title: true,
        acceptedProposal: { select: { workerId: true } },
      },
    }),
    prisma.orderDelivery.findUnique({
      where: { orderId },
      select: { id: true },
    }),
  ]);

  if (!order) throw new Error('الأوردر مش موجود');
  if (order.status !== 'IN_PROGRESS') throw new Error('الأوردر مش قيد التنفيذ');
  if (order.acceptedProposal?.workerId !== workerId)
    throw new Error('مش مصرح لك');
  if (existing) throw new Error('سبق تسليم الأوردر');

  const delivery = await prisma.orderDelivery.create({
    data: {
      orderId,
      workerId,
      details: data.details,
      attachments: data.attachments ?? [],
    },
  });

  void NotificationService.create({
    userId: order.customerId,
    type: client.NotificationType.MESSAGE_RECEIVED,
    title: 'تم تسليم الأوردر',
    message: `قام الفريلانسر بتسليم الأوردر "${order.title}"، راجع التسليم وأتم الدفع`,
    data: { orderId },
  });

  return delivery;
}

export async function getDeliveryByOrderId(orderId: number) {
  return prisma.orderDelivery.findUnique({
    where: { orderId },
    include: { worker: true },
  });
}
