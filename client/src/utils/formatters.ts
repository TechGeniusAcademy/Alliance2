/**
 * Format number as currency (KZT)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-KZ', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' ₸';
}

/**
 * Format price range
 */
export function formatPriceRange(from: number, to: number): string {
  return `${formatCurrency(from)} - ${formatCurrency(to)}`;
}

/**
 * Format date in locale format
 */
export function formatDate(date: string | Date, locale: string = 'ru'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

/**
 * Format date as relative time (e.g., "2 часа назад")
 */
export function formatRelativeTime(date: string | Date, locale: string = 'ru'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (diffMins < 60) {
    return rtf.format(-diffMins, 'minute');
  } else if (diffHours < 24) {
    return rtf.format(-diffHours, 'hour');
  } else if (diffDays < 7) {
    return rtf.format(-diffDays, 'day');
  } else {
    return formatDate(d, locale);
  }
}

/**
 * Format number with suffix (e.g., 2500 -> "2.5K")
 */
export function formatNumberShort(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
}

/**
 * Format rating (e.g., 4.9)
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

/**
 * Format phone number
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/);
  if (match) {
    return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`;
  }
  return phone;
}

/**
 * Format duration in days
 */
export function formatDuration(days: number, locale: string = 'ru'): string {
  const labels: Record<string, Record<string, string>> = {
    ru: { one: 'день', few: 'дня', many: 'дней' },
    kk: { one: 'күн', few: 'күн', many: 'күн' },
    en: { one: 'day', few: 'days', many: 'days' },
  };

  const rules = new Intl.PluralRules(locale);
  const category = rules.select(days);
  const label = labels[locale]?.[category] || labels.ru[category];

  return `${days} ${label}`;
}

/**
 * Format experience in years
 */
export function formatExperience(years: number, locale: string = 'ru'): string {
  const labels: Record<string, Record<string, string>> = {
    ru: { one: 'год', few: 'года', many: 'лет' },
    kk: { one: 'жыл', few: 'жыл', many: 'жыл' },
    en: { one: 'year', few: 'years', many: 'years' },
  };

  const rules = new Intl.PluralRules(locale);
  const category = rules.select(years);
  const label = labels[locale]?.[category] || labels.ru[category];

  return `${years} ${label}`;
}
