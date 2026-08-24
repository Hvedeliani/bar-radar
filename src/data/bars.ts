export type BarLocation = {
  id: string
  name: string
  description: string
  address: string

  latitude: number
  longitude: number

  featured?: boolean
}

export const bars: BarLocation[] = [
  {
    id: 'welcome',
    name: 'THE WELCOME BAR',
    description: 'Коктейльный бар в историческом центре.',
    address: 'проспект Мира, 78',
    latitude: 56.01225,
    longitude: 92.872136,
    featured: true,
  },

  {
    id: 'shtab',
    name: 'SHTAB BAR',
    description: 'Бар в центре Красноярска.',
    address: 'проспект Мира, 86',
    latitude: 56.0119,
    longitude: 92.865163,
    featured: true,
  },

  {
    id: 'papas',
    name: "ПАПА'S BEER GARAGE",
    description: 'Гастропаб, гриль и пиво.',
    address: 'проспект Мира, 91',
    latitude: 56.011164,
    longitude: 92.857128,
    featured: true,
  },

  {
    id: 'soho',
    name: 'SOHO BAR',
    description: 'Бар и ресторан в историческом центре.',
    address: 'проспект Мира, 45',
    latitude: 56.01205,
    longitude: 92.875478,
  },

  {
    id: 'delo',
    name: 'ДЕЛО НЕ В ТЕБЕ',
    description: 'Бар с живой музыкой и танцполом.',
    address: 'проспект Мира, 79',
    latitude: 56.011399,
    longitude: 92.863208,
  },

  {
    id: 'fire-ice',
    name: 'ОГОНЬ И ЛЁД',
    description: 'Гриль-бар и ресторан.',
    address: 'улица Кирова, 19',
    latitude: 56.0108,
    longitude: 92.863558,
  },

  {
    id: 'moloko',
    name: 'MOLOKO LOUNGE',
    description: 'Лаундж-бар в центре города.',
    address: 'улица Парижской Коммуны, 2а',
    latitude: 56.008388,
    longitude: 92.882435,
  },

  {
    id: 'hamburg',
    name: 'ЗАЛЕЧЬ НА ДНО В ГАМБУРГ',
    description: 'Паб в историческом центре.',
    address: 'улица Сурикова, 12/6',
    latitude: 56.010484,
    longitude: 92.877751,
  },

  {
    id: 'harats',
    name: "HARAT'S PUB",
    description: 'Паб в центре Красноярска.',
    address: 'улица Перенсона, 29',
    latitude: 56.012466,
    longitude: 92.866244,
  },

  {
    id: '5hours',
    name: '5HOURS LOUNGE',
    description: 'Бар и lounge-пространство.',
    address: 'проспект Мира, 27',
    latitude: 56.012471,
    longitude: 92.892457,
  },
]