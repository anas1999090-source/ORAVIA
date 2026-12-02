import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PACK_PRODUCTS, STORE_CONFIG } from '../config/store';
import { trackViewContent } from '../utils/metaPixel';
import { BotanicalDivider } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  onOrderNow: (productName?: string) => void;
}

export function ProductsSection({ onOrderNow }: ProductsSectionProps) {
  const [selectedProductId, setSelectedProductId] = useState(PACK_PRODUCTS[0].id);

  const handleSelectProduct = (productId: string, productName: string) => {
    setSelectedProductId(productId);
    trackViewContent({
      contentName: productName,
      contentId: productId,
      value: STORE_CONFIG.priceMAD,
    });
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-white border-t border-[#1F2421]/6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-2">
            كل منتج ودوره داخل الباك
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            تعرف على المنتجات الثلاثة في الباك
          </h2>
          <BotanicalDivider />
          <p className="text-sm sm:text-base text-[#5C665F] leading-relaxed mt-3">
            ثلاثة منتجات متكاملة؛ لكل منتج وظيفة محددة للعناية بالأسنان واللثة ورائحة الفم.
          </p>
        </div>

        {/* 3 Individual Product Cards on Seamless Pure White */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PACK_PRODUCTS.map((product) => {
            const isSelected = product.id === selectedProductId;

            return (
              <article
                key={product.id}
                onClick={() => handleSelectProduct(product.id, product.name)}
                className={`group cursor-pointer rounded-3xl bg-white p-6 flex flex-col justify-between transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-[#5B9144] shadow-[0_20px_46px_-22px_rgba(31,36,33,0.16)]'
                    : 'border border-[#1F2421]/8 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(31,36,33,0.12)]'
                }`}
              >
                <div>
                  {/* Pure White Seamless Studio Image */}
                  <div className="aspect-square w-full bg-white flex items-center justify-center p-2 mb-5 overflow-hidden">
                    <SafeImage
                      src={product.image}
                      alt={product.alt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-2 text-xs text-[#5C665F] mb-2 tabular-nums-ar">
                    <span className="font-semibold text-[#5B9144]">{product.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.subtitle}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#1F2421] mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm font-semibold text-[#467633] mb-2.5">
                    {product.roleTitle}
                  </p>

                  <p className="text-sm leading-[1.75] text-[#5C665F] mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1F2421]/8 space-y-3">
                  <p className="text-xs leading-relaxed text-[#5C665F]">
                    <span className="font-semibold text-[#1F2421]">الاستعمال: </span>
                    {product.howToUse}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOrderNow(product.name);
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-xs sm:text-sm font-semibold rounded-full transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#5B9144] text-white hover:bg-[#467633]'
                        : 'border border-[#5B9144] text-[#1F2421] hover:bg-[#5B9144] hover:text-white'
                    }`}
                  >
                    <span>اطلب الآن ({STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel})</span>
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
