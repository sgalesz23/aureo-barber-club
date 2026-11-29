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
  availability: string;
  nextSlot: string;
  bio: string;
  tags: string[];
  image: string;
  gallery: string[];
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
  pills: { label: string; tone: 'emerald' | 'terracotta' | 'sand' }[];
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

export const MARQUEE_ITEMS = [
  'CORTE SIGNATURE',
  'AFEITADO CLÁSICO',
  'TOALLA CALIENTE',
  'ESTILO URBANO',
  'VAPOR DE OZONO',
  'ACEITES BOTÁNICOS',
];

export const AMENITIES = [
  {
    id: 'diagnostico',
    title: 'Diagnóstico Capilar',
    description: 'Evaluamos tu tipo de cabello, remolinos y estructura facial antes de empezar.',
  },
  {
    id: 'toalla',
    title: 'Toalla Caliente',
    description: 'Compresas de algodón con aroma a eucalipto para abrir poros y relajar.',
  },
  {
    id: 'ozono',
    title: 'Vapor de Ozono',
    description: 'Hidratación profunda que suaviza el vello facial y purifica la piel.',
  },
  {
    id: 'bebida',
    title: 'Bebida de Cortesía',
    description: 'Espresso recién molido, té matcha frío o destilado artesanal en tu turno.',
  },
  {
    id: 'botanica',
    title: 'Acabado Botánico',
    description: 'Ceras mate, aceites de cedro y tónicos calmantes sin parabenos ni alcohol.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-signature',
    name: 'Corte Signature',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 25,
    duration: '45 min',
    badge: 'Más pedido',
    description:
      'Diagnóstico de fisonomía, corte a tijera y máquina de alta precisión, lavado botánico y styling personalizado.',
    includes: ['Diagnóstico capilar', 'Lavado revitalizante', 'Acabado con cera mate'],
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade / Degradado',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 22,
    duration: '40 min',
    description:
      'Degradado milimétrico a navaja o shaver con transición limpia, texturizado superior y definición de contornos.',
    includes: ['Degradado cero', 'Texturizado a tijera', 'Limpieza de nuca a navaja'],
  },
  {
    id: 'corte-barba-ritual',
    name: 'Corte & Barba Clásico',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 40,
    duration: '75 min',
    badge: 'Favorito del club',
    description:
      'La combinación insignia de la casa: corte a medida con diseño de barba, doble toalla caliente y bálsamo hidratante.',
    includes: ['Corte completo', 'Toalla caliente aromática', 'Bálsamo de sándalo y cedro'],
  },
  {
    id: 'perfilado-navaja',
    name: 'Perfilado a Navaja con Toalla Caliente',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 18,
    duration: '30 min',
    description:
      'Afeitado tradicional con doble compresa de eucalipto, espuma densa batida a mano y loción calmante post-afeitado.',
    includes: ['Compresa de eucalipto', 'Espuma artesanal', 'Tónico frío calmante'],
  },
  {
    id: 'tratamiento-barba',
    name: 'Tratamiento de Barba con Aceites Esenciales',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 20,
    duration: '35 min',
    description:
      'Hidratación profunda con aceites orgánicos de bergamota y romero, cepillado estructurante y perfilado limpio.',
    includes: ['Aceites esenciales cálidos', 'Masaje facial relajante', 'Perfilado de contorno'],
  },
  {
    id: 'ritual-aureo-completo',
    name: 'Experiencia Aureo VIP',
    category: 'vip',
    categoryLabel: 'Experiencias VIP',
    price: 55,
    duration: '90 min',
    badge: 'Experiencia VIP',
    description:
      'Corte, diseño de barba, exfoliación facial con vapor de ozono, mascarilla de carbón activo y bebida de cortesía.',
    includes: ['Corte + Barba integral', 'Vapor de ozono & exfoliación', 'Bebida de cortesía'],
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
    title: 'Corte Signature',
    subtitle: 'Sastrería capilar clásica y contemporánea con lavado y styling mate.',
    price: 25,
    duration: '45 min',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '45 minutos', tone: 'emerald' },
      { label: 'Más pedido', tone: 'terracotta' },
    ],
    details: {
      incluye: [
        'Asesoría de forma craneal y estilo',
        'Corte completo a tijera japonesa y máquina',
        'Lavado con shampoo de menta y romero',
        'Peinado con cera mate o pomada soluble',
      ],
      preparacion: ['Asistir con cabello seco o ligeramente húmedo', 'Bebida de cortesía incluida'],
      idealPara: 'Quienes buscan un corte versátil que envejezca bien semana tras semana.',
    },
  },
  {
    id: 'pkg-2',
    tag: 'PAQUETE 02',
    serviceId: 'skin-fade',
    title: 'Skin Fade Urbano',
    subtitle: 'Degradado milimétrico a navaja con textura superior limpia.',
    price: 22,
    duration: '40 min',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '40 minutos', tone: 'emerald' },
      { label: 'Alta precisión', tone: 'sand' },
    ],
    details: {
      incluye: [
        'Fade bajo, medio o alto con shaver de precisión',
        'Texturizado de corona a tijera dentada',
        'Perfilado limpio en patillas y nuca',
        'Polvo texturizante o arcilla mate',
      ],
      preparacion: ['Ideal renovar cada 12–15 días para mantener el contraste'],
      idealPara: 'Estilos modernos, crops texturizados y degradados de alto contraste.',
    },
  },
  {
    id: 'pkg-3',
    tag: 'PAQUETE 03',
    serviceId: 'corte-barba-ritual',
    title: 'Corte & Barba Clásico',
    subtitle: 'Nuestro combo insignia con doble toalla caliente y perfilado a navaja.',
    price: 40,
    duration: '75 min',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '75 minutos', tone: 'emerald' },
      { label: 'Favorito del club', tone: 'terracotta' },
    ],
    details: {
      incluye: [
        'Corte Signature o Skin Fade completo',
        'Diseño geométrico de barba según mandíbula',
        'Doble toalla caliente con aceite de eucalipto',
        'Bálsamo hidratante de sándalo y cedro',
      ],
      preparacion: ['Incluye espresso, té frío o agua mineral'],
      idealPara: 'Mantener armonía perfecta entre cabello y barba en una sola sesión.',
    },
  },
  {
    id: 'pkg-4',
    tag: 'PAQUETE 04',
    serviceId: 'ritual-aureo-completo',
    title: 'Experiencia Aureo VIP',
    subtitle: 'La sesión total: corte, barba, vapor de ozono y exfoliación facial.',
    price: 55,
    duration: '90 min',
    image:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85',
    pills: [
      { label: '90 minutos', tone: 'emerald' },
      { label: 'Experiencia VIP', tone: 'terracotta' },
    ],
    details: {
      incluye: [
        'Corte de autor + diseño integral de barba',
        'Sesión de vapor de ozono y exfoliación facial',
        'Mascarilla purificante de carbón activado',
        'Masaje craneal relajante y bebida de cortesía',
      ],
      preparacion: ['Recomendamos reservar con anticipación los fines de semana'],
      idealPara: 'Ocasiones especiales, eventos o desconexión total de fin de semana.',
    },
  },
];

export const BARBERS: BarberItem[] = [
  {
    id: 'mateo-vargas',
    name: 'Mateo Vargas',
    role: 'Director Creativo',
    badgeLabel: '12 AÑOS · DIRECTOR',
    specialty: 'Sastrería capilar, cortes clásicos y asesoría de imagen',
    experience: '12 años de experiencia',
    availability: '2 turnos hoy',
    nextSlot: '16:30',
    bio: 'Formado entre Madrid y Ciudad de México, lidera la dirección técnica de AUREO buscando caída natural y elegancia sin esfuerzo.',
    tags: ['Tijera Clásica', 'Asesoría Facial', 'Executive Cut', 'Editorial'],
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'julian-rossi',
    name: 'Julián Rossi',
    role: 'Especialista en Navaja & Clásicos',
    badgeLabel: '9 AÑOS · NAVAJA LIBRE',
    specialty: 'Afeitado tradicional, toalla caliente y perfilado geométrico',
    experience: '9 años de experiencia',
    availability: '3 turnos hoy',
    nextSlot: '15:00',
    bio: 'Maestro del afeitado clásico a navaja libre, compresas herbales y recuperación dérmica para barbas densas.',
    tags: ['Navaja Libre', 'Toalla Caliente', 'Vapor Ozono', 'Barba Larga'],
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    id: 'dante-morales',
    name: 'Dante Morales',
    role: 'Experto en Fades & Texturas',
    badgeLabel: '7 AÑOS · SKIN FADE',
    specialty: 'Skin fades de precisión, crops texturizados y estilos urbanos',
    experience: '7 años de experiencia',
    availability: '4 turnos hoy',
    nextSlot: '12:30',
    bio: 'Precisión milimétrica en degradados limpios, volúmenes modernos y acabados naturales que perduran.',
    tags: ['Skin Fade', 'Textured Crop', 'Taper', 'Contornos'],
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85',
    ],
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Sastrería a Tijera',
    styleTag: 'Corte Signature',
    caption: 'Textura orgánica y caída natural trabajada sección por sección.',
    barber: 'Mateo Vargas',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85',
    span: 'large',
  },
  {
    id: 'look-2',
    title: 'Degradado de Precisión',
    styleTag: 'Skin Fade',
    caption: 'Transición limpia sin líneas marcadas y definición superior.',
    barber: 'Dante Morales',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85',
    span: 'tall',
  },
  {
    id: 'look-3',
    title: 'Acero & Tradición',
    styleTag: 'Herramientas',
    caption: 'Tijeras japonesas y navajas equilibradas para un trazo exacto.',
    barber: 'Equipo AUREO',
    image:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    span: 'square',
  },
  {
    id: 'look-4',
    title: 'Afeitado a Navaja',
    styleTag: 'Toalla Caliente',
    caption: 'Vapor de eucalipto y aceites esenciales de bergamota y cedro.',
    barber: 'Julián Rossi',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    span: 'square',
  },
  {
    id: 'look-5',
    title: 'El Salón del Club',
    styleTag: 'Atmósfera',
    caption: 'Madera cálida, iluminación íntima y una pausa real en tu semana.',
    barber: 'Polanco',
    image:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1200&q=85',
    span: 'wide',
  },
  {
    id: 'look-6',
    title: 'Estación Privada',
    styleTag: 'Club Privado',
    caption: 'Sillones de cuero y luz pensada para distinguir cada detalle.',
    barber: 'AUREO Club',
    image:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=85',
    span: 'wide',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sebastián Alcázar',
    service: 'Experiencia Aureo VIP',
    rating: 5,
    quote:
      'No es solo un corte, es desconectar noventa minutos. El vapor de ozono y el nivel de detalle de Mateo están en otra liga.',
    date: 'Hace 4 días',
  },
  {
    id: 'rev-2',
    author: 'Alejandro Quiroga',
    service: 'Skin Fade / Degradado',
    rating: 5,
    quote:
      'Dante captó exactamente la textura que buscaba a la primera. El degradado sigue viéndose limpio dos semanas después.',
    date: 'Hace 1 semana',
  },
  {
    id: 'rev-3',
    author: 'Fernando Villalobos',
    service: 'Perfilado a Navaja con Toalla Caliente',
    rating: 5,
    quote:
      'El ambiente verde oscuro con iluminación cálida, la música y el afeitado de Julián hacen que cada visita sea una gran experiencia.',
    date: 'Hace 2 semanas',
  },
  {
    id: 'rev-4',
    author: 'Nicolás Ibarra',
    service: 'Corte & Barba Clásico',
    rating: 5,
    quote:
      'La puntualidad y la bebida de cortesía suman muchísimo. Sales renovado, sin prisas y con un perfilado impecable.',
    date: 'Hace 3 semanas',
  },
];

export const TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
  '20:30',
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
  // Convert Sunday=0..Saturday=6 into Monday-first index (0=Mon..6=Sun)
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

export function getUpcomingDates(
  count = 14
): { iso: string; dayName: string; dayNum: string; month: string; fullLabel: string }[] {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const result: { iso: string; dayName: string; dayNum: string; month: string; fullLabel: string }[] = [];
  const base = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dayName = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : days[d.getDay()];
    const dayNum = String(d.getDate()).padStart(2, '0');
    const month = months[d.getMonth()];
    result.push({
      iso: toLocalIsoDate(d),
      dayName,
      dayNum,
      month,
      fullLabel: `${dayName} ${dayNum} ${month}`,
    });
  }

  return result;
}
