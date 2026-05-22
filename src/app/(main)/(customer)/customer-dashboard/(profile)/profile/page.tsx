import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { CheckCircle2, XCircle } from 'lucide-react';
import { getMyCustomerProfileAction } from '@/lib/actions/customer';
import { redirect } from 'next/navigation';
import dictionary from '@/dictionaries/ar.json';

export default async function ProfilePage() {
  const t = dictionary.customerProfilePage;
  const result = await getMyCustomerProfileAction();
  if (!result.success || !result.data) redirect('/login');

  const profile = result.data;
  const completionRate = profile.completionRate ?? 0;

  return (
    <div className="space-y-5 animate-in fade-in duration-500" dir="rtl">
      {/* ── المعلومات الشخصية ── */}
      <Card className="border-none shadow-sm rounded-2xl">
        <CardHeader className="border-b border-slate-100 pb-3">
          <SectionTitle>{t.personalInfoTitle}</SectionTitle>
        </CardHeader>
        <CardContent className="text-right grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 pt-5">
          <InfoItem label={t.emailLabel} value={profile.user.email} ltr />
          <InfoItem label={t.phoneLabel} value={profile.user.phone} ltr />
          <InfoItem label={t.countryLabel} value={profile.country} />
          <InfoItem label={t.cityLabel} value={profile.city} />
          <InfoItem label={t.nationalityLabel} value={profile.nationality} />
          <InfoItem
            label={t.genderLabel}
            value={profile.gender === 'MALE' ? t.genderMale : t.genderFemale}
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* ── اكتمال الحساب ── */}
        <Card className="border-none shadow-sm rounded-2xl">
          <CardHeader className="border-b border-slate-100 pb-3">
            <SectionTitle>{t.completionTitle}</SectionTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-blue-600">
                {completionRate}%
              </span>
              <span className="text-xs text-slate-400">{t.completedLabel}</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-700"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            {completionRate < 100 ? (
              <p className="text-xs text-slate-400 mt-3 text-right">
                {t.completeProfileHint}
              </p>
            ) : (
              <p className="text-xs text-green-500 mt-3 flex items-center justify-end gap-1">
                {t.profileComplete}
                <CheckCircle2 size={13} />
              </p>
            )}
          </CardContent>
        </Card>

        {/* ── التوثيقات ── */}
        <Card className="border-none shadow-sm rounded-2xl">
          <CardHeader className="border-b border-slate-100 pb-3">
            <SectionTitle>{t.verificationsTitle}</SectionTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            <VerifyItem text={t.verifyEmail} verified={!!profile.user.email} />
            <VerifyItem text={t.verifyPhone} verified={!!profile.user.phone} />
            <VerifyItem
              text={t.verifyNationalId}
              verified={!!profile.nationalId}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ── UI helpers ────────────────────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <h3 className="text-base font-bold text-[#003a56]">{children}</h3>
      <div className="h-0.5 w-10 bg-[#00b2a9] rounded-full" />
    </div>
  );
}

function InfoItem({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: string | null | undefined;
  ltr?: boolean;
}) {
  if (!value) return null;
  return (
    <div className="space-y-1">
      <p className="text-xs text-slate-400 font-semibold">{label}</p>
      <p
        className="text-sm font-semibold text-slate-700"
        dir={ltr ? 'ltr' : undefined}
      >
        {value}
      </p>
    </div>
  );
}

function VerifyItem({ text, verified }: { text: string; verified: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={verified ? 'text-green-500' : 'text-slate-300'}>
        {verified ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
      </span>
      <span className="text-slate-600">{text}</span>
    </div>
  );
}
