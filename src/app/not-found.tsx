import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import { commonPages } from '@/dictionaries/ar.json';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
      <div className="space-y-4">
        <h1 className="text-9xl font-bold text-[#0b3154]">
          {commonPages.notFound.title}
        </h1>
        <h2 className="text-2xl font-bold text-foreground">
          {commonPages.notFound.heading}
        </h2>
        <p className="text-muted-foreground max-w-sm">
          {commonPages.notFound.description}
        </p>
        <Button asChild className="bg-[#0b3154] hover:bg-[#0b3154]/90">
          <Link href="/">{commonPages.notFound.button}</Link>
        </Button>
      </div>
    </div>
  );
}
