import { prisma, client } from '@/lib/prisma';
import { NotificationService } from './notification.service';

type CreateOrderInput = {
  title: string;
  description: string;
  budget: number;
  expectedDuration: string;
  skills?: number[];
};

type UpdateOrderInput = {
  title?: string;
  description?: string;
  budget?: number;
  expectedDuration?: string;
  skills?: number[];
};

export async function createOrder(customerId: number, data: CreateOrderInput) {
  // await prisma.skill.createMany({
  //   data: [{ name: 'Design' }, { name: 'Programming' }, { name: 'Marketing' }],
  // });

  const order = await prisma.order.create({
    data: {
      title: data.title,
      description: data.description,
      budget: data.budget,
      expectedDuration: data.expectedDuration,
      customerId: customerId,
      requiredSkills:
        data.skills && data.skills.length > 0
          ? {
              create: data.skills.map((skillId) => ({ skillId })),
            }
          : undefined,
    },
    include: {
      requiredSkills: { include: { skill: true } },
      attachments: true,
      customer: true,
    },
  });

  await NotificationService.create({
    userId: customerId,
    type: client.NotificationType.ORDER_CREATED,
    title: 'تم إنشاء أوردر جديد',
    message: `تم إنشاء أوردرك "${order.title}" بنجاح، انتظر العروض`,
    data: { orderId: order.id },
  });

  return order;
}

export async function findOrderById(orderId: number) {
  return prisma.order.findUnique({
    where: { id: orderId },
    include: {
      requiredSkills: { include: { skill: true } },
      attachments: true,
      customer: true,
    },
  });
}

export async function findCustomerOrders(customerId: number) {
  return prisma.order.findMany({
    where: { customerId },
    include: {
      requiredSkills: { include: { skill: true } },
      attachments: true,
      customer: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function findAllOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      requiredSkills: { include: { skill: true } },
      attachments: true,
      customer: true,
    },
  });
}

export async function updateOrder(
  orderId: number,
  customerId: number,
  data: UpdateOrderInput,
) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) throw new Error('Order not found');
  if (order.customerId !== customerId) throw new Error('Forbidden');
  if (order.status !== 'OPEN')
    throw new Error('Only open orders can be updated');

  return prisma.order.update({
    where: { id: orderId },
    data: {
      title: data.title,
      description: data.description,
      budget: data.budget,
      expectedDuration: data.expectedDuration,

      ...(data.skills && {
        requiredSkills: {
          deleteMany: {},
          create: data.skills.map((skillId) => ({ skillId })),
        },
      }),
    },
  });
}

export async function closeOrder(orderId: number, customerId: number) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) throw new Error('Order not found');
  if (order.customerId !== customerId) throw new Error('Forbidden');
  if (order.status !== 'IN_PROGRESS') {
    throw new Error('Order must be in progress to be closed');
  }
  return prisma.order.update({
    where: { id: orderId },
    data: { status: 'CLOSED' },
  });
}
