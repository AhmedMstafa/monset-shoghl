import {
  Clock,
  Paperclip,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ChevronLeft,
  Star,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import * as OrderService from '@/lib/services/order.service';
import * as ProposalService from '@/lib/services/proposal.service';
import * as DeliveryService from '@/lib/services/delivery.service';
import { getPaymentByOrderId } from '@/lib/services/payment.service';
import { getReviewForOrder } from '@/lib/services/review.service';
import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from '@/components/link';
import OrderActions from '@/components/order-actions';
import ProposalActions from '@/components/proposal-actions';
import ReviewForm from '@/components/review-form';
import dictionary from '@/dictionaries/ar.json';
import type { Order, ProposalSummary } from '@/types/orders';
import type { CustomerOrderPageProps } from '@/types/page';

export default async function CustomerOrderPage({
  params,
  searchParams,
}: CustomerOrderPageProps) {
  const t = dictionary.orderPage;
  const tp = dictionary.proposals;

  const { id } = await params;
  const { payment } = await searchParams;
  const orderId = parseInt(id);
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    redirect('/login');
  }

  const customerId = parseInt(session.user.id);

  const [
    orderResponse,
    proposalsResponse,
    delivery,
    existingPayment,
    existingReview,
  ] = await Promise.all([
    OrderService.findOrderById(orderId),
    ProposalService.getOrderProposals(orderId),
    DeliveryService.getDeliveryByOrderId(orderId),
    getPaymentByOrderId(orderId),
    getReviewForOrder(orderId),
  ]);

  const order = orderResponse as Order | null;
  const proposals = proposalsResponse as ProposalSummary[];

  if (!order) return notFound();

  const isOwner = order.customerId === customerId;
  if (!isOwner) redirect('/customer-dashboard/orders');

  const alreadyPaid = existingPayment?.status === 'SUCCEEDED';

  const statusLabel =
    t.statuses[order.status as keyof typeof t.statuses] || t.statuses.CANCELLED;

  const statusColor =
    order.status === 'OPEN'
      ? 'text-[#1ebba3]'
      : order.status === 'IN_PROGRESS'
        ? 'text-blue-500'
        : 'text-[#A0AEC0]';

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-16 pt-4 font-sans antialiased">
      <div className="container mx-auto px-4 max-w-[1100px]">
        {payment === 'success' && (
          <div className="bg-green-50 border border-green-100 rounded-lg px-5 py-4 mb-5 flex items-center gap-3 justify-end">
            <p className="text-[13px] font-bold text-green-600">
              {t.paymentMessages.successMessage}
            </p>
            <ShieldCheck size={18} className="text-green-500 shrink-0" />
          </div>
        )}

        {payment === 'cancel' && (
          <div className="bg-orange-50 border border-orange-100 rounded-lg px-5 py-4 mb-5 flex items-center gap-3 justify-end">
            <p className="text-[13px] font-bold text-orange-500">
              {t.paymentMessages.cancelMessage}
            </p>
          </div>
        )}

        <nav className="flex items-center gap-1 text-[11px] text-[#A0AEC0] mb-4 justify-start">
          <Link
            href="/customer-dashboard/orders"
            className="hover:text-[#1ebba3] transition-colors"
          >
            {t.breadcrumb.orders}
          </Link>
          <ChevronLeft size={10} />
          <Link href="#" className="hover:text-[#1ebba3] transition-colors">
            {t.breadcrumb.programming}
          </Link>
          <ChevronLeft size={10} />
          <span className="text-[#718096]">{t.breadcrumb.webDesign}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] p-5 text-right">
              <h3 className="font-bold text-[#4A5568] text-[13px] mb-4 border-b border-[#F7FAFC] pb-2">
                {t.sidebar.detailsTitle}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[12px]">
                  <span className={`font-bold ${statusColor}`}>
                    {statusLabel}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.sidebar.statusLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {proposals.length}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.sidebar.proposalsCount}
                  </span>
                </div>
                {order.budget && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#4A5568]">
                      {order.budget} {t.sidebar.currency}
                    </span>
                    <span className="text-[#A0AEC0]">
                      {t.sidebar.budgetLabel}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {t.sidebar.locationValue}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.sidebar.locationLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {t.sidebar.timeAgo}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.sidebar.publishDateLabel}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 mt-8 pt-4 border-t border-[#F7FAFC]">
                {[Facebook, Twitter, Linkedin, Share2].map((Icon, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded border border-[#E2E8F0] flex items-center justify-center text-[#A0AEC0] hover:text-[#1ebba3] hover:border-[#1ebba3] transition-colors cursor-pointer"
                  >
                    <Icon size={14} />
                  </div>
                ))}
              </div>
            </div>

            <OrderActions
              orderId={order.id}
              customerId={order.customerId}
              status={order.status}
              initialData={{
                title: order.title,
                description: order.description,
                budget: order.budget ?? 0,
              }}
            />

            {order.status === 'IN_PROGRESS' && delivery && !alreadyPaid && (
              <Link
                href={`/customer-dashboard/orders/${order.id}/payment`}
                className="block w-full bg-[#1ebba3] text-white text-center font-bold text-[13px] py-3 rounded-lg hover:bg-[#19a08c] transition-colors"
              >
                {t.payNowButton}
              </Link>
            )}

            {alreadyPaid && (
              <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3 text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <ShieldCheck size={14} className="text-green-500" />
                  <span className="text-[12px] font-bold text-green-600">
                    تم الدفع بنجاح
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-9 space-y-5 text-right">
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] overflow-hidden">
              <div className="p-8">
                <h1 className="text-[16px] font-bold text-[#2D3748] mb-4">
                  {order.title}
                </h1>
                <p className="text-[#718096] leading-[1.9] text-[13px] mb-8 whitespace-pre-wrap">
                  {order.description}
                </p>
                {order.requiredSkills && order.requiredSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4 justify-end">
                    {order.requiredSkills.map((skillItem) => (
                      <span
                        key={skillItem.id}
                        className="text-[#A0AEC0] text-[12px] hover:text-[#1ebba3] cursor-pointer transition-colors"
                      >
                        {skillItem.skill?.name ?? skillItem.subSkill?.name} ,
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {order.attachments && order.attachments.length > 0 && (
                <div className="bg-[#FBFDFD] px-8 py-5 border-t border-[#F7FAFC]">
                  <h4 className="text-[13px] font-bold mb-3 text-[#4A5568]">
                    {t.content.attachmentsTitle}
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
                            t.content.defaultFileName}
                        </span>
                        <Paperclip size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {delivery && (
              <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm overflow-hidden">
                <div className="px-8 py-5 border-b border-[#F7FAFC] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#1ebba3]" />
                    <span className="text-[11px] text-[#1ebba3] font-bold">
                      تم التسليم
                    </span>
                  </div>
                  <h3 className="text-[14px] font-bold text-[#2D3748]">
                    {t.deliveryTitle}
                  </h3>
                </div>
                <div className="p-8">
                  <p className="text-[#718096] leading-[1.9] text-[13px] whitespace-pre-wrap mb-6">
                    {delivery.details}
                  </p>
                  {Array.isArray(delivery.attachments) &&
                    delivery.attachments.length > 0 && (
                      <div className="space-y-2 border-t border-[#F7FAFC] pt-4">
                        <h4 className="text-[12px] font-bold text-[#4A5568] mb-3 text-right">
                          الملفات المرفقة
                        </h4>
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
                                {att.url.split('/').pop() || t.fileFallbackName}
                              </span>
                              <Paperclip size={13} />
                            </a>
                          ),
                        )}
                      </div>
                    )}
                </div>
              </div>
            )}

            {order.status === 'CLOSED' &&
              alreadyPaid &&
              !existingReview &&
              order.acceptedProposal && (
                <ReviewForm
                  orderId={order.id}
                  workerName={`${order.acceptedProposal.worker.firstName} ${order.acceptedProposal.worker.lastName}`}
                />
              )}

            {existingReview && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-5 text-right">
                <div className="flex items-center gap-2 justify-end mb-2">
                  <p className="text-[13px] font-bold text-amber-600">
                    {t.reviewCardTitle}
                  </p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < existingReview.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200 fill-slate-200'
                        }
                      />
                    ))}
                  </div>
                </div>
                {existingReview.comment && (
                  <p className="text-[12px] text-[#718096]">
                    {existingReview.comment}
                  </p>
                )}
              </div>
            )}

            <div className="mt-2">
              <h3 className="text-[14px] font-bold text-[#2D3748] mb-4">
                {t.content.proposalsTitle}
              </h3>
              {proposals.length === 0 ? (
                <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm p-8 text-center text-[#A0AEC0] text-[13px]">
                  {t.content.noProposals}
                </div>
              ) : (
                <div className="space-y-4">
                  {proposals.map((bid) => (
                    <div
                      key={bid.id}
                      className={`bg-white rounded-md border shadow-sm p-6 transition-all ${bid.status === 'ACCEPTED' ? 'border-[#1ebba3]/40' : 'border-[#EDF2F7]'}`}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-[#F6AD55] text-[11px] font-bold">
                            <span>
                              {bid.worker.ratingQuality?.toFixed(1) || '0.0'}(
                              {bid.worker.completedJobs || 0})
                            </span>
                            <Star size={12} fill="currentColor" />
                          </div>
                          <ShieldCheck size={16} className="text-[#1ebba3]" />
                        </div>
                        <div className="flex gap-3 items-center">
                          <div className="text-right">
                            <h4 className="font-bold text-[#2D3748] text-[13px]">
                              {bid.worker.firstName} {bid.worker.lastName}
                            </h4>
                            <span className="text-[11px] text-[#A0AEC0]">
                              {bid.worker.jobTitle || tp.freelancer}
                            </span>
                          </div>
                          <div className="w-11 h-11 rounded-full overflow-hidden border border-[#EDF2F7] bg-[#F7FAFC] flex items-center justify-center shrink-0">
                            {bid.worker.user?.image ? (
                              <img
                                src={bid.worker.user.image}
                                alt="avatar"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-[#A0AEC0] text-[15px] font-bold">
                                {bid.worker.firstName?.[0]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex border border-[#EDF2F7] rounded-md overflow-hidden mb-6">
                        <div className="flex-1 p-3 bg-[#FBFDFD] border-l border-[#EDF2F7] text-center">
                          <p className="text-[10px] text-[#A0AEC0] mb-1">
                            {tp.durationLabel}
                          </p>
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-[13px] font-bold text-[#4A5568]">
                              {bid.duration} {tp.durationValue}
                            </span>
                            <Clock size={14} className="text-[#1ebba3]" />
                          </div>
                        </div>
                        <div className="flex-1 p-3 bg-[#FBFDFD] text-center">
                          <p className="text-[10px] text-[#A0AEC0] mb-1">
                            {tp.priceLabel}
                          </p>
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-[13px] font-bold text-[#1ebba3]">
                              {bid.price} {tp.currency}
                            </span>
                            <Globe size={14} className="text-[#1ebba3]" />
                          </div>
                        </div>
                      </div>

                      {bid.status === 'PENDING' &&
                        (order.status === 'OPEN' ||
                          order.status === 'PAUSED') && (
                          <ProposalActions
                            proposalId={bid.id}
                            orderId={order.id}
                            customerId={order.customerId}
                          />
                        )}

                      {bid.status !== 'PENDING' && (
                        <div
                          className={`text-center py-2 rounded-md text-[12px] font-bold mb-6 ${
                            bid.status === 'ACCEPTED'
                              ? 'bg-green-50 text-green-600'
                              : bid.status === 'REJECTED'
                                ? 'bg-red-50 text-red-500'
                                : 'bg-gray-50 text-[#A0AEC0]'
                          }`}
                        >
                          {bid.status === 'ACCEPTED'
                            ? tp.accepted
                            : bid.status === 'REJECTED'
                              ? tp.rejected
                              : tp.cancelled}
                        </div>
                      )}

                      <p className="text-[12px] text-[#718096] leading-relaxed mb-4">
                        {bid.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-[#F7FAFC] pt-4">
                        <button className="text-[11px] text-[#1ebba3] font-bold hover:underline transition-all">
                          {tp.writeInquiry}
                        </button>
                        <div className="flex items-center gap-2 text-[#A0AEC0] text-[10px]">
                          <span>{tp.timeAgo}</span>
                          <Clock size={12} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
