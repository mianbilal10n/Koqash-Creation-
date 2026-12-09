import { BUSINESS_CONFIG } from '../config/businessConfig';

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadEventIcs(params: {
  title: string;
  dateStr: string;
  description: string;
}): void {
  const cleanDate = params.dateStr.replace(/-/g, '');
  if (!/^\d{8}$/.test(cleanDate)) return;

  // Next day for all-day DTEND in ICS format
  const year = Number(cleanDate.slice(0, 4));
  const month = Number(cleanDate.slice(4, 6)) - 1;
  const day = Number(cleanDate.slice(6, 8));
  const endDateObj = new Date(Date.UTC(year, month, day + 1));
  const endDate =
    String(endDateObj.getUTCFullYear()) +
    String(endDateObj.getUTCMonth() + 1).padStart(2, '0') +
    String(endDateObj.getUTCDate()).padStart(2, '0');

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const sanitize = (str: string) =>
    str.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Koqash Creations//Event Save the Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:koqash-${cleanDate}-${Date.now()}@koqashcreations.pk`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${endDate}`,
    `SUMMARY:${sanitize(params.title)}`,
    `DESCRIPTION:${sanitize(params.description)}`,
    `LOCATION:${sanitize(BUSINESS_CONFIG.fullAddress)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `koqash-creations-${cleanDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
