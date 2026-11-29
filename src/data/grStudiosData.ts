export type ServiceCategory = 'cortes' | 'barba' | 'vip';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  price: number;
  duration: string;
  badge?: string;
  description: string;
  includes: string[];
}

export interface BarberItem {
  id: string;
  name: string;
  role: string;
  badgeLabel: string;
  specialty: string;
  experience: string;
  bio: string;
  tags: string[];
}

export interface PackageItem {
  id: string;
  tag: string;
  serviceId: string;
  title: string;
  subtitle: string;
  price: number;
  duration: string;
  image: string;
  pills: { label: string; tone: 'gold' | 'white' }[];
  details: {
    incluye: string[];
    preparacion: string[];
    idealPara: string;
  };
}

export interface LookbookItem {
  id: string;
  title: string;
  styleTag: string;
  caption: string;
  barber: string;
  image: string;
  span: 'large' | 'tall' | 'wide' | 'square';
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  rating: number;
  quote: string;
  date: string;
}

export const GR_BUSINESS = {
  brand: 'GR Studios Barbería',
  shortBrand: 'GR Studios',
  est: 'EST. 2026',
  concept: 'Expert Barber • Maestría, elegancia y precisión de autor en El Viñedo.',
  handle: '@grstudiove',
  instagramUrl: 'https://instagram.com/grstudiove',
  phoneDisplay: '+58 424-4141382',
  phoneHref: 'tel:+584244141382',
  whatsappUrl: 'https://wa.me/584244141382',
  addressLine1: 'C.C. Caissa, Av. 106, El Viñedo',
  addressNote: 'Al lado de Carnicería La Victoriana',
  city: 'Valencia, Estado Carabobo, Venezuela',
  hours: 'Lunes a Domingo · 9:00 a.m. a 12:00 a.m.',
  liveBadge: 'ABIERTO HASTA LAS 12:00 AM',
  mapQuery: 'C.C. Caissa, Av. 106, El Viñedo, Valencia, Carabobo, Venezuela',
};

export const MARQUEE_ITEMS = [
  'EXPERT BARBER',
  'ESTILO DE AUTOR',
  'EL VIÑEDO · VALENCIA',
  'SKIN FADE DE PRECISIÓN',
  'TOALLA CALIENTE & OZONO',
  'ABIERTO HASTA LAS 12:00 AM',
];

export const AMENITIES = [
  {
    id: 'diagnostico',
    title: 'Asesoría Personalizada',
    description: 'Analizamos fisonomía, remolinos y textura antes del primer corte.',
  },
  {
    id: 'toalla',
    title: 'Toalla Caliente',
    description: 'Compresas aromáticas para relajar el rostro y preparar la piel.',
  },
  {
    id: 'ozono',
    title: 'Vapor de Ozono',
    description: 'Hidratación profunda que suaviza el vello facial y purifica poros.',
  },
  {
    id: 'bebida',
    title: 'Bebida de Cortesía',
    description: 'Espresso recién hecho o bebida fría durante tu atención en silla.',
  },
  {
    id: 'acabado',
    title: 'Acabado de Lujo',
    description: 'Ceras mate, aceites esenciales y tónicos de primera línea.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-signature',
    name: 'Corte Signature GR',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 15,
    duration: '45 min',
    badge: 'Más pedido',
    description:
      'Diagnóstico capilar, corte de precisión a tijera y máquina, lavado revitalizante y styling profesional.',
    includes: ['Diagnóstico capilar', 'Lavado refrescante', 'Styling profesional'],
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade / Degradado 0.0',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 14,
    duration: '40 min',
    description:
      'Degradado limpio con shaver y navaja, transición impecable y texturizado superior.',
    includes: ['Degradado cero', 'Texturizado superior', 'Definición de contornos'],
  },
  {
    id: 'corte-barba-combo',
    name: 'Corte & Barba Clásico',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 22,
    duration: '70 min',
    badge: 'Favorito GR',
    description:
      'Combinación insignia de corte a medida y perfilado geométrico de barba con doble toalla caliente.',
    includes: ['Corte completo', 'Toalla caliente aromática', 'Bálsamo hidratante'],
  },
  {
    id: 'perfilado-navaja',
    name: 'Afeitado & Perfilado a Navaja',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 10,
    duration: '30 min',
    description:
      'Perfilado clásico a navaja libre con compresa tibia, espuma densa y tónico calmante.',
    includes: ['Compresa tibia', 'Espuma artesanal', 'Tónico refrescante'],
  },
  {
    id: 'tratamiento-barba',
    name: 'Tratamiento Hidratante de Barba',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 12,
    duration: '35 min',
    description:
      'Nutrición profunda con aceites esenciales, cepillado estructurante y diseño limpio de contornos.',
    includes: ['Aceites esenciales', 'Masaje facial', 'Perfilado de contorno'],
  },
  {
    id: 'experiencia-gr-vip',
    name: 'Experiencia GR VIP',
    category: 'vip',
    categoryLabel: 'Experiencias VIP',
    price: 35,
    duration: '90 min',
    badge: 'VIP Total',
    description:
      'Corte Signature, barba completa, limpieza facial con vapor de ozono, mascarilla negra y bebida de cortesía.',
    includes: ['Corte + Barba integral', 'Vapor de ozono & mascarilla', 'Bebida de cortesía'],
  },
];

export const SERVICE_TABS: { id: 'todos' | ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'barba', label: 'Barba & Afeitado' },
  { id: 'vip', label: 'Experiencias VIP' },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'pkg-1',
    tag: 'PAQUETE 01',
    serviceId: 'corte-signature',
    title: 'Corte Signature GR',
    subtitle: 'Sastrería capilar clásica y moderna con lavado y acabado de larga duración.',
    price: 15,
    duration: '45 min',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '45 minutos', tone: 'white' },
      { label: 'Más pedido', tone: 'gold' },
    ],
    details: {
      incluye: [
        'Asesoría según tipo de rostro y textura',
        'Corte completo a tijera y máquina de alta precisión',
        'Lavado refrescante y secado estructurado',
        'Acabado con cera mate o pomada profesional',
      ],
      preparacion: ['Disponible todos los días de 9:00 a.m. a 12:00 a.m.'],
      idealPara: 'Quienes buscan un corte limpio, elegante y fácil de mantener.',
    },
  },
  {
    id: 'pkg-2',
    tag: 'PAQUETE 02',
    serviceId: 'skin-fade',
    title: 'Skin Fade 0.0',
    subtitle: 'Degradado de alto contraste, taper o mid fade con navaja milimétrica.',
    price: 14,
    duration: '40 min',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '40 minutos', tone: 'white' },
      { label: 'Alta precisión', tone: 'gold' },
    ],
    details: {
      incluye: [
        'Low, Mid o High Skin Fade con shaver profesional',
        'Texturizado de zona superior a tijera',
        'Marcado nítido de frente, patillas y nuca',
        'Polvo de volumen para acabado impecable',
      ],
      preparacion: ['Recomendado retocar cada 10–14 días'],
      idealPara: 'Crops modernos, tapers limpios y estilos definidos.',
    },
  },
  {
    id: 'pkg-3',
    tag: 'PAQUETE 03',
    serviceId: 'corte-barba-combo',
    title: 'Corte & Barba Clásico',
    subtitle: 'La dupla insignia de GR Studios con toalla caliente y perfilado a navaja.',
    price: 22,
    duration: '70 min',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '70 minutos', tone: 'white' },
      { label: 'Favorito GR', tone: 'gold' },
    ],
    details: {
      incluye: [
        'Corte Signature GR o Skin Fade completo',
        'Diseño y simetría de barba a navaja',
        'Doble toalla caliente aromática',
        'Aceite hidratante y bálsamo suavizante',
      ],
      preparacion: ['Bebida de cortesía incluida durante la sesión'],
      idealPara: 'Lucir impecable para el trabajo, eventos o salidas en Valencia.',
    },
  },
  {
    id: 'pkg-4',
    tag: 'PAQUETE 04',
    serviceId: 'experiencia-gr-vip',
    title: 'Experiencia GR VIP',
    subtitle: 'Sesión integral con vapor de ozono, mascarilla facial y atención total.',
    price: 35,
    duration: '90 min',
    image:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '90 minutos', tone: 'white' },
      { label: 'VIP Total', tone: 'gold' },
    ],
    details: {
      incluye: [
        'Corte Signature + diseño completo de barba',
        'Vapor de ozono y exfoliación facial profunda',
        'Mascarilla purificante black mask',
        'Masaje relajante y bebida de cortesía',
      ],
      preparacion: ['Ideal en horario nocturno o fines de semana'],
      idealPara: 'Una renovación completa de pies a cabeza en El Viñedo.',
    },
  },
];

export const BARBERS: BarberItem[] = [
  {
    id: 'ramon-garcia',
    name: 'Ramon García',
    role: 'Founder & Expert Barber',
    badgeLabel: 'FOUNDER · EXPERT',
    specialty: 'Cortes clásicos de autor, fades limpios y asesoría de imagen',
    experience: 'Especialista Principal',
    bio: 'Al frente de GR Studios Barbería en El Viñedo, combina precisión artesanal, detalle y elegancia en cada silla.',
    tags: ['Corte Signature', 'Skin Fade', 'Asesoría', 'Experiencia VIP'],
  },
  {
    id: 'barbero-2',
    name: 'Barbero 2',
    role: 'Expert Barber',
    badgeLabel: 'EXPERT BARBER',
    specialty: 'Degradados de precisión, perfilado a navaja y cuidado de barba',
    experience: 'Especialista en Fades & Barba',
    bio: 'Atención dedicada en degradados modernos, simetría facial y acabado con toalla caliente hasta la medianoche.',
    tags: ['Skin Fade', 'Navaja Libre', 'Toalla Caliente', 'Barba Pro'],
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Corte Signature GR',
    styleTag: 'Precisión Clásica',
    caption: 'Estructura limpia a tijera y acabado elegante.',
    barber: 'Ramon García',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85',
    span: 'large',
  },
  {
    id: 'look-2',
    title: 'Skin Fade 0.0',
    styleTag: 'Degradado Pro',
    caption: 'Transición milimétrica sin líneas visibles.',
    barber: 'Barbero 2',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    span: 'tall',
  },
  {
    id: 'look-3',
    title: 'Herramientas de Autor',
    styleTag: 'GR Studios',
    caption: 'Instrumental calibrado para cada trazo.',
    barber: 'GR Studios',
    image:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    span: 'square',
  },
  {
    id: 'look-4',
    title: 'Perfilado & Ozono',
    styleTag: 'Toalla Caliente',
    caption: 'Navaja libre, vapor y recuperación facial.',
    barber: 'Barbero 2',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    span: 'square',
  },
  {
    id: 'look-5',
    title: 'Salón El Viñedo',
    styleTag: 'C.C. Caissa',
    caption: 'Abiertos todos los días hasta la medianoche.',
    barber: 'Av. 106, Valencia',
    image:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1200&q=85',
    span: 'wide',
  },
  {
    id: 'look-6',
    title: 'Sesiones Nocturnas',
    styleTag: 'Hasta 12:00 AM',
    caption: 'Ambiente exclusivo y cero apuros a cualquier hora.',
    barber: '@grstudiove',
    image:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=85',
    span: 'wide',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Carlos Mendoza',
    service: 'Experiencia GR VIP',
    rating: 5,
    quote:
      'Venir a las 10 de la noche en El Viñedo y recibir este nivel de atención con vapor de ozono es otro nivel. Excelente estudio en Valencia.',
    date: 'Hace 2 días',
  },
  {
    id: 'rev-2',
    author: 'Andrés Salcedo',
    service: 'Skin Fade / Degradado 0.0',
    rating: 5,
    quote:
      'El degradado quedó exacto a la primera. Cero filas gracias al calendario web y un ambiente de lujo.',
    date: 'Hace 5 días',
  },
  {
    id: 'rev-3',
    author: 'Rafael Herrera',
    service: 'Afeitado & Perfilado a Navaja',
    rating: 5,
    quote:
      'Súper fácil de llegar en el C.C. Caissa, al lado de La Victoriana. La atención con toalla caliente es impecable.',
    date: 'Hace 1 semana',
  },
  {
    id: 'rev-4',
    author: 'Luis Miguel Páez',
    service: 'Corte & Barba Clásico',
    rating: 5,
    quote:
      'La atención de Ramon García y el nivel de detalle en cada corte hacen que valga totalmente la pena.',
    date: 'Hace 2 semanas',
  },
];

export const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
  '20:00',
  '21:30',
  '22:30',
];

export function toLocalIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatIsoReadable(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const dateObj = new Date(y, (m || 1) - 1, d || 1);
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  return `${days[dateObj.getDay()]} ${String(d).padStart(2, '0')} ${months[(m || 1) - 1]} ${y}`;
}

export interface MonthDayCell {
  iso: string;
  dayNum: number;
  isPast: boolean;
  isToday: boolean;
}

export function getMonthGrid(year: number, monthIndex: number): {
  monthLabel: string;
  cells: (MonthDayCell | null)[];
} {
  const fullMonths = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ];

  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayIso = toLocalIsoDate(todayMidnight);

  const firstDay = new Date(year, monthIndex, 1);
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells: (MonthDayCell | null)[] = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    const d = new Date(year, monthIndex, day);
    const iso = toLocalIsoDate(d);
    cells.push({
      iso,
      dayNum: day,
      isPast: d < todayMidnight,
      isToday: iso === todayIso,
    });
  }

  return {
    monthLabel: `${fullMonths[monthIndex]} ${year}`,
    cells,
  };
}
