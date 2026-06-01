import EditOrderForm from '@/components/profile/edit-order-form';
import { getAllLookupsAction } from '@/lib/actions/lookup';
import { getCustomerOrdersByStatusAction } from '@/lib/actions/order';
import { redirect, notFound } from 'next/navigation';
import dictionary from '@/dictionaries/ar.json';
import type { EditOrderPageProps } from '@/types/page';

export default async function EditOrderPage({ params }: EditOrderPageProps) {
  const t = dictionary.editOrderPage;
  const { id } = await params;
  const orderId = parseInt(id);
  if (isNaN(orderId)) notFound();

  const [lookupsResult, openOrdersResult] = await Promise.all([
    getAllLookupsAction(),
    getCustomerOrdersByStatusAction('OPEN'),
  ]);

  if (!lookupsResult.success) redirect('/customer-dashboard/requests');

  const orders = openOrdersResult.success ? (openOrdersResult.data ?? []) : [];
  const order = orders.find((o: { id: number }) => o.id === orderId);

  if (!order) notFound();

  const availableSkills = lookupsResult.data?.skills ?? [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">
      <div>
        <h2 className="text-xl font-bold text-[#003a56]">{t.title}</h2>
        <p className="text-sm text-slate-400 mt-1">{t.description}</p>
      </div>
      <EditOrderForm order={order} availableSkills={availableSkills} />
    </div>
  );
}
