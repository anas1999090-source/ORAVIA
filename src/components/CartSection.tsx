import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useCart } from '../context/CartContext';
import { BotanicalDivider } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

interface CartSectionProps {
  onProceedToCheckout: () => void;
}

export function CartSection({ onProceedToCheckout }: CartSectionProps) {
  const {
    items,
    totalQuantity,
    totalMAD,
    addPackToCart,
    updateItemQuantity,
    removeItem,
  } = useCart();

  return (
    <section
      id="cart"
      className="py-16 sm:py-24 bg-white border-t border-[#1F2421]/6"
    >
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-2">
            سلة المشتريات
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            سلة طلباتك المسجلة
          </h2>
          <BotanicalDivider />
          <p className="text-sm sm:text-base text-[#5C665F] mt-3">
            راجع الباك المسجل في سلتك، عدّل الكمية إن رغبت، ثم انتقل لصفحة الاستمارة لتأكيد المدينة والعنوان عبر واتساب.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#1F2421]/10 shadow-[0_20px_50px_-28px_rgba(31,36,33,0.14)] overflow-hidden">
          {items.length === 0 ? (
            <div className="p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-56 h-56 rounded-2xl bg-white p-3 flex items-center justify-center">
                  <SafeImage
                    src={STORE_CONFIG.packStudioImage}
                    alt={STORE_CONFIG.packStudioAlt}
                    fallbackTitle="ORAVIA Pack"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-4 text-center md:text-right">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm text-[#5C665F]">
                  <ShoppingBag className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
                  <span>سلة المشتريات فارغة حالياً</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#1F2421]">
                  {STORE_CONFIG.packName}
                </h3>

                <p className="text-sm text-[#5C665F] leading-relaxed">
                  يشمل بودرة أورافيا 50غ لتبييض الأسنان، جل الأعشاب مسكال للعناية باللثة وإزالة رائحة الفم، وفرشاة أسنان الخيزران بـ{' '}
                  <span className="font-bold text-[#1F2421] tabular-nums-ar">
                    {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel}
                  </span>{' '}
                  شامل التوصيل المجاني لجميع المدن.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => addPackToCart({ quantity: 1 })}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white border border-[#5B9144] text-[#1F2421] hover:bg-[#EEF4EC] px-6 py-3 text-sm font-semibold rounded-full transition-colors"
                  >
                    <Plus className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
                    <span>تقييد الباك في السلة</span>
                  </button>

                  <button
                    type="button"
                    onClick={onProceedToCheckout}
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#5B9144] hover:bg-[#467633] text-white px-7 py-3 text-sm font-semibold rounded-full transition-colors"
                  >
                    <span>اطلب الآن</span>
                    <ArrowLeft
                      className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-9 space-y-6">
              {/* Recorded Cart Confirmation Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#EEF4EC] px-4 py-3.5 text-sm text-[#467633]">
                <div className="flex items-center gap-2.5 font-medium">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#5B9144]" aria-hidden="true" />
                  <span>
                    سلة المشتريات مقيدة وجاهزة ({totalQuantity}{' '}
                    {totalQuantity === 1 ? 'باك مسجل' : 'باكات مسجلة'})
                  </span>
                </div>
                <span className="text-xs font-medium text-[#467633]">
                  التوصيل مجاني · الدفع عند الاستلام
                </span>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-[#1F2421]/8">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 first:pt-2 last:pb-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                  >
                    <div className="md:col-span-3 flex justify-center">
                      <div className="w-36 h-36 rounded-2xl bg-white p-2 flex items-center justify-center">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          fallbackTitle={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-5 space-y-2 text-right">
                      <h3 className="text-lg font-bold text-[#1F2421]">{item.name}</h3>
                      <ul className="space-y-1 text-xs sm:text-sm text-[#5C665F]">
                        {item.includedProducts.map((piece) => (
                          <li key={piece} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#5B9144] shrink-0" aria-hidden="true" />
                            <span>{piece}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4">
                      <div className="text-right md:text-left">
                        <span className="block text-xs text-[#5C665F]">الإجمالي الفرعي</span>
                        <span className="text-2xl font-bold text-[#1F2421] tabular-nums-ar">
                          {item.priceMAD * item.quantity} {STORE_CONFIG.currencyLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2421]/12 px-2.5 py-1 bg-white">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, -1)}
                            aria-label="إنقاص الكمية"
                            className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421] transition-colors"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="text-sm font-semibold px-2 tabular-nums-ar">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.id, 1)}
                            disabled={item.quantity >= 10}
                            aria-label="زيادة الكمية"
                            className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421] disabled:opacity-40 transition-colors"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label="إزالة من السلة"
                          className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#5C665F] hover:text-red-700 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Summary & CTA to Dedicated Checkout Page */}
              <div className="pt-6 border-t border-[#1F2421]/8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 text-[#5B9144] font-medium">
                    <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{STORE_CONFIG.shippingLabel} (0 درهم)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#5C665F]">
                    <ShieldCheck className="w-4 h-4 text-[#5B9144] shrink-0" aria-hidden="true" />
                    <span>الإجمالي المستحق عند الاستلام: </span>
                    <strong className="text-base text-[#1F2421] tabular-nums-ar">
                      {totalMAD} {STORE_CONFIG.currencyLabel}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap bg-[#5B9144] hover:bg-[#467633] text-white px-8 py-4 text-sm sm:text-base font-semibold rounded-full shadow-[0_14px_28px_-12px_rgba(91,145,68,0.55)] transition-colors"
                >
                  <span>اطلب الآن · افتح استمارة التوصيل</span>
                  <ArrowLeft
                    className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
