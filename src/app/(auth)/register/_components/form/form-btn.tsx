import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface FormBTNProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  text: string;
  isLoading?: boolean;
}

export default function FormBTN({
  variant = 'primary',
  text,
  className,
  disabled,
  isLoading,
  onClick,
  ...props
}: FormBTNProps) {
  return (
    <Button
      {...props}
      onClick={onClick}
      disabled={disabled || isLoading}
      variant={variant === 'ghost' ? 'ghost' : 'default'}
      className={cn(
        'h-14 min-w-40 rounded-2xl text-lg transition-all cursor-pointer',
        variant === 'primary' && [
          'bg-[#26aba4] hover:bg-[#1f8e88] text-white shadow-lg shadow-[#26aba4]/20',
          'disabled:opacity-40 disabled:bg-[#26aba4]',
        ],
        variant === 'ghost' && 'text-[#64748b] hover:bg-slate-50',
        className,
      )}
    >
      {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : text}
    </Button>
  );
}
