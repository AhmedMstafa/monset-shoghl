import { getPublicOrdersAction } from '@/lib/actions/order';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import OrdersClient from '../../../components/order-client';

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

  const orders =
    response.success && response.data
      ? response.data.map((order: any) => ({
          ...order,
          createdAt:
            order.createdAt instanceof Date
              ? order.createdAt.toISOString()
              : order.createdAt,
          updatedAt:
            order.updatedAt instanceof Date
              ? order.updatedAt.toISOString()
              : order.updatedAt,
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
