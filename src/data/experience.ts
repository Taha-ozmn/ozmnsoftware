export type SceneId = 'hero' | 'web' | 'ecommerce' | 'mobile' | 'cta';

export const scenes = [
  {
    id: 'hero' as const,
    label: 'Hero',
    range: [0, 0.18] as const,
  },
  {
    id: 'web' as const,
    label: 'Web',
    range: [0.18, 0.4] as const,
  },
  {
    id: 'ecommerce' as const,
    label: 'E-Commerce',
    range: [0.4, 0.62] as const,
  },
  {
    id: 'mobile' as const,
    label: 'Mobile',
    range: [0.62, 0.84] as const,
  },
  {
    id: 'cta' as const,
    label: 'Contact',
    range: [0.84, 1] as const,
  },
];

export const services = {
  web: {
    title: 'KURUMSAL WEB SİTESİ',
    price: 7500,
    priceLabel: '7.500 TL',
    subtitle: 'Modern ve profesyonel dijital vitrin.',
    description:
      'Markanızın dijital dünyadaki ilk izlenimini güçlü bir deneyime dönüştürüyoruz.',
    note: 'Domain / alan adı dahil değildir.',
  },
  ecommerce: {
    title: 'E-TİCARET',
    price: 29000,
    priceLabel: '29.000 TL+',
    subtitle: 'Başlangıç fiyatı',
    description: 'Satış odaklı, modern ve ölçeklenebilir e-ticaret deneyimleri.',
    note: 'Proje kapsamına göre fiyatlandırma değişebilir.',
  },
  mobile: {
    title: 'MOBİL UYGULAMA',
    price: 39000,
    priceLabel: '39.000 TL+',
    subtitle: 'Başlangıç fiyatı',
    description: 'Fikrinizi güçlü bir mobil deneyime dönüştürüyoruz.',
    platform: 'iOS • Android',
    note: 'API, App Store / Google Play ve üçüncü taraf servis ücretleri dahil değildir.',
  },
} as const;

export const heroCopy = {
  brand: 'OZMN SOFTWARE',
  headline: 'DİJİTAL DENEYİMLER İNŞA EDİYORUZ.',
  sub: 'WEB • E-COMMERCE • MOBILE',
} as const;

export const ctaCopy = {
  title: 'BİR FİKRİN VAR MI?',
  subtitle: 'HAYDİ ONU BİRLİKTE İNŞA EDELİM.',
  primary: 'PROJENİ BAŞLAT →',
  secondary: 'WHATSAPP\'TAN ULAŞ →',
} as const;

export const footerCopy = {
  brand: 'OZMN SOFTWARE',
  line: 'WEB • E-COMMERCE • MOBILE',
  rights: '© 2026 Ozmnsoftware. All rights reserved.',
} as const;

/** Camera keyframes along the cinematic path (position + lookAt) */
export const cameraPath = [
  { progress: 0, position: [0, 0.2, 6] as const, lookAt: [0, 0, 0] as const },
  { progress: 0.18, position: [0, 0.1, 4.2] as const, lookAt: [0, 0, -1] as const },
  { progress: 0.3, position: [0.4, 0.15, -2] as const, lookAt: [0, 0, -8] as const },
  { progress: 0.4, position: [0, 0.1, -6] as const, lookAt: [0, 0, -10] as const },
  { progress: 0.52, position: [-0.3, 0.2, -14] as const, lookAt: [0, 0, -18] as const },
  { progress: 0.62, position: [0, 0.1, -18] as const, lookAt: [0, 0, -22] as const },
  { progress: 0.74, position: [0.25, 0.15, -26] as const, lookAt: [0, 0, -30] as const },
  { progress: 0.84, position: [0, 0.2, -30] as const, lookAt: [0, 0, -34] as const },
  { progress: 1, position: [0, 0.4, -36] as const, lookAt: [0, 0, -38] as const },
];

export const scenePositions = {
  hero: [0, 0, 0] as const,
  web: [0, 0, -10] as const,
  ecommerce: [0, 0, -20] as const,
  mobile: [0, 0, -30] as const,
  cta: [0, 0, -38] as const,
};
