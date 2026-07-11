export interface MenuItem {
  id: string
  name: string
  subtitle: string
  description: string
  ingredients: string[]
  price: string
  emoji: string
  gradient: string
  accentColor: string
  tag: string
}

export const menuItems: MenuItem[] = [
  {
    id: 'normal',
    name: 'Limonada Normal',
    subtitle: 'Natural & Refrescante',
    description:
      'La clásica que nunca falla. Limones frescos exprimidos al momento, agua pura y un toque de dulzor natural. Simple, honesta y deliciosa.',
    ingredients: [
      'Limón',
      'Agua natural o agua mineral',
      'Azúcar',
      'Hielo',
    ],
    price: '$35',
    emoji: '🍋',
    gradient: 'from-lemon via-yellow-300 to-lemon-dark',
    accentColor: 'bg-lemon',
    tag: 'Clásica',
  },
  {
    id: 'blueberry',
    name: 'Limonada BlueBerry',
    subtitle: 'Frutos del Bosque',
    description:
      'Una explosión de sabor donde el limón se encuentra con arándanos selectos. Color vibrante, aroma intenso y frescura que enamora.',
    ingredients: [
      'Limón',
      'Agua natural o mineral',
      'Azúcar',
      'Hielo',
      'Jarabe BlueBerry',
    ],
    price: '$75',
    emoji: '🫐',
    gradient: 'from-tropical-purple via-blue-400 to-tropical-blue',
    accentColor: 'bg-tropical-blue',
    tag: 'Popular',
  },
  {
    id: 'dragon-fruit',
    name: 'Limonada DragonFrut',
    subtitle: 'Pitaya Tropical',
    description:
      'Exótica y visualmente espectacular. La pitaya aporta su dulzura suave mientras el limón le da ese toque ácido perfecto. ¡Una experiencia única!',
    ingredients: [
      'Limón',
      'Agua natural o agua mineral',
      'Azúcar',
      'Hielo',
      'Fruta de dragon',
    ],
    price: '$50',
    emoji: '🐉',
    gradient: 'from-tropical-pink via-fuchsia-400 to-rose-400',
    accentColor: 'bg-tropical-pink',
    tag: 'Especial',
  },
]
