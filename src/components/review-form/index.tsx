'use client';

import { useState, useTransition } from 'react';
import { Star, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { createReviewAction } from '@/lib/actions/review';
import dictionary from '@/dictionaries/ar.json';
import type { ReviewFormProps } from '@/types/review';

export default function ReviewForm({ orderId, workerName }: ReviewFormProps) {
  const t = dictionary.reviewForm;
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (rating === 0) {
      toast.error(t.messages.noRating);
      return;
    }

    startTransition(async () => {
      const res = await createReviewAction(orderId, {
        rating,
        comment: comment.trim() || undefined,
      });
      if (res.success) {
        toast.success(t.messages.submitSuccess);
        setSubmitted(true);
      } else {
        toast.error(res.message || t.messages.submitError);
      }
    });
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-100 rounded-xl p-5 text-center">
        <div className="flex justify-center gap-1 mb-2">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
          ))}
        </div>
        <p className="text-[13px] font-bold text-green-600">
          {t.messages.successTitle}
        </p>
        <p className="text-[11px] text-[#718096] mt-1">
          {t.messages.successSubtitle}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-[#EDF2F7] shadow-sm p-6 text-right">
      <h3 className="text-[14px] font-bold text-[#2D3748] mb-1">{t.title}</h3>
      <p className="text-[12px] text-[#A0AEC0] mb-5">
        {t.subtitlePrefix}{' '}
        <span className="font-bold text-[#4A5568]">{workerName}</span>
        {t.subtitleSuffix}
      </p>

      {/* Stars */}
      <div className="flex justify-center gap-2 mb-5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            <Star
              size={32}
              className={
                star <= (hovered || rating)
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-slate-200 fill-slate-200'
              }
            />
          </button>
        ))}
      </div>

      {/* Label */}
      {(hovered || rating) > 0 && (
        <p className="text-center text-[12px] font-bold text-[#4A5568] mb-4">
          {t.ratingLabels[hovered || rating]}
        </p>
      )}

      {/* Comment */}
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder={t.commentPlaceholder}
        rows={3}
        maxLength={1000}
        className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-3 text-[13px] text-right outline-none resize-none placeholder:text-slate-300 focus:ring-1 focus:ring-[#1ebba3]/30 mb-4"
      />

      <button
        onClick={handleSubmit}
        disabled={rating === 0 || isPending}
        className="w-full bg-[#1ebba3] hover:bg-[#19a08c] disabled:opacity-40 text-white font-bold text-[13px] py-3 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
      >
        {isPending ? (
          <Loader2 size={15} className="animate-spin" />
        ) : (
          <Send size={15} />
        )}
        {isPending ? t.submitting : t.submit}
      </button>
    </div>
  );
}
