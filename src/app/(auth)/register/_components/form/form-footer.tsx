import type { RegisterFormProps } from '@/types/register';

export default function FormFooter({
  children,
}: Pick<RegisterFormProps, 'children'>) {
  return (
    <div className="grow flex items-center justify-around">{children}</div>
  );
}
