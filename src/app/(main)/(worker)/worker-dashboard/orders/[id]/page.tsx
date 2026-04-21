import {
  Paperclip,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ChevronLeft,
  UserCircle2,
  ShieldCheck,
} from 'lucide-react';
import * as OrderService from '@/lib/services/order.service';
import * as ProposalService from '@/lib/services/proposal.service';
import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import WorkerProposalForm from '@/components/worker-proposal-form';
import dictionary from '@/dictionaries/ar.json';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function WorkerOrderPage({ params }: Props) {
  const t = dictionary.workerOrderPage;
  const { id } = await params;
  const orderId = parseInt(id);

  const session = await auth();

  // لو مش logged in أو مش worker،
  if (!session?.user || session.user.accountType !== 'WORKER') {
    redirect('/login');
  }

  const workerId = parseInt(session.user.id);

  const [order, allProposals] = await Promise.all([
    OrderService.findOrderById(orderId),
    ProposalService.getOrderProposals(orderId),
  ]);

  if (!order) return notFound();

  const myProposal =
    allProposals.find((p: any) => p.workerId === workerId) ?? null;

  const proposalsCount = allProposals.length;

  // جلب المسمى من القاموس بناءً على حالة الأوردر
  const statusLabel =
    t.statuses[order.status as keyof typeof t.statuses] || t.statuses.CANCELLED;

  const statusColor =
    order.status === 'OPEN'
      ? 'text-[#1ebba3]'
      : order.status === 'IN_PROGRESS'
        ? 'text-blue-500'
        : 'text-[#A0AEC0]';

  const customer = order.customer;

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-16 pt-4 font-sans antialiased">
      <div className="container mx-auto px-4 max-w-[1100px]">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1 text-[11px] text-[#A0AEC0] mb-4 justify-start">
          <Link
            href="/customer-dashboard/orders"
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
          {/* الشريط الجانبي - يمين */}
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

              {/* التواصل */}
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

                {/* المهارات */}
                {order.requiredSkills?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4 justify-end">
                    {order.requiredSkills.map((skillItem: any) => (
                      <span
                        key={skillItem.id}
                        className="text-[#A0AEC0] text-[12px] hover:text-[#1ebba3] cursor-pointer transition-colors"
                      >
                        {skillItem.skill?.name} ,
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* الملفات المرفقة */}
              {order.attachments?.length > 0 && (
                <div className="bg-[#FBFDFD] px-8 py-5 border-t border-[#F7FAFC]">
                  <h4 className="text-[13px] font-bold mb-3 text-[#4A5568]">
                    {t.projectCard.attachments}
                  </h4>
                  <div className="space-y-2">
                    {order.attachments.map((file: any) => (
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

            {/* قسم العرض - فورم أو عرض الوركر الحالي */}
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
                      status: myProposal.status,
                    }
                  : null
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
