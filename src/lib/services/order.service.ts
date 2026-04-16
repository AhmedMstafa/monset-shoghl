import { prisma, client } from '@/lib/prisma';
import { NotificationService } from './notification.service';
import {
  CreateOrderInput,
  UpdateOrderInput,
} from '@/lib/validations/order.validator';

export async function createOrder(customerId: number, data: CreateOrderInput) {
  let skillsData: { skillId: number; subSkillId: number | null }[] = [];

  if (data.subSkillIds && data.subSkillIds.length > 0 && data.skillIds?.[0]) {
    const mainSkillId = data.skillIds[0];

    skillsData = data.subSkillIds.map((subId) => ({
      skillId: mainSkillId,
      subSkillId: subId,
    }));
  } else if (data.skillIds && data.skillIds.length > 0) {
    skillsData = data.skillIds.map((skillId) => ({
      skillId: skillId,
      subSkillId: null,
    }));
  }

  const order = await prisma.order.create({
    data: {
      title: data.title,
      description: data.description,
      budget: data.budget ? Number(data.budget) : null,
      expectedDuration: data.expectedDuration,
      status: data.status,
      customerId: customerId,

      requiredSkills:
        skillsData.length > 0
          ? {
              create: skillsData,
            }
          : undefined,

      attachments:
        data.attachments && data.attachments.length > 0
          ? {
              createMany: {
                data: data.attachments.map((att) => ({
                  fileUrl: att.url,
                  fileType: att.type,
                })),
              },
            }
          : undefined,
    },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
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
      requiredSkills: { include: { skill: true, subSkill: true } },
      attachments: true,
      customer: true,
    },
  });
}

export async function findCustomerOrders(customerId: number) {
  return prisma.order.findMany({
    where: { customerId },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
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
      requiredSkills: { include: { skill: true, subSkill: true } },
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
      budget: data.budget ? Number(data.budget) : undefined,
      expectedDuration: data.expectedDuration,
      status: data.status,

      ...(data.skillIds && {
        requiredSkills: {
          deleteMany: {},
          create: data.skillIds.map((skillId) => ({ skillId })),
        },
      }),

      ...(data.attachments && {
        attachments: {
          deleteMany: {},
          createMany: {
            data: data.attachments.map((att) => ({
              fileUrl: att.url,
              fileType: att.type,
            })),
          },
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
