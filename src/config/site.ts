const env = import.meta.env;

export const siteConfig = {
  title:
    env.VITE_WEBSITE_TITLE ??
    'Ozmnsoftware — Web, E-Commerce & Mobile Solutions',
  description:
    env.VITE_WEBSITE_DESCRIPTION ??
    'Ozmnsoftware ile modern web siteleri, e-ticaret platformları ve mobil uygulamalar geliştirin.',
  domain: env.VITE_PRODUCTION_DOMAIN ?? 'https://ozmnsoftware.com',
  companyName: env.VITE_COMPANY_NAME ?? 'OZMN SOFTWARE',
  email: env.VITE_COMPANY_EMAIL ? env.VITE_COMPANY_EMAIL.trim() : 'ozmnsoftware@outlook.com',
  phone: env.VITE_COMPANY_PHONE ?? '',
  location: env.VITE_COMPANY_LOCATION ?? 'İstanbul, Türkiye',
  whatsappNumber: env.VITE_WHATSAPP_NUMBER ? env.VITE_WHATSAPP_NUMBER.trim() : '905452644585',
  enableParticles: env.VITE_ENABLE_PARTICLES !== 'false',
  enableCustomCursor: env.VITE_ENABLE_CUSTOM_CURSOR !== 'false',
  enableSmoothScroll: env.VITE_ENABLE_SMOOTH_SCROLL !== 'false',
} as const;

export function getWhatsAppUrl(message = 'Merhaba, bir proje hakkında görüşmek istiyorum.') {
  const raw = siteConfig.whatsappNumber.replace(/[^\d+]/g, '');
  if (!raw || raw.includes('X')) return null;
  const digits = raw.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
