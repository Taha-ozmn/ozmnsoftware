export type SceneId =
  | 'hero'
  | 'web'
  | 'ecommerce'
  | 'mobile'
  | 'qr'
  | 'custom'
  | 'cta';

export const scenes = [
  { id: 'hero' as const, label: 'Hero', range: [0, 0.12] as const },
  { id: 'web' as const, label: 'Web', range: [0.12, 0.26] as const },
  { id: 'ecommerce' as const, label: 'E-Commerce', range: [0.26, 0.4] as const },
  { id: 'mobile' as const, label: 'Mobile', range: [0.4, 0.54] as const },
  { id: 'qr' as const, label: 'QR Menu', range: [0.54, 0.68] as const },
  { id: 'custom' as const, label: 'Custom', range: [0.68, 0.84] as const },
  { id: 'cta' as const, label: 'İletişim', range: [0.84, 1] as const },
];

export type ServiceCopy = {
  title: string;
  price: number;
  priceLabel: string;
  subtitle: string;
  description: string;
  note: string;
  platform?: string;
  quoteOnly?: boolean;
};

export const services = {
  web: {
    title: 'KURUMSAL WEB SİTESİ',
    price: 8000,
    priceLabel: '8.000 TL',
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
    note:
      'Domain, ödeme altyapısı ücretleri ve üçüncü taraf servis ücretleri dahil değildir. Proje kapsamına göre fiyatlandırma değişebilir.',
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
  qr: {
    title: 'QR MENÜ',
    price: 5000,
    priceLabel: '5.000 TL',
    subtitle: 'Restoran & cafe dijital menü sistemi.',
    description:
      'Masadan QR ile açılan, anlık güncellenebilir, çok dilli ve markanıza özel dijital menü deneyimi.',
    note: 'Hosting, domain ve SMS/ödeme entegrasyonları dahil değildir. Kapsama göre fiyat değişebilir.',
  },
  custom: {
    title: 'ÖZEL YAZILIM',
    price: 0,
    priceLabel: 'Teklif Üzerine',
    subtitle: 'İşinize özel dijital sistemler.',
    description:
      'Yönetim panelleri, otomasyon, API entegrasyonları, iç süreç yazılımları ve kurumsal araçlar — ihtiyacınıza göre sıfırdan tasarlanır.',
    note: 'Kapsam, süre ve entegrasyon ihtiyacına göre özel teklif hazırlanır.',
    quoteOnly: true,
  },
} as const satisfies Record<string, ServiceCopy>;

export const heroCopy = {
  brand: 'OZMN SOFTWARE',
  headline: 'DİJİTAL DENEYİMLER İNŞA EDİYORUZ.',
  sub: 'WEB • E-COMMERCE • MOBILE • QR MENÜ • ÖZEL YAZILIM',
} as const;

export const ctaCopy = {
  title: 'BİR FİKRİN VAR MI?',
  subtitle: 'HAYDİ ONU BİRLİKTE İNŞA EDELİM.',
  primary: 'PROJENİ BAŞLAT →',
  secondary: "WHATSAPP'TAN ULAŞ →",
} as const;

export const footerCopy = {
  brand: 'OZMN SOFTWARE',
  line: 'WEB • E-COMMERCE • MOBILE • QR • CUSTOM',
  rights: '© 2026 Ozmnsoftware. All rights reserved.',
} as const;

/** Camera keyframes along the cinematic path (position + lookAt) */
export const cameraPath = [
  { progress: 0, position: [0, 0.2, 6] as const, lookAt: [0, 0, 0] as const },
  { progress: 0.12, position: [0, 0.1, 4] as const, lookAt: [0, 0, -1] as const },
  { progress: 0.2, position: [0.35, 0.12, -2] as const, lookAt: [0, 0, -10] as const },
  { progress: 0.26, position: [0, 0.1, -8] as const, lookAt: [0, 0, -12] as const },
  { progress: 0.34, position: [-0.25, 0.15, -16] as const, lookAt: [0, 0, -20] as const },
  { progress: 0.4, position: [0, 0.1, -20] as const, lookAt: [0, 0, -24] as const },
  { progress: 0.48, position: [0.2, 0.12, -28] as const, lookAt: [0, 0, -32] as const },
  { progress: 0.54, position: [0, 0.1, -32] as const, lookAt: [0, 0, -36] as const },
  { progress: 0.62, position: [-0.2, 0.15, -40] as const, lookAt: [0, 0, -44] as const },
  { progress: 0.68, position: [0, 0.12, -44] as const, lookAt: [0, 0, -48] as const },
  { progress: 0.78, position: [0.15, 0.18, -52] as const, lookAt: [0, 0, -56] as const },
  { progress: 0.84, position: [0, 0.2, -56] as const, lookAt: [0, 0, -60] as const },
  { progress: 1, position: [0, 0.35, -62] as const, lookAt: [0, 0, -64] as const },
];

export const scenePositions = {
  hero: [0, 0, 0] as const,
  web: [0, 0, -12] as const,
  ecommerce: [0, 0, -24] as const,
  mobile: [0, 0, -36] as const,
  qr: [0, 0, -48] as const,
  custom: [0, 0, -58] as const,
  cta: [0, 0, -66] as const,
};

/** Rail / programmatic scroll stops */
export const navStops = [
  { id: 'hero', label: 'Giriş', progress: 0 },
  { id: 'web', label: 'Web', progress: 0.14 },
  { id: 'ecommerce', label: 'E-Ticaret', progress: 0.3 },
  { id: 'mobile', label: 'Mobil', progress: 0.44 },
  { id: 'qr', label: 'QR Menü', progress: 0.58 },
  { id: 'custom', label: 'Özel', progress: 0.72 },
  { id: 'contact', label: 'İletişim', progress: 0.9 },
] as const;
