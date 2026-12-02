import { useEffect, useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { REVIEW_PLACEHOLDERS } from '../config/store';
import { fetchPublishedReviews, type PublishedReview } from '../lib/supabase';
import { BotanicalDivider } from './BotanicalOrnament';

export function ReviewsSection() {
  const [publishedReviews, setPublishedReviews] = useState<PublishedReview[]>([]);

  useEffect(() => {
    let active = true;
    fetchPublishedReviews().then((rows) => {
      if (active && rows.length > 0) {
        setPublishedReviews(rows);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const hasPublished = publishedReviews.length > 0;

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white studio-grid-lines">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-2">
            آراء العملاء
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            {hasPublished ? 'تقييمات عملائنا في المغرب' : 'مساحة مخصصة لتقييمات المشترين'}
          </h2>
          <BotanicalDivider />
          <p className="text-xs sm:text-sm text-[#5C665F] leading-relaxed mt-3">
            {hasPublished
              ? 'آراء حقيقية لعملاء جربوا باك ORAVIA المتكامل.'
              : 'بطاقات نماذج قابلة للتعديل سيتم استبدالها بآراء العملاء الحقيقيين فور توفرها.'}
          </p>
        </div>

        {hasPublished ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {publishedReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl bg-white border border-[#1F2421]/10 p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_32px_-24px_rgba(31,36,33,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5 text-[#5B9144]" aria-label={`التقييم ${review.rating} من 5`}>
                      {Array.from({ length: Math.min(5, Math.max(1, review.rating)) }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#5B9144]/70" aria-hidden="true" />
                  </div>

                  <p className="text-sm leading-[1.85] text-[#1F2421] mb-6">
                    «{review.comment}»
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F2421]/8 text-xs text-[#5C665F] flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1F2421]">{review.customer_name}</span>
                  <span>{review.city}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {REVIEW_PLACEHOLDERS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-dashed border-[#5B9144]/40 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-medium text-[#5B9144]">
                      {item.slotLabel}
                    </span>
                    <Quote className="w-4 h-4 text-[#5B9144]/70" aria-hidden="true" />
                  </div>

                  <p className="text-sm leading-[1.85] text-[#5C665F] mb-6">
                    «{item.quotePlaceholder}»
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F2421]/8 text-xs text-[#5C665F] flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1F2421]">
                    {item.customerPlaceholder}
                  </span>
                  <span>{item.cityPlaceholder}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
