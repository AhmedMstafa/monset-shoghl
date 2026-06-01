import { AddOrderForm } from '@/components/order';
import { getAllLookupsAction } from '@/lib/actions/lookup';
import { order } from '@/dictionaries/ar.json';

export default async function OrderPage() {
  const lookupsResult = await getAllLookupsAction();
  const skills = lookupsResult.success
    ? (lookupsResult.data?.skills ?? [])
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f4f8]">
      <header className="bg-[#199f9a] pt-24 pb-44 px-6 text-start text-white relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-5xl font-extrabold mb-8 tracking-tight">
            {order.pageTitle}
          </h1>
          <p className="text-xl text-start opacity-90 leading-relaxed max-w-2xl">
            {order.pageDescription}
          </p>
        </div>
      </header>

      <main className="grow container mx-auto px-4 -mt-28 mb-24 relative z-20">
        <div className="max-w-5xl mx-auto bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden">
          <div className="p-4 sm:p-6 md:p-10">
            <AddOrderForm availableSkills={skills} />
          </div>
        </div>
      </main>
    </div>
  );
}
