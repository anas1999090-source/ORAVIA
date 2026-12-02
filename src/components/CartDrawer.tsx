import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useCart } from '../context/CartContext';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export function CartDrawer({ onProceedToCheckout }: CartDrawerProps) {
  const {
    items,
    totalQuantity,
    totalMAD,
    isDrawerOpen,
    closeDrawer,
    addPackToCart,
    updateItemQuantity,
    removeItem,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2421]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={closeDrawer}
    >
      <div
        className="relative w-full max-w-md bg-white h-full shadow-[-24px_0_60px_-20px_rgba(31,36,33,0.2)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1F2421]/8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#5B9144]" aria-hidden="true" />
            <h2 id="cart-drawer-title" className="text-lg font-bold text-[#1F2421]">
              سلة المشتريات ({totalQuantity})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="إغلاق سلة المشتريات"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-[#5C665F] hover:text-[#1F2421] hover:bg-[#EEF4EC] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EEF4EC] text-[#5B9144] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1F2421] mb-1">
                  سلة المشتريات فارغة حالياً
                </h3>
                <p className="text-sm text-[#5C665F]">
                  أضف باك ORAVIA المتكامل (3 قطع) بـ {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel} مع توصيل مجاني.
                </p>
              </div>
              <button
                type="button"
                onClick={() => addPackToCart({ quantity: 1 })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#5B9144] hover:bg-[#467633] text-white text-sm font-semibold rounded-full transition-colors"
              >
                <span>أضف الباك إلى السلة ({STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel})</span>
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#467633] bg-[#EEF4EC] rounded-2xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>المنتجات مسجلة في سلتك وجاهزة لإرسال الطلب عبر واتساب.</span>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#1F2421]/10 bg-white p-4 space-y-3"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-20 h-20 rounded-xl bg-white border border-[#1F2421]/8 p-1.5 shrink-0 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackTitle={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-[#1F2421] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#5C665F] mt-1">{item.subtitle}</p>
                      <p className="text-sm font-bold text-[#5B9144] mt-2 tabular-nums-ar">
                        {item.priceMAD} {STORE_CONFIG.currencyLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#1F2421]/6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2421]/12 px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateItemQuantity(item.id, -1)}
                        aria-label="إنقاص الكمية"
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421]"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="text-sm font-semibold px-1.5 tabular-nums-ar">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateItemQuantity(item.id, 1)}
                        disabled={item.quantity >= 10}
                        aria-label="زيادة الكمية"
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421] disabled:opacity-40"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="إزالة من السلة"
                      className="inline-flex items-center gap-1.5 text-xs text-[#5C665F] hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>إزالة</span>
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#1F2421]/8 bg-white space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#5C665F]">التوصيل لجميع المدن</span>
                <span className="font-semibold text-[#5B9144] flex items-center gap-1.5">
                  <Truck className="w-4 h-4" aria-hidden="true" />
                  <span>مجاني (0 درهم)</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1F2421]">المجموع المستحق عند الاستلام</span>
                <span className="text-xl font-bold text-[#1F2421] tabular-nums-ar">
                  {totalMAD} {STORE_CONFIG.currencyLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onProceedToCheckout();
              }}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#5B9144] hover:bg-[#467633] text-white px-6 py-3.5 text-sm sm:text-base font-semibold rounded-full transition-colors"
            >
              <span>اطلب الآن · إتمام الطلب</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
