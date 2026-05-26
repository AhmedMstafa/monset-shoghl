import { LucideIcon } from 'lucide-react';

interface HeroFeatureProps {
  Icon: LucideIcon;
  text: string;
}

export default function HeroFeature({ Icon, text }: HeroFeatureProps) {
  return (
    <div className="flex items-center gap-2 justify-start">
      <Icon className="text-[#1EAAAD]" size={15} />
      <span className="font-semibold">{text}</span>
    </div>
  );
}
