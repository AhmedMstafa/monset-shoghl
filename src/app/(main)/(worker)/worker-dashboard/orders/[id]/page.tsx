import {
  Paperclip,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ChevronLeft,
  UserCircle2,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';
import * as OrderService from '@/lib/services/order.service';
import * as ProposalService from '@/lib/services/proposal.service';
import * as DeliveryService from '@/lib/services/delivery.service';
import { getPaymentByOrderId } from '@/lib/services/payment.service';
import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from '@/components/link';
import WorkerProposalForm from '@/components/worker-proposal-form';
import { DeliveryForm } from '@/components/delivery-form';
import dictionary from '@/dictionaries/ar.json';
import type { Order, ProposalSummary } from '@/types/orders';
import type { WorkerOrderPageProps } from '@/types/page';
import { ProposalStatus } from '../../../../../../../generated/prisma/client';

export default async function WorkerOrderPage({
  params,
}: WorkerOrderPageProps) {
  const t = dictionary.workerOrderPage;
  const paymentT = dictionary.paymentPage;
  const { id } = await params;
  const orderId = parseInt(id);

  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    redirect('/login');
  }

  const workerId = parseInt(session.user.id);

  const [orderResponse, allProposalsResponse, delivery, payment] =
    await Promise.all([
      OrderService.findOrderById(orderId),
      ProposalService.getOrderProposals(orderId),
      DeliveryService.getDeliveryByOrderId(orderId),
      getPaymentByOrderId(orderId),
    ]);

  const order = orderResponse as Order | null;
  const allProposals = allProposalsResponse as ProposalSummary[];

  if (!order) return notFound();

  const myProposal = allProposals.find((p) => p.workerId === workerId) ?? null;

  const proposalsCount = allProposals.length;

  const statusLabel =
    t.statuses[order.status as keyof typeof t.statuses] || t.statuses.CANCELLED;

  const statusColor =
    order.status === 'OPEN'
      ? 'text-[#1ebba3]'
      : order.status === 'IN_PROGRESS'
        ? 'text-blue-500'
        : 'text-[#A0AEC0]';
  if (!order.customer) return notFound();

  const customer = order.customer;
  const isAcceptedWorker = order.acceptedProposal?.workerId === workerId;
  const alreadyPaid = payment?.status === 'SUCCEEDED';

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-16 pt-4 font-sans antialiased">
      <div className="container mx-auto px-4 max-w-[1100px]">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1 text-[11px] text-[#A0AEC0] mb-4 justify-start">
          <Link
            href="/worker-dashboard/orders"
            className="hover:text-[#1ebba3] transition-colors"
          >
            {t.breadcrumbs.ads}
          </Link>
          <ChevronLeft size={10} />
          <Link href="#" className="hover:text-[#1ebba3] transition-colors">
            {t.breadcrumbs.programming}
          </Link>
          <ChevronLeft size={10} />
          <span className="text-[#718096]">{t.breadcrumbs.webDesign}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* الشريط الجانبي */}
          <div className="lg:col-span-3 space-y-4">
            {/* بطاقة التفاصيل */}
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] p-5 text-right">
              <h3 className="font-bold text-[#4A5568] text-[13px] mb-4 border-b border-[#F7FAFC] pb-2">
                {t.detailsCard.title}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[12px]">
                  <span className={`font-bold ${statusColor}`}>
                    {statusLabel}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.detailsCard.statusLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {proposalsCount}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.detailsCard.proposalsCount}
                  </span>
                </div>
                {order.budget && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#4A5568]">
                      {order.budget} {t.detailsCard.currency}
                    </span>
                    <span className="text-[#A0AEC0]">
                      {t.detailsCard.budget}
                    </span>
                  </div>
                )}
                {order.expectedDuration && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#4A5568]">
                      {order.expectedDuration}
                    </span>
                    <span className="text-[#A0AEC0]">
                      {t.detailsCard.expectedDuration}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {t.detailsCard.locationValue}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.detailsCard.locationLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {t.detailsCard.publishDateValue}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.detailsCard.publishDateLabel}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 mt-8 pt-4 border-t border-[#F7FAFC]">
                {[
                  { Icon: Facebook },
                  { Icon: Twitter },
                  { Icon: Linkedin },
                  { Icon: Share2 },
                ].map(({ Icon }, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded border border-[#E2E8F0] flex items-center justify-center text-[#A0AEC0] hover:text-[#1ebba3] hover:border-[#1ebba3] transition-colors cursor-pointer"
                  >
                    <Icon size={14} />
                  </div>
                ))}
              </div>
            </div>

            {/* بطاقة صاحب الطلب */}
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] p-5 text-right">
              <h3 className="font-bold text-[#4A5568] text-[13px] mb-4 border-b border-[#F7FAFC] pb-2">
                {t.customerCard.title}
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 text-right">
                  <p className="font-bold text-[#2D3748] text-[13px]">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <div className="flex items-center gap-1 justify-end mt-1">
                    <span className="text-[10px] text-[#A0AEC0]">
                      {t.customerCard.verified}
                    </span>
                    <ShieldCheck size={12} className="text-[#1ebba3]" />
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#EDF2F7] bg-[#F7FAFC] flex items-center justify-center shrink-0">
                  {customer.user?.image ? (
                    <img
                      src={customer.user.image}
                      alt={`${customer.firstName} ${customer.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCircle2 size={28} className="text-[#CBD5E0]" />
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {customer.completionRate
                      ? `${customer.completionRate}%`
                      : '—'}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.customerCard.completionRate}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {customer.country || t.customerCard.defaultCountry}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.customerCard.countryLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* حالة الدفع للوركر المقبول */}
            {isAcceptedWorker && (
              <>
                {alreadyPaid ? (
                  <div className="bg-green-50 border border-green-100 rounded-lg p-4 text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <p className="text-[13px] font-bold text-green-600">
                        {t.paymentConfirmedTitle}
                      </p>
                      <ShieldCheck size={16} className="text-green-500" />
                    </div>
                    <p className="text-[11px] text-[#718096]">
                      {t.paymentConfirmedMessage}
                    </p>
                    {payment?.workerAmount && (
                      <div className="mt-3 pt-3 border-t border-green-100 flex justify-between items-center text-[12px]">
                        <span className="font-bold text-green-600">
                          {payment.workerAmount.toFixed(2)} $
                        </span>
                        <span className="text-[#A0AEC0]">
                          مبلغك بعد العمولة
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  delivery && (
                    <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 text-right">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <p className="text-[12px] font-bold text-orange-500">
                          {t.awaitingPaymentTitle}
                        </p>
                        <CreditCard size={14} className="text-orange-400" />
                      </div>
                      <p className="text-[11px] text-[#718096]">
                        {t.awaitingPaymentMessage}
                      </p>
                    </div>
                  )
                )}
              </>
            )}
          </div>

          {/* المحتوى الرئيسي */}
          <div className="lg:col-span-9 space-y-5 text-right">
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] overflow-hidden">
              <div className="p-8">
                <h1 className="text-[16px] font-bold text-[#2D3748] mb-4">
                  {order.title}
                </h1>
                <p className="text-[#718096] leading-[1.9] text-[13px] mb-8 whitespace-pre-wrap">
                  {order.description}
                </p>
                {order.requiredSkills?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4 justify-end">
                    {order.requiredSkills.map((skillItem) => (
                      <span
                        key={skillItem.id}
                        className="text-[#A0AEC0] text-[12px] hover:text-[#1ebba3] cursor-pointer transition-colors"
                      >
                        {skillItem.subSkill?.name ?? skillItem.skill?.name} ,
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {order.attachments?.length > 0 && (
                <div className="bg-[#FBFDFD] px-8 py-5 border-t border-[#F7FAFC]">
                  <h4 className="text-[13px] font-bold mb-3 text-[#4A5568]">
                    {t.projectCard.attachments}
                  </h4>
                  <div className="space-y-2">
                    {order.attachments.map((file) => (
                      <a
                        key={file.id}
                        href={file.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 justify-end text-[#718096] hover:text-[#1ebba3] cursor-pointer transition-colors"
                      >
                        <span className="text-[11px] underline">
                          {file.fileUrl.split('/').pop() ||
                            t.projectCard.fallbackFileName}
                        </span>
                        <Paperclip size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* فورم الـ proposal */}
            {order.status === 'OPEN' && (
              <WorkerProposalForm
                orderId={order.id}
                workerId={workerId}
                orderStatus={order.status}
                existingProposal={
                  myProposal
                    ? {
                        id: myProposal.id,
                        price: myProposal.price,
                        duration: myProposal.duration,
                        description: myProposal.description,
                        status: myProposal.status as ProposalStatus,
                      }
                    : null
                }
              />
            )}

            {/* فورم التسليم */}
            {order.status === 'IN_PROGRESS' &&
              isAcceptedWorker &&
              !delivery && (
                <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm overflow-hidden">
                  <div className="px-8 py-5 border-b border-[#F7FAFC] text-right">
                    <h3 className="text-[14px] font-bold text-[#2D3748]">
                      {t.deliveryFormTitle}
                    </h3>
                    <p className="text-[11px] text-[#A0AEC0] mt-1">
                      {t.deliveryFormHint}
                    </p>
                  </div>
                  <DeliveryForm orderId={order.id} />
                </div>
              )}

            {/* عرض التسليم بعد الإرسال */}
            {delivery && (
              <div
                className={`rounded-md p-6 text-right border ${
                  alreadyPaid
                    ? 'bg-green-50 border-green-100'
                    : 'bg-orange-50 border-orange-100'
                }`}
              >
                <div className="flex items-center gap-2 justify-end mb-3">
                  <p
                    className={`text-[13px] font-bold ${alreadyPaid ? 'text-green-600' : 'text-orange-500'}`}
                  >
                    {alreadyPaid
                      ? t.deliveryConfirmedLabel
                      : t.deliveryPendingLabel}
                  </p>
                  <ShieldCheck
                    size={16}
                    className={
                      alreadyPaid ? 'text-green-500' : 'text-orange-400'
                    }
                  />
                </div>
                <p className="text-[12px] text-[#718096] leading-relaxed">
                  {delivery.details}
                </p>
                {Array.isArray(delivery.attachments) &&
                  delivery.attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {(delivery.attachments as { url: string }[]).map(
                        (att, i) => (
                          <a
                            key={i}
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 justify-end text-[#718096] hover:text-[#1ebba3] transition-colors"
                          >
                            <span className="text-[11px] underline">
                              {att.url.split('/').pop() ||
                                t.projectCard.fallbackFileName}
                            </span>
                            <Paperclip size={13} />
                          </a>
                        ),
                      )}
                    </div>
                  )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
