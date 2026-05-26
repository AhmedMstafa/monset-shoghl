import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getWalletByWorkerId } from '@/lib/services/wallet.service';
import {
  Wallet,
  ArrowDownLeft,
  Clock,
  TrendingUp,
  PackageCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import dictionary from '@/dictionaries/ar.json';

function timeAgo(date: Date | string) {
  const diffMs = Date.now() - new Date(date).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'الآن';
  if (diffMins < 60) return `قبل ${diffMins} دقيقة`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `قبل ${diffHours} ساعة`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `قبل ${diffDays} يوم`;
  return `قبل ${Math.floor(diffDays / 30)} شهر`;
}

export default async function WorkerWalletPage() {
  const t = dictionary.workerWalletPage;

  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER') {
    redirect('/login');
  }

  const workerId = parseInt(session.user.id);
  const wallet = await getWalletByWorkerId(workerId);

  const balance = wallet?.balance ?? 0;
  const transactions = wallet?.transactions ?? [];
  const totalEarned = transactions
    .filter((t) => t.type === 'CREDIT')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-5 animate-in fade-in duration-300" dir="rtl">
      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* الرصيد الحالي */}
        <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
          <div className="p-6 bg-gradient-to-bl from-[#00b2a9]/10 to-white">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#00b2a9]/15 flex items-center justify-center">
                <Wallet size={20} className="text-[#00b2a9]" />
              </div>
              <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                الرصيد الحالي
              </span>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {balance.toFixed(2)}
              <span className="text-base font-normal text-slate-400 mr-1">
                $
              </span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {t.availableForWithdrawal}
            </p>
          </div>
        </Card>

        {/* إجمالي المكتسب */}
        <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
          <div className="p-6 bg-gradient-to-bl from-green-50 to-white">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <TrendingUp size={20} className="text-green-600" />
              </div>
              <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                إجمالي المكتسب
              </span>
            </div>
            <p className="text-3xl font-bold text-slate-800">
              {totalEarned.toFixed(2)}
              <span className="text-base font-normal text-slate-400 mr-1">
                $
              </span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              من {transactions.filter((t) => t.type === 'CREDIT').length} معاملة
            </p>
          </div>
        </Card>
      </div>

      {/* سجل المعاملات */}
      <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {transactions.length} {t.transactionFallback}
          </span>
          <h3 className="font-bold text-slate-700 text-sm">
            {t.transactionsTitle}
          </h3>
        </div>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
              <Wallet size={24} className="text-slate-300" />
            </div>
            <p className="text-sm">{t.noTransactions}</p>
            <p className="text-xs text-slate-300">{t.transactionsHint}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50/50 transition-colors"
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    tx.type === 'CREDIT' ? 'bg-green-100' : 'bg-red-100'
                  }`}
                >
                  {tx.type === 'CREDIT' ? (
                    <ArrowDownLeft size={18} className="text-green-600" />
                  ) : (
                    <ArrowDownLeft
                      size={18}
                      className="text-red-500 rotate-180"
                    />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 text-right">
                  <p className="text-sm font-semibold text-slate-700 truncate">
                    {tx.description ?? 'معاملة'}
                  </p>
                  <div className="flex items-center gap-1.5 justify-end mt-0.5">
                    {tx.orderId && (
                      <>
                        <PackageCheck size={11} className="text-slate-300" />
                        <span className="text-xs text-slate-400">
                          {t.orderLabel} #{tx.orderId}
                        </span>
                        <span className="text-slate-200">·</span>
                      </>
                    )}
                    <Clock size={11} className="text-slate-300" />
                    <span className="text-xs text-slate-400">
                      {timeAgo(tx.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div className="text-left shrink-0">
                  <p
                    className={`text-sm font-bold ${
                      tx.type === 'CREDIT' ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {tx.type === 'CREDIT' ? '+' : '-'}
                    {tx.amount.toFixed(2)} $
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
