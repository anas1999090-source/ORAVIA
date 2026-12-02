const packStudioImg = '/assets/oravia-pack-white.jpg';
const powderStudioImg = '/assets/oravia-powder-white.jpg';
const miskalGelStudioImg = '/assets/miskal-gel-white.jpg';
const bambooBrushStudioImg = '/assets/bamboo-brush-white.jpg';

export interface PackProduct {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  roleTitle: string;
  description: string;
  howToUse: string;
  image: string;
  alt: string;
}

export interface PackBenefitPoint {
  index: string;
  title: string;
  description: string;
  side: 'start' | 'end';
}

export interface ReviewPlaceholder {
  id: string;
  slotLabel: string;
  customerPlaceholder: string;
  cityPlaceholder: string;
  quotePlaceholder: string;
}

export interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export const STORE_CONFIG = {
  brandName: 'ORAVIA',
  brandTaglineArabic: 'العناية الطبيعية بالفم والأسنان',
  packName: 'باك ORAVIA المتكامل للعناية بالفم والأسنان (3 قطع)',
  currencyCode: 'MAD',
  currencyLabel: 'درهم',
  priceMAD: 149,
  shippingLabel: 'توصيل مجاني لجميع مدن المغرب',
  deliveryNote: 'توصيل مجاني لجميع مدن المغرب · الدفع عند الاستلام',
  whatsappNumber: '212774776387',
  packStudioImage: packStudioImg,
  packStudioAlt:
    'باك ORAVIA الكامل: فرشاة الخيزران الطبيعية، بودرة أورافيا 50 غ، ومعجون الأعشاب مسكال على خلفية بيضاء نظيفة',
};

export const HERO_PACK_BULLETS = [
  {
    title: 'العناية بالفم والأسنان',
    detail: 'روتين متكامل من 3 قطع طبيعية للاستخدام الصباحي والمسائي.',
  },
  {
    title: 'تبييض الأسنان',
    detail: 'يساعد على إزالة التصبغات السطحية واستعادة إشراقة الابتسامة بلطف.',
  },
  {
    title: 'إزالة رائحة الفم والعناية باللثة',
    detail: 'تركيبة عشبية بالأراك وحبة البركة تمنح اللثة راحة وانتعاشاً يدوم.',
  },
];

export const PACK_ABOUT_POINTS: PackBenefitPoint[] = [
  {
    index: '01',
    title: 'تبييض لطيف للأسنان',
    description:
      'تعمل بودرة أورافيا (50 غ) على تنظيف السطح الخارجي للأسنان والمساعدة في تقليل آثار القهوة والشاي بلطف.',
    side: 'start',
  },
  {
    index: '02',
    title: 'العناية باللثة والانتعاش',
    description:
      'جل مسكال العشبي بخلاصة الأراك وحبة البركة يمنح اللثة عناية يومية مريحة ويزيل الروائح غير المرغوبة.',
    side: 'start',
  },
  {
    index: '03',
    title: 'فرشاة خيزران طبيعية 100%',
    description:
      'مقبض خيزران مريح وشعيرات ناعمة تحترم مينا الأسنان واللثة في كل تنظيف يومي.',
    side: 'end',
  },
  {
    index: '04',
    title: 'توصيل مجاني لجميع المدن',
    description:
      'احصل على الباك الكامل بـ 149 درهم فقط شامل التوصيل المجاني والدفع نقداً عند الاستلام.',
    side: 'end',
  },
];

export const PACK_PRODUCTS: PackProduct[] = [
  {
    id: 'oravia-powder',
    index: '01',
    name: 'بودرة أورافيا الطبيعية للأسنان',
    subtitle: 'الوزن الصافي: 50 غرام',
    roleTitle: 'الدور: تبييض الأسنان وتنظيف التصبغات',
    description:
      'بودرة ناعمة مصممة لتلميع الأسنان بلطف وتخفيف التصبغات السطحية الناتجة عن القهوة والشاي، مما يمنح ابتسامتك مظهراً أنظف وأكثر إشراقاً.',
    howToUse: 'اغمس الفرشاة المبللة برفق في البودرة ونظف لمدة دقيقتين ثم اشطف بالماء.',
    image: powderStudioImg,
    alt: 'عبوة بودرة أورافيا الطبيعية للعناية بالفم 50 غرام',
  },
  {
    id: 'miskal-gel',
    index: '02',
    name: 'معجون الأعشاب مسكال (MISKAL Herbal Gel)',
    subtitle: 'الأراك وحبة البركة',
    roleTitle: 'الدور: العناية باللثة وإزالة رائحة الفم',
    description:
      'جل أسنان عشبي غني بخلاصة الأراك (المسواك) وحبة البركة، يساعد على تهدئة اللثة والعناية بها ويمنح الفم رائحة طبيعية منعشة تدوم.',
    howToUse: 'يُستخدم يومياً صباحاً ومساءً لتنظيف الأسنان والعناية باللثة وإنعاش النفس.',
    image: miskalGelStudioImg,
    alt: 'أنبوب جل الأسنان العشبي مسكال بالأراك وحبة البركة',
  },
  {
    id: 'bamboo-brush',
    index: '03',
    name: 'فرشاة أسنان الخيزران الطبيعية',
    subtitle: 'قابلة للتحلل 100% · علبة أنيقة',
    roleTitle: 'الدور: تنظيف لطيف ومتوازن للأسنان واللثة',
    description:
      'فرشاة مصنوعة من الخيزران الطبيعي بشعيرات ناعمة ومصممة للوصول المريح بين الأسنان دون قسوة على اللثة، وتأتي في علبتها الكرتونية الأنيقة.',
    howToUse: 'تُستخدم يومياً مع جل مسكال أو بودرة أورافيا وتُجفف بعد كل استعمال.',
    image: bambooBrushStudioImg,
    alt: 'فرشاة أسنان الخيزران الطبيعية مع علبتها القابلة للتحلل البيولوجي',
  },
];

export const MOROCCAN_CITIES = [
  'الدار البيضاء',
  'الرباط',
  'مراكش',
  'طنجة',
  'فاس',
  'أكادير',
  'مكناس',
  'وجدة',
  'القنيطرة',
  'تطوان',
  'المحمدية',
  'تمارة',
  'سلا',
  'بني ملال',
  'الناظور',
  'آسفي',
  'الجديدة',
  'خريبكة',
  'العيون',
  'مدينة أخرى',
] as const;

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: 'slot-1',
    slotLabel: 'نموذج تقييم 01 · قابل للتعديل',
    customerPlaceholder: '[اسم العميل أو العميلة]',
    cityPlaceholder: '[المدينة · مثال: الدار البيضاء]',
    quotePlaceholder:
      'مساحة مخصصة لإضافة رأي حقيقي لعميل بعد تجربة باك ORAVIA الكامل (بودرة أورافيا + جل مسكال + فرشاة الخيزران).',
  },
  {
    id: 'slot-2',
    slotLabel: 'نموذج تقييم 02 · قابل للتعديل',
    customerPlaceholder: '[اسم العميل أو العميلة]',
    cityPlaceholder: '[المدينة · مثال: الرباط]',
    quotePlaceholder:
      'مساحة مخصصة لإضافة تقييم حقيقي حول تبييض الأسنان والانتعاش اليومي وراحة اللثة.',
  },
  {
    id: 'slot-3',
    slotLabel: 'نموذج تقييم 03 · قابل للتعديل',
    customerPlaceholder: '[اسم العميل أو العميلة]',
    cityPlaceholder: '[المدينة · مثال: مراكش]',
    quotePlaceholder:
      'مساحة مخصصة لإضافة انطباع عميل حقيقي حول التوصيل المجاني وتجربة الدفع عند الاستلام.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pack-contents',
    index: '01',
    question: 'ماذا يتضمن باك ORAVIA الكامل؟',
    answer:
      'يتضمن الباك ثلاث قطع متكاملة: بودرة أورافيا الطبيعية للأسنان (50 غ) للمساعدة على التبييض اللطيف، معجون الأعشاب مسكال بالأراك وحبة البركة للعناية باللثة وإزالة رائحة الفم، وفرشاة أسنان الخيزران الطبيعية في علبتها الأنيقة.',
  },
  {
    id: 'faq-usage',
    index: '02',
    question: 'كيف أستعمل المنتجات الثلاثة معاً بشكل يومي؟',
    answer:
      'يُستخدم جل الأعشاب مسكال مع فرشاة الخيزران يومياً صباحاً ومساءً لتنظيف الأسنان واللثة وإنعاش النفس، وتُضاف بودرة أورافيا ضمن الروتين المنتظم للمساعدة على تفتيح التصبغات السطحية بلطف.',
  },
  {
    id: 'faq-safety',
    index: '03',
    question: 'هل منتجات الباك مخصصة للعناية اليومية؟',
    answer:
      'نعم، الباك مصمم للعناية اليومية والتجميلية بالفم والأسنان وإزالة الروائح غير المرغوب فيها. وفي حال وجود التهابات حادة أو مشاكل طبية بالأسنان يُنصح دائماً باستشارة طبيب الأسنان.',
  },
  {
    id: 'faq-shipping',
    index: '04',
    question: 'كم سعر الباك وهل التوصيل مجاني لجميع المدن؟',
    answer:
      'سعر الباك الكامل (3 قطع) هو 149 درهم فقط، والتوصيل مجاني 100% لجميع مدن المغرب دون أي مصاريف إضافية.',
  },
  {
    id: 'faq-payment',
    index: '05',
    question: 'كيف يتم تأكيد الطلب والدفع؟',
    answer:
      'عند الضغط على "اطلب الآن" تنتقل مباشرة إلى صفحة استمارة الطلب وتظهر سلة مشترياتك مقيدة بالباك، وبمجرد ملء المدينة والعنوان يتم تحويلك إلى واتساب لتأكيد التوصيل المجاني والدفع نقداً عند الاستلام.',
  },
];
