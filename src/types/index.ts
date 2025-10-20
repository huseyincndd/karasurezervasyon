// Kullanıcı rolleri
export type UserRole = 'customer' | 'employee' | 'admin';

// Kullanıcı tipi
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  createdAt: Date;
}

// Rezervasyon durumu
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

// Rezervasyon tipi
export interface Reservation {
  id: string;
  userId: string;
  employeeId?: string; // Hangi çalışan ile görüşme
  title: string;
  description?: string;
  date: Date;
  startTime: string; // Format: "HH:MM"
  endTime: string;   // Format: "HH:MM"
  status: ReservationStatus;
  createdAt: Date;
  updatedAt: Date;
}

// Zaman slotu
export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  employeeId?: string;
}

// Takvim günü
export interface CalendarDay {
  date: Date;
  isToday: boolean;
  isSelected: boolean;
  hasReservations: boolean;
  availableSlots: number;
}

// Çalışan müsaitlik durumu
export interface EmployeeAvailability {
  employeeId: string;
  employeeName: string;
  date: Date;
  availableSlots: TimeSlot[];
}

// Hizmet tipi (opsiyonel - gelecekte eklenebilir)
export interface ServiceType {
  id: string;
  name: string;
  duration: number; // dakika cinsinden
  description?: string;
}

