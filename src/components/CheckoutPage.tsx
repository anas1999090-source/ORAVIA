import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  MOROCCAN_CITIES,
  PACK_PRODUCTS,
  STORE_CONFIG,
} from '../config/store';
import { useCart } from '../context/CartContext';
import { saveOrderToSupabase } from '../lib/supabase';
import { trackInitiateCheckout, trackPurchase } from '../utils/metaPixel';
import { BotanicalDivider } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

interface CheckoutPageProps {
  onBackToStore: () => void;
}

interface OrderFormValues {
  fullName: string;
  phone: string;
  city: string;
  customCity: string;
  address: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  address?: string;
}

const INITIAL_FORM: OrderFormValues = {
  fullName: '',
  phone: '',
  city: '',
  customCity: '',
  address: '',
};

function normalizeMoroccanPhone(raw: string): string {
  return raw.replace(/[\s\-().]/g, '');
}

function isValidMoroccanPhone(raw: string): boolean {
  const cleaned = normalizeMoroccanPhone(raw);
  return /^(0[5-7]\d{8}|(\+?212)[5-7]\d{8})$/.test(cleaned);
}

export function CheckoutPage({ onBackToStore }: CheckoutPageProps) {
  const {
    items,
    totalQuantity,
    totalMAD,
    ensurePackInCartForCheckout,
    updateItemQuantity,
  } = useCart();

  const [form, setForm] = useState<OrderFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedOrder, setPreparedOrder] = useState<{
    message: string;
    whatsappUrl: string;
    resolvedCity: string;
    totalMAD: number;
    quantity: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const checkoutTrackedRef = useRef(false);

  // Guarantee the customer sees their Pack recorded in the cart on the checkout page
  useEffect(() => {
    if (items.length === 0) {
      ensurePackInCartForCheckout();
    }
  }, [items.length, ensurePackInCartForCheckout]);

  const effectiveQty = totalQuantity > 0 ? totalQuantity : 1;
  const effectiveTotalMAD = totalMAD > 0 ? totalMAD : STORE_CONFIG.priceMAD;

  useEffect(() => {
    if (checkoutTrackedRef.current) return;
    checkoutTrackedRef.current = true;
    trackInitiateCheckout({
      contentName: STORE_CONFIG.packName,
      value: effectiveTotalMAD,
      quantity: effectiveQty,
    });
  }, [effectiveTotalMAD, effectiveQty]);

  const resolvedCity =
    form.city === 'مدينة أخرى' ? form.customCity.trim() : form.city.trim();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).';
    }

    if (!isValidMoroccanPhone(form.phone)) {
      nextErrors.phone =
        'يرجى إدخال رقم هاتف مغربي صحيح (مثال: 0612345678 أو +212612345678).';
    }

    if (!resolvedCity) {
      nextErrors.city = 'يرجى اختيار أو كتابة المدينة.';
    }

    if (form.address.trim().length < 6) {
      nextErrors.address = 'يرجى كتابة عنوان التوصيل بشكل واضح.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await saveOrderToSupabase({
        fullName: form.fullName.trim(),
        phone: normalizeMoroccanPhone(form.phone),
        city: resolvedCity,
        address: form.address.trim(),
        packName: STORE_CONFIG.packName,
        quantity: effectiveQty,
        unitPriceMAD: STORE_CONFIG.priceMAD,
        totalMAD: effectiveTotalMAD,
      });

      // Fire Meta Pixel Purchase event
      trackPurchase({
        contentName: STORE_CONFIG.packName,
        value: effectiveTotalMAD,
        quantity: effectiveQty,
      });

      const lines = [
        `السلام عليكم، أود تأكيد طلبي من سلة المشتريات (${STORE_CONFIG.packName}):`,
        `- بودرة أورافيا الطبيعية للأسنان 50غ`,
        `- معجون الأعشاب مسكال`,
        `- فرشاة أسنان الخيزران الطبيعية`,
        `---------------------------`,
        `الاسم الكامل: ${form.fullName.trim()}`,
        `رقم الهاتف: ${normalizeMoroccanPhone(form.phone)}`,
        `المدينة: ${resolvedCity}`,
        `عنوان التوصيل: ${form.address.trim()}`,
        `الكمية المسجلة في السلة: ${effectiveQty}`,
        `التوصيل: مجاني (جميع مدن المغرب)`,
        `السعر الإجمالي: ${effectiveTotalMAD} ${STORE_CONFIG.currencyLabel} (${STORE_CONFIG.currencyCode}) شامل التوصيل`,
        `طريقة الدفع: الدفع عند الاستلام`,
      ];

      const message = lines.join('\n');
      const cleanWhatsapp = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(message)}`;

      setCopied(false);
      setPreparedOrder({
        message,
        whatsappUrl,
        resolvedCity,
        totalMAD: effectiveTotalMAD,
        quantity: effectiveQty,
      });

      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedOrder) return;
    try {
      await navigator.clipboard.writeText(preparedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const activePackItem = items[0];

  return (
    <section className="py-10 sm:py-16 bg-white min-h-[calc(100vh-140px)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Back to Store Link */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5C665F] hover:text-[#1F2421] py-2 px-3 rounded-full hover:bg-[#EEF4EC] transition-colors"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>العودة إلى صفحة المنتج</span>
          </button>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#467633]">
            <ShoppingBag className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
            <span>صفحة إتمام الطلب</span>
          </div>
        </div>

        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-2">
            إتمام الطلب · توصيل مجاني بالمغرب
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            استمارة التوصيل وسلة المشتريات
          </h1>
          <BotanicalDivider />
          <p className="text-sm sm:text-base text-[#5C665F] mt-3">
            طلبك مقيد في سلة المشتريات. املأ مدينتك وعنوانك ليتم تحويل الاستمارة مباشرة إلى واتساب وتأكيد التوصيل المجاني.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Recorded Cart Summary Column */}
          <aside className="lg:col-span-5 rounded-3xl bg-white border border-[#1F2421]/10 shadow-[0_20px_50px_-28px_rgba(31,36,33,0.14)] overflow-hidden">
            {/* Recorded Status Banner */}
            <div className="bg-[#EEF4EC] px-6 py-4 flex items-center gap-3 text-sm font-semibold text-[#467633]">
              <CheckCircle2 className="w-5 h-5 text-[#5B9144] shrink-0" aria-hidden="true" />
              <span>سلة المشتريات — الباك مقيد وجاهز للطلب</span>
            </div>

            {/* Pure White Seamless Pack Visual */}
            <div className="bg-white px-6 pt-6 pb-2 flex items-center justify-center">
              <div className="w-52 h-52 bg-white flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={STORE_CONFIG.packStudioImage}
                  alt={STORE_CONFIG.packStudioAlt}
                  fallbackTitle="ORAVIA Pack"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#1F2421]/8">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F2421]">
                    {STORE_CONFIG.packName}
                  </h2>
                  <p className="text-xs text-[#5C665F] mt-1">
                    شامل التوصيل المجاني لجميع المدن
                  </p>
                </div>
                <div className="text-left shrink-0">
                  <span className="text-2xl sm:text-3xl font-bold text-[#5B9144] tabular-nums-ar">
                    {STORE_CONFIG.priceMAD}
                  </span>{' '}
                  <span className="text-sm font-semibold text-[#1F2421]">
                    {STORE_CONFIG.currencyLabel}
                  </span>
                </div>
              </div>

              {/* 3 Pack Items */}
              <ul className="py-5 space-y-3 text-sm text-[#5C665F] border-b border-[#1F2421]/8">
                {PACK_PRODUCTS.map((product) => (
                  <li key={product.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg bg-white border border-[#1F2421]/8 p-1 shrink-0 overflow-hidden">
                        <SafeImage
                          src={product.image}
                          alt={product.alt}
                          fallbackTitle={product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-[#1F2421] font-medium text-xs sm:text-sm">
                        {product.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#5B9144] shrink-0">مشمول</span>
                  </li>
                ))}
              </ul>

              {/* Cart Quantity Control */}
              {activePackItem && !preparedOrder && (
                <div className="py-4 border-b border-[#1F2421]/8 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#1F2421]">الكمية في السلة</span>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2421]/12 px-2.5 py-1 bg-white">
                    <button
                      type="button"
                      onClick={() => {
                        if (activePackItem.quantity > 1) {
                          updateItemQuantity(activePackItem.id, -1);
                        }
                      }}
                      disabled={activePackItem.quantity <= 1}
                      aria-label="إنقاص الكمية"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421] disabled:opacity-40 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="text-sm font-bold px-2 tabular-nums-ar">
                      {activePackItem.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateItemQuantity(activePackItem.id, 1)}
                      disabled={activePackItem.quantity >= 10}
                      aria-label="زيادة الكمية"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-[#EEF4EC] text-[#1F2421] disabled:opacity-40 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              <div className="py-4 space-y-2 border-b border-[#1F2421]/8 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#5C665F]">مصاريف التوصيل</span>
                  <span className="font-semibold text-[#5B9144] flex items-center gap-1.5">
                    <Truck className="w-4 h-4" aria-hidden="true" />
                    <span>مجاني (0 درهم)</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5C665F]">
                    الإجمالي ({effectiveQty} × {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel})
                  </span>
                  <span className="text-xl font-bold text-[#1F2421] tabular-nums-ar">
                    {effectiveTotalMAD} {STORE_CONFIG.currencyLabel}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#5C665F]">
                <ShieldCheck className="w-4 h-4 text-[#5B9144] shrink-0" aria-hidden="true" />
                <span>{STORE_CONFIG.deliveryNote}</span>
              </div>
            </div>
          </aside>

          {/* Checkout Form Column */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#1F2421]/10 shadow-[0_20px_50px_-28px_rgba(31,36,33,0.14)] p-6 sm:p-8 lg:p-10">
            {preparedOrder ? (
              <div className="space-y-6">
                <div className="pb-5 border-b border-[#1F2421]/8">
                  <p className="text-xs font-medium text-[#5B9144] mb-1">
                    تم تقييد الطلب من سلة المشتريات والتوجيه إلى واتساب
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2421] mb-2">
                    جاري تحويل استمارتك إلى واتساب
                  </h2>
                  <p className="text-sm text-[#5C665F] leading-relaxed">
                    إذا لم تفتح محادثة واتساب تلقائياً، اضغط على زر المتابعة أدناه لإرسال استمارة طلبك مباشرة.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8FAF7] border border-[#1F2421]/8 p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">سلة المشتريات</span>
                    <span className="font-medium text-[#1F2421]">
                      {STORE_CONFIG.packName} (×{preparedOrder.quantity})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">الاسم الكامل</span>
                    <span className="font-medium text-[#1F2421]">{form.fullName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">الهاتف</span>
                    <span dir="ltr" className="font-medium text-[#1F2421] tabular-nums-ar">
                      {normalizeMoroccanPhone(form.phone)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">المدينة</span>
                    <span className="font-medium text-[#1F2421]">{preparedOrder.resolvedCity}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">العنوان</span>
                    <span className="font-medium text-[#1F2421] text-left">{form.address}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C665F]">التوصيل</span>
                    <span className="font-medium text-[#5B9144]">مجاني (0 درهم)</span>
                  </div>
                  <div className="flex justify-between gap-4 pt-2 border-t border-[#1F2421]/8">
                    <span className="font-semibold text-[#1F2421]">المبلغ الإجمالي عند الاستلام</span>
                    <span className="font-bold text-[#5B9144] tabular-nums-ar">
                      {preparedOrder.totalMAD} {STORE_CONFIG.currencyLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={preparedOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#5B9144] text-white hover:bg-[#467633] px-6 py-4 text-base font-semibold rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>فتح واتساب وإرسال الاستمارة الآن</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-medium text-[#1F2421] bg-[#EEF4EC] hover:bg-[#E2ECE0] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>نسخ التفاصيل</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setPreparedOrder(null)}
                    className="inline-flex items-center gap-2 text-sm text-[#5C665F] hover:text-[#1F2421] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>تعديل معلومات الاستمارة</span>
                  </button>

                  <button
                    type="button"
                    onClick={onBackToStore}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5B9144] hover:text-[#467633] transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    <span>العودة للمتجر</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#1F2421]/8">
                  <h2 className="text-xl font-bold text-[#1F2421]">
                    معلومات التوصيل والشحن المجاني
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C665F] mt-1">
                    أدخل معلوماتك وستظهر الاستمارة جاهزة في محادثة واتساب لتأكيد التوصيل.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="checkout-fullName"
                      className="block text-sm font-medium text-[#1F2421] mb-1.5"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="checkout-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="مثال: سارة العلمي"
                      className="w-full rounded-xl bg-white border border-[#1F2421]/18 px-4 py-3 text-sm text-[#1F2421] placeholder:text-[#5C665F]/60 focus:outline-none focus:border-[#5B9144] focus:ring-2 focus:ring-[#5B9144]/15"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-sm font-medium text-[#1F2421] mb-1.5"
                    >
                      رقم الهاتف (واتساب)
                    </label>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="06 12 34 56 78"
                      className="w-full text-right rounded-xl bg-white border border-[#1F2421]/18 px-4 py-3 text-sm text-[#1F2421] placeholder:text-[#5C665F]/60 focus:outline-none focus:border-[#5B9144] focus:ring-2 focus:ring-[#5B9144]/15 tabular-nums-ar"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-sm font-medium text-[#1F2421] mb-1.5"
                  >
                    المدينة (توصيل مجاني لجميع المدن)
                  </label>
                  <select
                    id="checkout-city"
                    name="city"
                    required
                    value={form.city}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, city: e.target.value }));
                      if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                    }}
                    className="w-full rounded-xl bg-white border border-[#1F2421]/18 px-4 py-3 text-sm text-[#1F2421] focus:outline-none focus:border-[#5B9144] focus:ring-2 focus:ring-[#5B9144]/15"
                  >
                    <option value="">اختر مدينتك</option>
                    {MOROCCAN_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {form.city === 'مدينة أخرى' && (
                    <input
                      type="text"
                      aria-label="اسم المدينة"
                      value={form.customCity}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, customCity: e.target.value }));
                        if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                      }}
                      placeholder="اكتب اسم مدينتك"
                      className="mt-2.5 w-full rounded-xl bg-white border border-[#1F2421]/18 px-4 py-3 text-sm text-[#1F2421] focus:outline-none focus:border-[#5B9144]"
                    />
                  )}
                  {errors.city && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-sm font-medium text-[#1F2421] mb-1.5"
                  >
                    العنوان الكامل للتوصيل
                  </label>
                  <textarea
                    id="checkout-address"
                    name="address"
                    rows={3}
                    autoComplete="street-address"
                    required
                    value={form.address}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, address: e.target.value }));
                      if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="الحي، الشارع، رقم الإقامة أو الشقة..."
                    className="w-full rounded-xl bg-white border border-[#1F2421]/18 px-4 py-3 text-sm text-[#1F2421] placeholder:text-[#5C665F]/60 focus:outline-none focus:border-[#5B9144] focus:ring-2 focus:ring-[#5B9144]/15 resize-none"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.address}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2.5 bg-[#5B9144] hover:bg-[#467633] disabled:opacity-70 text-white px-6 py-4 text-base font-semibold rounded-full shadow-[0_14px_28px_-12px_rgba(91,145,68,0.55)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B9144]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'جاري تسجيل الطلب...' : 'تأكيد الطلب وإرساله عبر واتساب'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums-ar">
                    {effectiveTotalMAD} {STORE_CONFIG.currencyLabel}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
