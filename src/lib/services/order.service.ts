import { prisma, client } from '@/lib/prisma';
import { NotificationService } from './notification.service';
import {
  CreateOrderInput,
  UpdateOrderInput,
} from '@/lib/validations/order.validator';

// ─── Shared include ───────────────────────────────────────────────────────────
const requiredSkillsInclude = {
  include: { skill: true, subSkill: true },
} as const;

// ─── createOrder ──────────────────────────────────────────────────────────────
export async function createOrder(customerId: number, data: CreateOrderInput) {
  let skillsData: { skillId: number; subSkillId: number | null }[] = [];

  if (data.subSkillIds?.length && data.skillIds?.[0]) {
    const mainSkillId = data.skillIds[0];
    skillsData = data.subSkillIds.map((subId) => ({
      skillId: mainSkillId,
      subSkillId: subId,
    }));
  } else if (data.skillIds?.length) {
    skillsData = data.skillIds.map((skillId) => ({
      skillId,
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
      customerId,
      requiredSkills: skillsData.length ? { create: skillsData } : undefined,
      attachments: data.attachments?.length
        ? {
            createMany: {
              data: data.attachments.map((a) => ({
                fileUrl: a.url,
                fileType: a.type,
              })),
            },
          }
        : undefined,
    },
    include: {
      requiredSkills: requiredSkillsInclude,
      attachments: true,
      customer: true,
    },
  });

  // fire-and-forget الـ notification — مش محتاج تنتظرها
  void NotificationService.create({
    userId: customerId,
    type: client.NotificationType.ORDER_CREATED,
    title: 'تم إنشاء أوردر جديد',
    message: `تم إنشاء أوردرك "${order.title}" بنجاح، انتظر العروض`,
    data: { orderId: order.id },
  });

  return order;
}

// ─── findOrderById ────────────────────────────────────────────────────────────
export async function findOrderById(orderId: number) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      requiredSkills: requiredSkillsInclude,
      acceptedProposal: { include: { worker: true } },
      attachments: true,
      customer: {
        include: {
          user: {
            select: { image: true, isOnline: true },
          },
        },
      },
      proposals: {
        include: { worker: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  // deletedAt check في الـ app layer بدل query ثانية
  if (!order || order.deletedAt !== null) return null;
  return order;
}

// ─── findCustomerOrders ───────────────────────────────────────────────────────
export async function findCustomerOrders(customerId: number) {
  return prisma.order.findMany({
    where: { customerId, deletedAt: null },
    include: {
      requiredSkills: requiredSkillsInclude,
      attachments: true,
      _count: { select: { proposals: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

// ─── findAllOrders ────────────────────────────────────────────────────────────
// إضافة pagination — ضروري لما الـ orders تكتر
export async function findAllOrders(page = 1, limit = 20) {
  return prisma.order.findMany({
    where: { status: 'OPEN', deletedAt: null },
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      requiredSkills: requiredSkillsInclude,
      customer: true,
      _count: { select: { proposals: true } },
    },
  });
}

// ─── updateOrder ──────────────────────────────────────────────────────────────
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
            data: data.attachments.map((a) => ({
              fileUrl: a.url,
              fileType: a.type,
            })),
          },
        },
      }),
    },
  });
}

// ─── deleteOrder ──────────────────────────────────────────────────────────────
export async function deleteOrder(orderId: number, customerId: number) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود بالفعل');
  if (order.customerId !== customerId) throw new Error('غير مصرح لك');
  if (order.status === 'IN_PROGRESS')
    throw new Error('لا يمكن حذف طلب قيد التنفيذ');

  return prisma.order.update({
    where: { id: orderId },
    data: { deletedAt: new Date(), status: 'CANCELLED' },
  });
}

// ─── toggleOrderStatus ────────────────────────────────────────────────────────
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

// ─── closeOrder ───────────────────────────────────────────────────────────────
export async function closeOrder(orderId: number, customerId: number) {
  const order = await findOrderById(orderId);

  if (!order) throw new Error('الطلب غير موجود');
  if (order.customerId !== customerId) throw new Error('Forbidden');

  return prisma.order.update({
    where: { id: orderId },
    data: { status: 'CLOSED' },
  });
}

// ─── findCustomerOrdersByStatus ───────────────────────────────────────────────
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
      requiredSkills: requiredSkillsInclude,
      attachments: true,
      delivery: true,
      payments: true,
      acceptedProposal: { include: { worker: true } },
      _count: { select: { proposals: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}
