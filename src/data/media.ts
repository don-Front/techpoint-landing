/**
 * Прямые URL Unsplash с фиксированными размерами (стабильнее для продакшена).
 * При сбое загрузки срабатывает SafeImage → /placeholder.png
 */
export const IMAGES = {
  heroBg:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2400&q=85',
  heroPhone:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85',
  heroTablet:
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
  catalog: {
    phone:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
    headphones:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    watch:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    tablet:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85',
    speaker:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e2?auto=format&fit=crop&w=900&q=85',
    charger:
      'https://images.unsplash.com/photo-1583863601322-2d5800dfd234?auto=format&fit=crop&w=900&q=85',
    vacuum:
      'https://images.unsplash.com/photo-1558317374-d5fcd57712fc?auto=format&fit=crop&w=900&q=85',
    monitor:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
  },
  reviews: {
    a: 'https://images.unsplash.com/photo-1573496359142-b8d87734a21a?auto=format&fit=crop&w=256&h=256&q=80',
    b: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&h=256&q=80',
    c: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&h=256&q=80',
    d: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
  },
} as const

export const PLACEHOLDER_SRC = '/placeholder.png'
