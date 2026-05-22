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
        skillsData.length > 0 ? { create: skillsData } : undefined,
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
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
      acceptedProposal: {
        include: { worker: true },
      },
      attachments: true,
      customer: true,
      proposals: {
        include: { worker: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!order || order.deletedAt !== null) return null;

  return order;
}

export async function findCustomerOrders(customerId: number) {
  return prisma.order.findMany({
    where: {
      customerId,
      deletedAt: null,
    },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
      attachments: true,
      _count: { select: { proposals: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function findAllOrders() {
  return prisma.order.findMany({
    where: {
      status: 'OPEN',
      deletedAt: null,
    },
    orderBy: { createdAt: 'desc' },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
      customer: true,
      _count: { select: { proposals: true } },
    },
  });
}

export async function updateOrder(
  orderId: number,
  customerId: number,
  data: UpdateOrderInput,
) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود أو تم حذفه');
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

export async function deleteOrder(orderId: number, customerId: number) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود بالفعل');
  if (order.customerId !== customerId) throw new Error('غير مصرح لك');

  if (order.status === 'IN_PROGRESS') {
    throw new Error('لا يمكن حذف طلب قيد التنفيذ');
  }

  return prisma.order.update({
    where: { id: orderId },
    data: {
      deletedAt: new Date(),
      status: 'CANCELLED',
    },
  });
}

export async function toggleOrderStatus(
  orderId: number,
  customerId: number,
  newStatus: client.OrderStatus,
) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود');
  if (order.customerId !== customerId) throw new Error('غير مصرح لك');

  return prisma.order.update({
    where: { id: orderId },
    data: { status: newStatus },
  });
}

export async function closeOrder(orderId: number, customerId: number) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود');
  if (order.customerId !== customerId) throw new Error('Forbidden');

  return prisma.order.update({
    where: { id: orderId },
    data: { status: 'CLOSED' },
  });
}

export async function findCustomerOrdersByStatus(
  customerId: number,
  status?: 'IN_PROGRESS' | 'OPEN' | 'CLOSED',
) {
  return prisma.order.findMany({
    where: {
      customerId,
      deletedAt: null,
      ...(status && { status }),
    },
    include: {
      requiredSkills: { include: { skill: true, subSkill: true } },
      attachments: true,
      delivery: true,
      payments: true,
      acceptedProposal: { include: { worker: true } },
      _count: { select: { proposals: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}
