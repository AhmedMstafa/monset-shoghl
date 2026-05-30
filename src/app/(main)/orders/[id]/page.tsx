import {
  Clock,
  Paperclip,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  ChevronLeft,
  ShieldCheck,
  UserCircle2,
  Wallet,
  MessageSquare,
  LogIn,
} from 'lucide-react';
import * as OrderService from '@/lib/services/order.service';
import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import Link from '@/components/link';
import dictionary from '@/dictionaries/ar.json';
import type { Order } from '@/types/orders';
import type { PublicOrderPageProps } from '@/types/page';

function timeAgo(dateStr: string | Date) {
  const t = dictionary.orderPage.time;
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return t.now;
  if (diffMins < 60) return `${t.before} ${diffMins} ${t.minute}`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${t.before} ${diffHours} ${t.hour}`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${t.before} ${diffDays} ${t.day}`;
  return `${t.before} ${Math.floor(diffDays / 30)} ${t.month}`;
}

export default async function PublicOrderPage({
  params,
}: PublicOrderPageProps) {
  const { id } = await params;
  const orderId = parseInt(id);
  const t = dictionary;

  const session = await auth();

  if (session?.user) {
    if (session.user.accountType === 'WORKER') {
      redirect(`/worker-dashboard/orders/${orderId}`);
    }
    if (session.user.accountType === 'CUSTOMER') {
      redirect(`/customer-dashboard/orders/${orderId}`);
    }
  }

  const order = await OrderService.findOrderById(orderId);
  if (!order) return notFound();

  const customer = order.customer;
  const proposalsCount = order.proposals?.length ?? 0;

  // جلب الحالة من الـ JSON
  const statusLabel =
    t.orderStatus[order.status as keyof typeof t.orderStatus] || order.status;

  const statusColor =
    order.status === 'OPEN'
      ? 'text-[#1ebba3]'
      : order.status === 'IN_PROGRESS'
        ? 'text-blue-500'
        : 'text-[#A0AEC0]';

  return (
    <div className="min-h-screen bg-[#F4F7F6] pb-16 pt-4 font-sans antialiased">
      <div className="container mx-auto px-4 max-w-[1100px]">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1 text-[11px] text-[#A0AEC0] mb-4 justify-start">
          <Link
            href="/orders"
            className="hover:text-[#1ebba3] transition-colors"
          >
            {t.header.requests}
          </Link>
          <ChevronLeft size={10} />
          {order.requiredSkills?.[0]?.skill?.name && (
            <>
              <span className="hover:text-[#1ebba3] transition-colors cursor-pointer">
                {order.requiredSkills[0].skill.name}
              </span>
              <ChevronLeft size={10} />
            </>
          )}
          <span className="text-[#718096] truncate max-w-[200px]">
            {order.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] p-5 text-right">
              <h3 className="font-bold text-[#4A5568] text-[13px] mb-4 border-b border-[#F7FAFC] pb-2">
                {t.orderPage.details}
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[12px]">
                  <span className={`font-bold ${statusColor}`}>
                    {statusLabel}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.orderPage.statusLabel}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {proposalsCount}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.orderPage.offersCount}
                  </span>
                </div>
                {order.budget && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#4A5568]">
                      {order.budget.toLocaleString('ar-SA')}{' '}
                      {t.ordersList.currency}
                    </span>
                    <span className="text-[#A0AEC0]">{t.orderPage.budget}</span>
                  </div>
                )}
                {order.expectedDuration && (
                  <div className="flex justify-between items-center text-[12px]">
                    <span className="font-bold text-[#4A5568]">
                      {t.durations[
                        order.expectedDuration as keyof typeof t.durations
                      ] ?? order.expectedDuration}
                    </span>
                    <span className="text-[#A0AEC0]">
                      {t.orderPage.duration}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center text-[12px]">
                  <span className="font-bold text-[#4A5568]">
                    {timeAgo(order.createdAt)}
                  </span>
                  <span className="text-[#A0AEC0]">
                    {t.orderPage.publishDate}
                  </span>
                </div>
              </div>

              {/* Social Links */}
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

            {/* Customer Info */}
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] p-5 text-right">
              <h3 className="font-bold text-[#4A5568] text-[13px] mb-4 border-b border-[#F7FAFC] pb-2">
                {t.orderPage.owner}
              </h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 text-right">
                  <p className="font-bold text-[#2D3748] text-[13px]">
                    {customer.firstName} {customer.lastName}
                  </p>
                  <div className="flex items-center gap-1 justify-end mt-1">
                    <span className="text-[10px] text-[#A0AEC0]">
                      {t.orderPage.verifiedCustomer}
                    </span>
                    <ShieldCheck size={12} className="text-[#1ebba3]" />
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#EDF2F7] bg-[#F7FAFC] flex items-center justify-center shrink-0">
                  {customer.user?.image ? (
                    <img
                      src={customer.user.image}
                      alt={customer.firstName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCircle2 size={28} className="text-[#CBD5E0]" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-5 text-right">
            <div className="bg-white rounded-md shadow-sm border border-[#EDF2F7] overflow-hidden">
              <div className="p-8">
                <h1 className="text-[16px] font-bold text-[#2D3748] mb-4">
                  {order.title}
                </h1>
                <p className="text-[#718096] leading-[1.9] text-[13px] mb-8 whitespace-pre-wrap">
                  {order.description}
                </p>

                {/* Skills */}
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

              {/* Attachments */}
              {order.attachments?.length > 0 && (
                <div className="bg-[#FBFDFD] px-8 py-5 border-t border-[#F7FAFC]">
                  <h4 className="text-[13px] font-bold mb-3 text-[#4A5568]">
                    {t.orderPage.attachments}
                  </h4>
                  <div className="space-y-2">
                    {order.attachments.map((file) => (
                      <a
                        key={file.id}
                        href={file.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 justify-end text-[#718096] hover:text-[#1ebba3] transition-colors"
                      >
                        <span className="text-[11px] underline">
                          {file.fileUrl.split('/').pop() ||
                            t.orderPage.attachment}
                        </span>
                        <Paperclip size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Auth CTA */}
            <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#1ebba3]/10 flex items-center justify-center">
                  <LogIn size={24} className="text-[#1ebba3]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#2D3748] text-[15px] mb-1">
                    {t.orderPage.addOfferNow}
                  </h3>
                  <p className="text-[#A0AEC0] text-[12px]">
                    {t.orderPage.loginToOffer}
                  </p>
                </div>
                <Link
                  href={`/login?redirect=/orders/${orderId}`}
                  className="bg-[#1ebba3] text-white px-8 py-2.5 rounded-md text-[13px] font-bold flex items-center gap-2 hover:bg-[#189e8a] transition-all"
                >
                  <LogIn size={15} />
                  {t.orderPage.loginBtn}
                </Link>
                <p className="text-[11px] text-[#A0AEC0]">
                  {t.orderPage.noAccount}{' '}
                  <Link
                    href="/register"
                    className="text-[#1ebba3] hover:underline font-medium"
                  >
                    {t.orderPage.registerNow}
                  </Link>
                </p>
              </div>
            </div>

            {/* Proposals Preview */}
            {proposalsCount > 0 && (
              <div className="bg-white rounded-md border border-[#EDF2F7] shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F7FAFC] flex items-center justify-between">
                  <span className="text-[12px] text-[#A0AEC0]">
                    {proposalsCount} {t.orderPage.proposal}
                  </span>
                  <h3 className="font-bold text-[#4A5568] text-[13px]">
                    {t.orderPage.proposals}
                  </h3>
                </div>
                <div className="px-6 py-8 text-center">
                  <MessageSquare
                    size={24}
                    className="text-[#CBD5E0] mx-auto mb-2"
                  />
                  <p className="text-[12px] text-[#A0AEC0]">
                    {t.orderPage.loginToSeeOffers}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
