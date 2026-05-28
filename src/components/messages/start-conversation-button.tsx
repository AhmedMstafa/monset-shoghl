'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { MessageSquare, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { startConversationAction } from '@/lib/actions/message';
import { messages } from '@/dictionaries/ar.json';
import { toast } from 'sonner';

import type { StartConversationButtonProps } from '@/types/message';

export default function StartConversationButton({
  recipientId,
  label = messages.startConversation,
  className,
  variant = 'outline',
}: StartConversationButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const res = await startConversationAction({
        recipientId,
        content: messages.greeting,
      });

      if (
        res.success &&
        res.data &&
        typeof res.data === 'object' &&
        'conversationId' in res.data
      ) {
        const data = res.data as { conversationId: string | number };
        router.push(`/messages?conv=${data.conversationId}`);
      } else {
        toast.error(res.message || messages.startConversationFailed);
      }
    });
  }

  return (
    <Button
      variant={variant}
      onClick={handleClick}
      disabled={isPending}
      className={className}
    >
      {isPending ? (
        <Loader2 size={14} className="animate-spin" />
      ) : (
        <MessageSquare size={14} />
      )}
      {label}
    </Button>
  );
}
