import { BUSINESS_CONFIG } from '../config/businessConfig';

export type WhatsAppContext =
  | 'general'
  | 'birthday'
  | 'bridalShower'
  | 'babyShower'
  | 'aqiqah'
  | 'mehndi'
  | 'mayun'
  | 'freshFlowers'
  | 'freshBouquets'
  | 'chocolateBouquets'
  | 'giftBaskets'
  | 'bakeryItems'
  | 'planner'
  | 'gallery'
  | 'floating';

const CONTEXT_MESSAGES: Record<WhatsAppContext, string> = {
  general:
    'Assalam-o-Alaikum Koqash Creations! I would love to inquire about event decor, florals, or custom gifting in Faisalabad.',
  floating:
    'Assalam-o-Alaikum Koqash Creations! I am planning a special occasion and would love to discuss your services.',
  birthday:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Birthday Decor packages and theme styling.',
  bridalShower:
    'Assalam-o-Alaikum Koqash Creations! I am planning a Bridal Shower and would love to see your custom decor options.',
  babyShower:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Baby Shower decorations.',
  aqiqah:
    'Assalam-o-Alaikum Koqash Creations! I am organizing an Aqiqah Ceremony and would like decor details.',
  mehndi:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Mehndi and Mayun stage & courtyard decor.',
  mayun:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Mayun and Mehndi celebration decor.',
  freshFlowers:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Fresh Flower Arrangements for my upcoming occasion.',
  freshBouquets:
    'Assalam-o-Alaikum Koqash Creations! I would like to order / request a custom quote for a Fresh Flower Bouquet.',
  chocolateBouquets:
    'Assalam-o-Alaikum Koqash Creations! I would like to order / request a custom quote for a Chocolate Bouquet.',
  giftBaskets:
    'Assalam-o-Alaikum Koqash Creations! I would like to order / request a custom quote for a Customized Gift Basket.',
  bakeryItems:
    'Assalam-o-Alaikum Koqash Creations! I would like to inquire about Bakery Items and Custom Celebration Cakes.',
  planner:
    'Assalam-o-Alaikum Koqash Creations! Here are my event plan details:',
  gallery:
    'Assalam-o-Alaikum Koqash Creations! I saw your portfolio gallery and would like to book a similar aesthetic.',
};

export function getContextMessage(context: WhatsAppContext, customMessage?: string): string {
  if (customMessage && customMessage.trim().length > 0) {
    return customMessage;
  }
  return CONTEXT_MESSAGES[context] ?? CONTEXT_MESSAGES.general;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsAppClick(context: WhatsAppContext, message: string): void {
  if (typeof window === 'undefined') return;

  const detail = {
    event: 'koqash_whatsapp_click',
    context,
    messagePreview: message.slice(0, 120),
    whatsappNumber: BUSINESS_CONFIG.whatsappNumber,
    timestamp: new Date().toISOString(),
  };

  window.dispatchEvent(new CustomEvent('koqash_whatsapp_click', { detail }));

  const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(detail);
  }
}

export interface PlannerSubmission {
  occasion: string;
  eventDate: string;
  guestCount: string;
  styleMood: string;
  fullName: string;
  phone: string;
  notes: string;
}

export function formatPlannerWhatsAppMessage(data: PlannerSubmission): string {
  const lines = [
    'Assalam-o-Alaikum Koqash Creations!',
    'I would like to book / discuss an event with the following details:',
    '',
    `• Occasion: ${data.occasion}`,
    `• Event Date: ${data.eventDate}`,
    `• Estimated Guests: ${data.guestCount}`,
    `• Style Mood: ${data.styleMood}`,
    `• Name: ${data.fullName}`,
    `• Contact Number: ${data.phone}`,
  ];
  if (data.notes.trim()) {
    lines.push(`• Notes: ${data.notes.trim()}`);
  }
  lines.push('', 'Looking forward to crafting something memorable together.');
  return lines.join('\n');
}
