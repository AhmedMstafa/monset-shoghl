import { getCustomerOrdersByStatusAction } from '@/lib/actions/order';
import CustomerOrdersTabs from '@/components/profile/customer-orders-tabs';

export default async function CustomerOrdersPage() {
  const [inProgress, open, closed] = await Promise.all([
    getCustomerOrdersByStatusAction('IN_PROGRESS'),
    getCustomerOrdersByStatusAction('OPEN'),
    getCustomerOrdersByStatusAction('CLOSED'),
  ]);

  const orders = {
    inProgress: inProgress.success ? (inProgress.data ?? []) : [],
    open: open.success ? (open.data ?? []) : [],
    closed: closed.success ? (closed.data ?? []) : [],
  };

  return <CustomerOrdersTabs orders={orders} />;
}
