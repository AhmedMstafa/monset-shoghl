import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import * as OrderService from '@/lib/services/order.service';
import { getPaymentByOrderId } from '@/lib/services/payment.service';
import { initiatePaymentAction } from '@/lib/actions/payment';
import {
  ChevronLeft,
  ShieldCheck,
  CreditCard,
  Lock,
  Clock,
} from 'lucide-react';
import Link from 'next/link';
import dictionary from '@/dictionaries/ar.json';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string }>;
};

export default async function OrderPaymentPage({
  params,
  searchParams,
}: Props) {
  const { id } = await params;
  const { payment } = await searchParams;
  const orderId = parseInt(id);

  const session = await auth();
  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    redirect('/login');
  }

  const customerId = parseInt(session.user.id);

  const [order, existingPayment] = await Promise.all([
    OrderService.findOrderById(orderId),
    getPaymentByOrderId(orderId),
  ]);

  if (!order) return notFound();
  if (order.customerId !== customerId) redirect('/customer-dashboard/orders');
  if (order.acceptedProposalId === null)
    redirect(`/customer-dashboard/orders/${orderId}`);

  const acceptedProposal = order.acceptedProposal;
  const alreadyPaid = existingPayment?.status === 'SUCCEEDED';

  const commissionRate = 0.1;
  const budget = order.budget ?? acceptedProposal?.price ?? 0;
  const platformFee = budget * commissionRate;

  const t = dictionary.paymentPage;

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-16 pt-6 font-sans antialiased">
      <div className="container mx-auto px-4 max-w-[700px]">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-[11px] text-[#A0AEC0] mb-6 justify-start">
          <Link
            href="/customer-dashboard/orders"
            className="hover:text-[#1ebba3] transition-colors"
          >
            {t.breadcrumbs.orders}
          </Link>
          <ChevronLeft size={10} />
          <Link
            href={`/customer-dashboard/orders/${orderId}`}
            className="hover:text-[#1ebba3] transition-colors"
          >
            {order.title}
          </Link>
          <ChevronLeft size={10} />
          <span className="text-[#718096]">{t.breadcrumbs.webDesign}</span>
        </nav>

        {/* Success State */}
        {(payment === 'success' || alreadyPaid) && (
          <div className="bg-white rounded-xl border border-green-100 shadow-sm p-8 text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={32} className="text-green-500" />
            </div>
            <h2 className="text-[16px] font-bold text-[#2D3748] mb-2">
              {t.successTitle}
            </h2>
            <p className="text-[13px] text-[#718096] mb-6">
              {t.successMessage}
            </p>
            <Link
              href={`/customer-dashboard/orders/${orderId}`}
              className="inline-block bg-[#1ebba3] text-white text-[13px] font-bold px-6 py-2.5 rounded-md hover:bg-[#19a08c] transition-colors"
            >
              {t.viewOrder}
            </Link>
          </div>
        )}

        {/* Cancel State */}
        {payment === 'cancel' && !alreadyPaid && (
          <div className="bg-white rounded-xl border border-orange-100 shadow-sm p-6 text-center mb-6">
            <p className="text-[13px] text-orange-500 font-bold">
              {t.cancelMessage}
            </p>
          </div>
        )}

        {/* Payment Card */}
        {!alreadyPaid && payment !== 'success' && (
          <div className="bg-white rounded-xl border border-[#EDF2F7] shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-l from-[#1ebba3]/10 to-transparent px-6 py-5 border-b border-[#EDF2F7]">
              <div className="flex items-center gap-2 justify-end">
                <div className="text-right">
                  <h1 className="text-[15px] font-bold text-[#2D3748]">
                    {t.headerTitle}
                  </h1>
                  <p className="text-[11px] text-[#A0AEC0] mt-0.5">
                    {t.headerSubtitle}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#1ebba3]/10 flex items-center justify-center shrink-0">
                  <CreditCard size={20} className="text-[#1ebba3]" />
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Order Summary */}
              <div className="bg-[#FBFDFD] rounded-lg border border-[#EDF2F7] p-4 text-right space-y-3">
                <h3 className="text-[12px] font-bold text-[#4A5568] mb-3">
                  {t.orderSummaryTitle}
                </h3>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#2D3748] truncate max-w-[60%]">
                    {order.title}
                  </span>
                  <span className="text-[#A0AEC0]">{t.orderNameLabel}</span>
                </div>
                {acceptedProposal && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#2D3748]">
                      {acceptedProposal.worker?.firstName}{' '}
                      {acceptedProposal.worker?.lastName}
                    </span>
                    <span className="text-[#A0AEC0]">{t.freelancerLabel}</span>
                  </div>
                )}
                {acceptedProposal && (
                  <div className="flex justify-between items-center text-[12px]">
                    <div className="flex items-center gap-1 font-bold text-[#2D3748]">
                      <Clock size={11} className="text-[#A0AEC0]" />
                      <span>{acceptedProposal.duration}</span>
                    </div>
                    <span className="text-[#A0AEC0]">
                      {t.deliveryDurationLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="rounded-lg border border-[#EDF2F7] overflow-hidden text-right">
                <div className="px-4 py-3 flex justify-between items-center text-[12px] border-b border-[#F7FAFC]">
                  <span className="text-[#4A5568]">{budget.toFixed(2)} $</span>
                  <span className="text-[#A0AEC0]">{t.orderValueLabel}</span>
                </div>
                <div className="px-4 py-3 flex justify-between items-center text-[12px] border-b border-[#F7FAFC] bg-[#FBFDFD]">
                  <span className="text-[#4A5568]">
                    {platformFee.toFixed(2)} ${' '}
                    <span className="text-[#A0AEC0] font-normal">(10%)</span>
                  </span>
                  <span className="text-[#A0AEC0]">{t.platformFeeLabel}</span>
                </div>
                <div className="px-4 py-3 flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#1ebba3] text-[14px]">
                    {budget.toFixed(2)} $
                  </span>
                  <span className="font-bold text-[#4A5568]">
                    {t.totalPaidLabel}
                  </span>
                </div>
              </div>

              {/* Security Note */}
              <div className="flex items-center gap-2 justify-end text-[11px] text-[#A0AEC0]">
                <span>{t.paymentSecureNote}</span>
                <Lock size={12} className="text-[#1ebba3]" />
              </div>

              {/* CTA */}
              <form
                action={async () => {
                  'use server';
                  await initiatePaymentAction(orderId);
                }}
              >
                <button
                  type="submit"
                  className="w-full bg-[#1ebba3] hover:bg-[#19a08c] active:scale-[0.99] transition-all text-white font-bold text-[14px] py-3.5 rounded-lg flex items-center justify-center gap-2"
                >
                  <CreditCard size={16} />
                  {t.payNowButton}
                </button>
              </form>

              <p className="text-center text-[10px] text-[#A0AEC0]">
                {t.paymentFooter}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
