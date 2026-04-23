import { clsx, type ClassValue } from 'clsx'
import { format, parseISO } from "date-fns"
import { enUS } from "date-fns/locale"
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isExportPage(pathname: string): boolean {
  return pathname.indexOf('/export') > 0
}

export const formatCurrency = (value: number): string => {
  return `€${(value / 100).toLocaleString("de-DE", { minimumFractionDigits: 2 })}`;
};
export const formatValueCurrency = (value: number, locale: string = 'en-US') => {
  return new Intl.NumberFormat(locale).format(Math.round(value));
}

export function formatDate(date: any): any {
  try {
    const parsedDate = new Date(date)
    return format(parsedDate, "MMMM do, yyyy", { locale: enUS })
  } catch (err) {
    return ""
  }
}

export function capitalizeDay(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export const removeHtmlTags = (html: string) => {
  return html.replace(/<[^>]*>/g, ""); 
};

export const capitalize = (text?: string) => {
  return text?.split('-')?.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
}

export const lowercase = (text?: string) => {
  return text?.split('-').join(' ').toLowerCase();
};

export const slugLowercase = (text?: string) => {
  return text?.toLowerCase().replace(/\s+/g, '-');
};

export const formatPhoneNumber = (phone: string) => {
  const cleaned = phone.replace(/[^0-9]/g, '');
  const hasPlus = phone.startsWith('+');
  const countryCode = cleaned.slice(0, 2);
  const restNumber = cleaned.slice(2); 

  return `+${countryCode} ${restNumber}`;
};

export const formatVnPhoneForDisplay = (phone?: string) => {
  if (!phone) return ''
  const raw = phone.trim().replace(/\s+/g, '')
  if (raw.startsWith('+84')) return raw.slice(3)
  if (raw.startsWith('0')) return raw.slice(1)
  return raw
}

export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}


export const formatTourLength = (lengths: number[], text?: string) => {
  if(lengths.length === 0) return "";
  if(lengths.length === 1) return `${lengths[0]}`;
  if(lengths.length === 2) return `${lengths.join(", ")}`;
  const allExceptLast = lengths.slice(0, -1).join(", ");
  const last = lengths[lengths.length - 1];
  return `${allExceptLast}, ${text} ${last}`;
}

export const splitIntoColumns = (arr: string[], columns: number) => {
  const results: string[][] = Array.from({ length: columns }, () => []);
  arr.forEach((item, index) => {
    results[index % columns].push(item);
  });
  return results;
} 

export const formatDateToCustom =(dateString: string) => {
  const parsedDate = parseISO(dateString);
  return {
    date: format(parsedDate, "dd MMM, yyyy"),
    day: format(parsedDate, "EEEE"),
  };
}

export const getMaxLength = (lengths: number[]) => {
  if(lengths.length === 0) return null;
  return lengths.length === 1 ? lengths[0] : Math.max(...lengths)
}

export const formatVnPhoneToE164 = (raw: string) => {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('84')) return `+${digits}`
  if (digits.startsWith('0')) return `+84${digits.slice(1)}`
  return `+${digits}`
}

export const scrollToId = (id: string, duration = 2500) => {
  window.dispatchEvent(new CustomEvent('render-sections'));

  setTimeout(() => {
    const element = document.getElementById(id);
    if (!element) return;

    const start = window.scrollY;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const isScrollingDown = elementPosition > start;
    const offset = isScrollingDown ? 0 : (window.innerWidth < 1024 ? 64 : 100);

    const offsetPosition = elementPosition - offset;
    const distance = offsetPosition - start;

    if (Math.abs(distance) < 5) return;

    let startTime: number | null = null;

    const easeInOutCubic = (t: number) => 
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const nextScroll = start + distance * easeInOutCubic(progress);
        window.scrollTo(0, nextScroll);

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };

    requestAnimationFrame(animate);
  }, 100);
};