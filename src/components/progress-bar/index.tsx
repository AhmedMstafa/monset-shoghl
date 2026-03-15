'use client';

interface ProgressBarProps {
  percentage?: number;
  isStatic?: boolean;
  height?: string;
}

export const ProgressBar = ({
  percentage,
  isStatic,
  height = 'h-[6px]',
}: ProgressBarProps) => (
  <div className={`w-full ${height} bg-transparent overflow-hidden`}>
    <div
      className="h-full bg-linear-to-r from-[#29B1BE] to-[#6B79B9] transition-all duration-500"
      style={{ width: isStatic ? '100%' : `${percentage}%` }}
    />
  </div>
);
