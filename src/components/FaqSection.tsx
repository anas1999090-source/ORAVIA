import { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, STORE_CONFIG } from '../config/store';
import { BotanicalDivider } from './BotanicalOrnament';

interface FaqSectionProps {
  onOrderNow: () => void;
}

export function FaqSection({ onOrderNow }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-white border-t border-[#1F2421]/6"
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-2">
            الأسئلة الشائعة
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            إجابات واضحة حول الباك
          </h2>
          <BotanicalDivider />
          <p className="text-sm sm:text-base text-[#5C665F] mt-3">
            كل ما يخص المنتجات الثلاثة، طريقة الاستعمال اليومي، والتوصيل المجاني لجميع مدن المغرب.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-colors duration-150 bg-white ${
                  isOpen
                    ? 'border border-[#5B9144] shadow-[0_14px_30px_-20px_rgba(31,36,33,0.14)]'
                    : 'border border-[#1F2421]/10 hover:border-[#5B9144]/50'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-right px-5 sm:px-7 py-5 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144] rounded-2xl"
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-lg sm:text-xl font-bold text-[#5B9144] tabular-nums-ar shrink-0">
                        {item.index}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#1F2421]">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-[#5B9144] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-7 pb-6 pt-1 text-sm leading-[1.85] text-[#5C665F] sm:ps-[60px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOrderNow}
            className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#5B9144] hover:bg-[#467633] text-white px-8 py-3.5 text-sm sm:text-base font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
          >
            <span>اطلب الآن · {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel} شامل التوصيل</span>
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
