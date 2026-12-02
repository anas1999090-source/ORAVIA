import { PACK_ABOUT_POINTS, STORE_CONFIG } from '../config/store';
import { BotanicalDivider } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

export function PackOverviewSection() {
  const startPoints = PACK_ABOUT_POINTS.filter((p) => p.side === 'start');
  const endPoints = PACK_ABOUT_POINTS.filter((p) => p.side === 'end');

  return (
    <section id="pack-overview" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-2xl sm:text-4xl font-bold text-[#1F2421] mb-2"
          >
            لماذا باك ORAVIA المتكامل؟
          </h2>
          <BotanicalDivider />
          <p className="text-sm sm:text-base text-[#5C665F] leading-relaxed mt-3">
            ثلاث خطوات متناغمة تمنحك العناية اليومية بالفم، تفتيحاً لطيفاً للأسنان، وحماية وانتعاشاً للثة.
          </p>
        </div>

        {/* 4-Point Symmetric Composition around Pure-White Centered Pack Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Start Column (01 & 02) */}
          <div className="order-2 lg:order-1 lg:col-span-4 space-y-8">
            {startPoints.map((point) => (
              <div key={point.index} className="text-right">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-2xl font-bold text-[#DCE8D9] select-none tabular-nums-ar">
                    {point.index}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#1F2421]">
                    {point.title}
                  </h3>
                </div>
                <p className="text-sm leading-[1.8] text-[#5C665F]">{point.description}</p>
              </div>
            ))}
          </div>

          {/* Center Seamless White Pack Visual */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center">
            <div className="w-[260px] sm:w-[310px] aspect-square bg-white flex items-center justify-center">
              <SafeImage
                src={STORE_CONFIG.packStudioImage}
                alt={STORE_CONFIG.packStudioAlt}
                fallbackTitle="ORAVIA Pack"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* End Column (03 & 04) */}
          <div className="order-3 lg:col-span-4 space-y-8">
            {endPoints.map((point) => (
              <div key={point.index} className="text-right">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-2xl font-bold text-[#DCE8D9] select-none tabular-nums-ar">
                    {point.index}
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#1F2421]">
                    {point.title}
                  </h3>
                </div>
                <p className="text-sm leading-[1.8] text-[#5C665F]">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
