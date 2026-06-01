import { getPublicOrdersAction } from '@/lib/actions/order';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import OrdersClient from '../../../components/order-client';
import type { Order } from '@/types/orders';

async function getSkills() {
  return prisma.skill.findMany({
    include: { subSkills: true },
    orderBy: { name: 'asc' },
  });
}

export default async function OrdersPage() {
  const session = await auth();

  const [response, skills] = await Promise.all([
    getPublicOrdersAction(),
    getSkills(),
  ]);

  const orders: Order[] =
    response.success && response.data
      ? (response.data as Order[]).map((order) => ({
          ...order,
          createdAt:
            typeof order.createdAt === 'string'
              ? order.createdAt
              : (order.createdAt as any)?.toISOString?.() ||
                new Date(order.createdAt as any).toISOString(),
          updatedAt:
            typeof order.updatedAt === 'string'
              ? order.updatedAt
              : (order.updatedAt as any)?.toISOString?.() ||
                new Date(order.updatedAt as any).toISOString(),
        }))
      : [];

  return (
    <OrdersClient
      orders={orders}
      availableSkills={skills}
      currentUserId={session?.user?.id ?? null}
      accountType={
        (session?.user?.accountType as 'CUSTOMER' | 'WORKER') ?? null
      }
    />
  );
}
