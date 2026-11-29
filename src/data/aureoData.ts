export type ServiceCategory = 'cortes' | 'barba' | 'vip';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  price: number;
  duration: string;
  description: string;
}

export interface BarberItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  caption: string;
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

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-signature',
    name: 'Corte Signature',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 25,
    duration: '45 min',
    description:
      'Diagnóstico capilar, corte a tijera y máquina de precisión, lavado revitalizante y styling con productos de autor.',
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade / Degradado',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 22,
    duration: '40 min',
    description:
      'Degradado milimétrico a navaja o shaver con transición limpia, texturizado superior y acabado mate natural.',
  },
  {
    id: 'corte-barba-ritual',
    name: 'Corte & Barba Ritual',
    category: 'cortes',
    categoryLabel: 'Cortes',
    price: 40,
    duration: '75 min',
    description:
      'Nuestro servicio insignia: corte personalizado combinado con perfilado de barba, toalla caliente y bálsamo hidratante.',
  },
  {
    id: 'perfilado-navaja',
    name: 'Perfilado a Navaja con Toalla Caliente',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 18,
    duration: '30 min',
    description:
      'Afeitado tradicional con doble compresa de toalla caliente aromática, espuma densa y loción calmante post-afeitado.',
  },
  {
    id: 'tratamiento-barba',
    name: 'Tratamiento de Barba con Aceites Esenciales',
    category: 'barba',
    categoryLabel: 'Barba & Afeitado',
    price: 20,
    duration: '35 min',
    description:
      'Nutrición profunda con aceites botánicos de cedro y bergamota, cepillado estructurante y diseño de contornos.',
  },
  {
    id: 'ritual-aureo-completo',
    name: 'Ritual Aureo Completo',
    category: 'vip',
    categoryLabel: 'Experiencias VIP',
    price: 55,
    duration: '90 min',
    description:
      'Corte, barba, exfoliación facial con vapor de ozono, mascarilla purificante y bebida de cortesía.',
  },
];

export const SERVICE_TABS: { id: 'todos' | ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'barba', label: 'Barba & Afeitado' },
  { id: 'vip', label: 'Experiencias VIP' },
];

export const BARBERS: BarberItem[] = [
  {
    id: 'mateo-vargas',
    name: 'Mateo Vargas',
    role: 'Director Creativo',
    specialty: 'Sastrería capilar, cortes clásicos y diseño de imagen',
    experience: '12 años de experiencia',
    bio: 'Formado en Milán y Madrid, lidera la dirección técnica de AUREO con enfoque en proporciones y caída natural.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'julian-rossi',
    name: 'Julián Rossi',
    role: 'Especialista en Navaja & Clásicos',
    specialty: 'Afeitado tradicional, toalla caliente y perfilado geométrico',
    experience: '9 años de experiencia',
    bio: 'Maestro del ritual clásico de navaja libre, vapor aromático y recuperación dérmica para barbas exigentes.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'dante-morales',
    name: 'Dante Morales',
    role: 'Experto en Fades & Texturas',
    specialty: 'Skin fades de alto contraste, crops texturizados y freestyle',
    experience: '7 años de experiencia',
    bio: 'Precisión quirúrgica en transiciones limpias, volúmenes modernos y acabados duraderos.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Ritual de Tijera',
    caption: 'Precisión artesanal en cada sección',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    span: 'large',
  },
  {
    id: 'look-2',
    title: 'Degradado Limpio',
    caption: 'Transiciones suaves sin líneas visibles',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80',
    span: 'tall',
  },
  {
    id: 'look-3',
    title: 'Herramientas Japonesas',
    caption: 'Acero forjado y navajas equilibradas',
    image:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80',
    span: 'square',
  },
  {
    id: 'look-4',
    title: 'Perfilado de Autor',
    caption: 'Vapor de ozono y aceites esenciales',
    image:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80',
    span: 'square',
  },
  {
    id: 'look-5',
    title: 'El Salón',
    caption: 'Luz tenue, cuero negro y calma',
    image:
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1200&q=80',
    span: 'wide',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sebastián Alcázar',
    service: 'Ritual Aureo Completo',
    rating: 5,
    quote:
      'No es solo un corte, es desconectar noventa minutos. El vapor de ozono y la atención al detalle de Mateo están a otro nivel.',
    date: 'Hace 4 días',
  },
  {
    id: 'rev-2',
    author: 'Alejandro Quiroga',
    service: 'Skin Fade / Degradado',
    rating: 5,
    quote:
      'Dante logró exactamente la textura que buscaba sin tener que explicarlo dos veces. El degradado se mantiene impecable semanas después.',
    date: 'Hace 1 semana',
  },
  {
    id: 'rev-3',
    author: 'Fernando Villalobos',
    service: 'Perfilado a Navaja con Toalla Caliente',
    rating: 5,
    quote:
      'El ambiente oscuro, la música y el afeitado clásico de Julián convierten la visita en un ritual obligado cada viernes.',
    date: 'Hace 2 semanas',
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

export function getUpcomingDates(): { iso: string; dayName: string; dayNum: string; month: string }[] {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const result: { iso: string; dayName: string; dayNum: string; month: string }[] = [];
  const base = new Date();

  for (let i = 0; i < 6; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    result.push({
      iso: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'Hoy' : days[d.getDay()],
      dayNum: String(d.getDate()).padStart(2, '0'),
      month: months[d.getMonth()],
    });
  }

  return result;
}
