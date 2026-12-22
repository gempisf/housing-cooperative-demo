/**
 * ============================================================
 *  projects.ts — المشاريع السكنية
 * ============================================================
 * لإضافة مشروع: انسخ أحد العناصر وغيّر القيم.
 *  - `slug`: يظهر في الرابط /projects/<slug> (إنجليزي، بدون مسافات، فريد)
 *  - `status`: registration-open | under-construction | completed | upcoming
 *  - `type`: apartments | villas | mixed
 *  - `progress`: رقم من 0 إلى 100
 *  - `featured: true` يعرض المشروع في الصفحة الرئيسية
 *  - الصور: روابط صور تجريبية؛ استبدلها بصور المشروع الفعلية (أو ضعها في /public)
 * كل البيانات والأسعار تجريبية.
 */
import type { Project, ProjectStatus, ProjectType } from '@/types';
const IMG = {
  tower: '/images/facade.webp',
  glass: '/images/court.webp',
  villa: '/images/villa.webp',
  complex: '/images/street.webp',
  living: '/images/living.webp',
  house: '/images/homes.webp',
  modern: '/images/dining.webp',
  interior: '/images/living.webp',
  home2: '/images/court.webp',
  apartments: '/images/tower.webp',
};

/** عناوين الحالات وتصنيفها اللوني (info / success / warning / neutral) */
export const projectStatusMeta: Record<
  ProjectStatus,
  { label: string; tone: 'success' | 'info' | 'warning' | 'neutral' }
> = {
  'registration-open': { label: 'التسجيل مفتوح', tone: 'success' },
  'under-construction': { label: 'قيد الإنشاء', tone: 'info' },
  upcoming: { label: 'قريباً', tone: 'warning' },
  completed: { label: 'مكتمل', tone: 'neutral' },
};

export const projectTypeLabels: Record<ProjectType, string> = {
  apartments: 'شقق سكنية',
  villas: 'فلل',
  mixed: 'شقق وفلل',
};

export const projects: Project[] = [
  {
    id: 'p1',
    slug: 'yasmin-gardens',
    name: 'حدائق الياسمين',
    city: 'المنطقة الشمالية',
    district: 'حي الياسمين',
    address: 'شارع الحدائق، المنطقة الشمالية',
    type: 'apartments',
    status: 'registration-open',
    summary: 'مجمع شقق حول حدائق مشتركة وممرات للمشاة، التسجيل مفتوح للأعضاء.',
    description: [
      'يضم المشروع عمارات سكنية منخفضة الارتفاع تحيط بحديقة مركزية وممرات مشاة، بتصميم يعطي كل وحدة تهوية وإضاءة طبيعية جيدة.',
      'يتوفر في المشروع موقف مظلل ومساحات لعب للأطفال ومصلى ومحال خدمية في الطابق الأرضي.',
    ],
    image: IMG.tower,
    gallery: [IMG.tower, IMG.living, IMG.apartments],
    progress: 35,
    totalUnits: 240,
    availableUnits: 86,
    delivery: 'الربع الرابع 2028',
    features: ['حديقة مركزية', 'مواقف مظللة', 'ملاعب أطفال', 'مصلى', 'محال خدمية', 'حراسة وكاميرات مراقبة'],
    unitTypes: [
      {
        id: 'u1',
        name: 'شقة غرفتين',
        area: 85,
        bedrooms: 2,
        total: 100,
        available: 40,
        startingPrice: 520000,
      },
      {
        id: 'u2',
        name: 'شقة ثلاث غرف',
        area: 112,
        bedrooms: 3,
        total: 100,
        available: 34,
        startingPrice: 690000,
      },
      {
        id: 'u3',
        name: 'شقة أربع غرف',
        area: 140,
        bedrooms: 4,
        total: 40,
        available: 12,
        startingPrice: 850000,
      },
    ],
    featured: true,
  },
  {
    id: 'p2',
    slug: 'al-wahat-residence',
    name: 'مجمع الواحة السكني',
    city: 'المنطقة الشرقية',
    district: 'حي الواحة',
    address: 'طريق الواحة، المنطقة الشرقية',
    type: 'mixed',
    status: 'under-construction',
    summary: 'مجمع متكامل يجمع الشقق والفلل مع خدمات ومساحات خضراء، وأعمال البناء متقدمة.',
    description: [
      'مجمع سكني متكامل يجمع عمارات وفلل متلاصقة حول ساحة رئيسية، مع مدخلين منفصلين لتخفيف الازدحام.',
      'وصلت أعمال الهيكل الإنشائي إلى مرحلة متقدمة، وتُنشر صور المتابعة دورياً للأعضاء.',
    ],
    image: IMG.glass,
    gallery: [IMG.glass, IMG.complex, IMG.interior],
    progress: 68,
    totalUnits: 320,
    availableUnits: 41,
    delivery: 'الربع الثاني 2027',
    features: ['ساحة مركزية', 'مدخلان للمجمع', 'مواقف متعددة الطوابق', 'نادٍ رياضي', 'مساحات خضراء'],
    unitTypes: [
      {
        id: 'u1',
        name: 'شقة ثلاث غرف',
        area: 120,
        bedrooms: 3,
        total: 200,
        available: 25,
        startingPrice: 740000,
      },
      {
        id: 'u2',
        name: 'فيلا متلاصقة',
        area: 210,
        bedrooms: 4,
        total: 120,
        available: 16,
        startingPrice: 1250000,
      },
    ],
    featured: true,
  },
  {
    id: 'p3',
    slug: 'al-rabwa-villas',
    name: 'فلل الربوة',
    city: 'المنطقة الغربية',
    district: 'حي الربوة',
    address: 'طريق الربوة، المنطقة الغربية',
    type: 'villas',
    status: 'upcoming',
    summary: 'فلل عائلية بمساحات أرض رحبة، يُعلن عن فتح التسجيل قريباً.',
    description: [
      'مشروع فلل عائلية على قطع أرض متوسطة المساحة، بشوارع داخلية هادئة ومساحات للمشاة.',
      'المشروع في مرحلة التخطيط، وستُعلن تفاصيل الوحدات والأسعار عند فتح التسجيل.',
    ],
    image: IMG.villa,
    gallery: [IMG.villa, IMG.modern, IMG.home2],
    progress: 0,
    totalUnits: 60,
    availableUnits: 60,
    delivery: '2029 (متوقع)',
    features: ['حدائق خاصة', 'شوارع داخلية هادئة', 'مواقف لسيارتين', 'نادٍ للحي'],
    unitTypes: [
      { id: 'u1', name: 'فيلا أربع غرف', area: 260, bedrooms: 4, total: 40, available: 40 },
      { id: 'u2', name: 'فيلا خمس غرف', area: 320, bedrooms: 5, total: 20, available: 20 },
    ],
    featured: true,
  },
  {
    id: 'p4',
    slug: 'al-nour-towers',
    name: 'أبراج النور',
    city: 'المنطقة الوسطى',
    district: 'وسط المدينة',
    address: 'شارع النور، المنطقة الوسطى',
    type: 'apartments',
    status: 'completed',
    summary: 'أبراج مكتملة في قلب المدينة، تبقّت وحدات محدودة.',
    description: [
      'برجان سكنيان قريبان من الخدمات والمواصلات، سُلّمت معظم وحداتهما لأصحابها.',
      'تتوفر حالياً وحدات محدودة للأعضاء المؤهلين.',
    ],
    image: IMG.apartments,
    gallery: [IMG.apartments, IMG.living, IMG.tower],
    progress: 100,
    totalUnits: 180,
    availableUnits: 6,
    delivery: 'تم التسليم 2025',
    features: ['قرب المواصلات', 'مصاعد حديثة', 'موقف تحت الأرض', 'أمن على مدار الساعة'],
    unitTypes: [
      {
        id: 'u1',
        name: 'شقة غرفتين',
        area: 90,
        bedrooms: 2,
        total: 100,
        available: 4,
        startingPrice: 610000,
      },
      {
        id: 'u2',
        name: 'شقة ثلاث غرف',
        area: 125,
        bedrooms: 3,
        total: 80,
        available: 2,
        startingPrice: 790000,
      },
    ],
    featured: false,
  },
  {
    id: 'p5',
    slug: 'zaytoun-homes',
    name: 'مساكن الزيتون',
    city: 'المنطقة الشمالية',
    district: 'حي الزيتون',
    address: 'شارع الزيتون، المنطقة الشمالية',
    type: 'apartments',
    status: 'under-construction',
    summary: 'عمارات سكنية اقتصادية قرب المدارس والمراكز الصحية.',
    description: [
      'مشروع شقق بأحجام عملية وأسعار مدروسة للأسر الشابة، قريب من المدارس والمراكز الصحية.',
      'أعمال البناء تسير وفق الجدول المعلن.',
    ],
    image: IMG.complex,
    gallery: [IMG.complex, IMG.interior, IMG.glass],
    progress: 52,
    totalUnits: 150,
    availableUnits: 34,
    delivery: 'الربع الرابع 2027',
    features: ['قرب المدارس', 'مواقف مجانية', 'سطح مشترك', 'حديقة صغيرة'],
    unitTypes: [
      {
        id: 'u1',
        name: 'شقة غرفتين',
        area: 78,
        bedrooms: 2,
        total: 90,
        available: 22,
        startingPrice: 450000,
      },
      {
        id: 'u2',
        name: 'شقة ثلاث غرف',
        area: 102,
        bedrooms: 3,
        total: 60,
        available: 12,
        startingPrice: 590000,
      },
    ],
    featured: false,
  },
  {
    id: 'p6',
    slug: 'al-salam-quarter',
    name: 'حي السلام التعاوني',
    city: 'المنطقة الشرقية',
    district: 'حي السلام',
    address: 'طريق السلام، المنطقة الشرقية',
    type: 'mixed',
    status: 'completed',
    summary: 'حي مكتمل سُلّمت وحداته بالكامل لأعضاء الجمعية.',
    description: [
      'حي سكني مكتمل يعدّ تجربة الجمعية الأولى في المشاريع الكبيرة، وقد سُلّمت جميع وحداته.',
      'يُعرض هنا ضمن أعمال الجمعية السابقة.',
    ],
    image: IMG.house,
    gallery: [IMG.house, IMG.home2, IMG.modern],
    progress: 100,
    totalUnits: 400,
    availableUnits: 0,
    delivery: 'تم التسليم 2024',
    features: ['مدرسة قريبة', 'سوق مصغّر', 'حدائق عامة', 'ممرات دراجات'],
    unitTypes: [
      { id: 'u1', name: 'شقة ثلاث غرف', area: 115, bedrooms: 3, total: 300, available: 0 },
      { id: 'u2', name: 'فيلا متلاصقة', area: 200, bedrooms: 4, total: 100, available: 0 },
    ],
    featured: false,
  },
];

/** قوائم الفلاتر تُشتق تلقائياً من المشاريع أعلاه */
export const projectCities: string[] = Array.from(new Set(projects.map((p) => p.city)));
