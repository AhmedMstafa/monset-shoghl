import type { RegisterFormProps } from '@/types/register';

export default function FormBody({
  children,
}: Pick<RegisterFormProps, 'children'>) {
  return (
    <div className="w-full h-full grow-2 flex flex-col  items-center justify-between gap-4 ">
      {children}
    </div>
  );
}
