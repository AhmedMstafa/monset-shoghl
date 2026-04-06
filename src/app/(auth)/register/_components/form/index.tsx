export default function Form({
  children,
  onSubmit,
}: {
  children: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex bg-white flex-col h-full max-w-[480px] min-h-[626px] p-6 md:p-12 gap-2"
    >
      {children}
    </form>
  );
}
