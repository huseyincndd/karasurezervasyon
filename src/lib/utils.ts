// Tailwind class'larını merge etmek için
export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(' ');
}

// Tarih formatlama
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

// Kısa tarih formatlama
export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

// Saat formatlama
export function formatTime(time: string): string {
  return time;
}

// Tarih ve saat birleştirme
export function formatDateTime(date: Date, time: string): string {
  return `${formatShortDate(date)} ${time}`;
}

// Durum rengi getir
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
}

// Durum metni getir
export function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    pending: 'Beklemede',
    confirmed: 'Onaylandı',
    cancelled: 'İptal Edildi',
    completed: 'Tamamlandı',
  };
  return texts[status] || status;
}

// Rol metni getir
export function getRoleText(role: string): string {
  const texts: Record<string, string> = {
    customer: 'Müşteri',
    employee: 'Çalışan',
    admin: 'Yönetici',
  };
  return texts[role] || role;
}

