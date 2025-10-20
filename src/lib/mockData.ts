import { User, Reservation, TimeSlot } from '@/types';

// Mock kullanıcılar
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@karasu.com',
    name: 'Ahmet Yılmaz',
    role: 'admin',
    phone: '+90 555 123 4567',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    email: 'calisan@karasu.com',
    name: 'Ayşe Demir',
    role: 'employee',
    phone: '+90 555 234 5678',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    email: 'musteri@example.com',
    name: 'Mehmet Kaya',
    role: 'customer',
    phone: '+90 555 345 6789',
    createdAt: new Date('2024-02-01'),
  },
  {
    id: '4',
    email: 'musteri2@example.com',
    name: 'Fatma Şahin',
    role: 'customer',
    phone: '+90 555 456 7890',
    createdAt: new Date('2024-02-15'),
  },
];

// Mock rezervasyonlar
export const mockReservations: Reservation[] = [
  {
    id: '1',
    userId: '3',
    employeeId: '2',
    title: 'Sosyal Medya Stratejisi Görüşmesi',
    description: 'Instagram ve Facebook stratejisi için danışmanlık',
    date: new Date(new Date().setDate(new Date().getDate() + 2)),
    startTime: '10:00',
    endTime: '11:00',
    status: 'confirmed',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    userId: '4',
    employeeId: '2',
    title: 'İçerik Takvimi Planlama',
    description: 'Aylık içerik takvimi hazırlama görüşmesi',
    date: new Date(new Date().setDate(new Date().getDate() + 3)),
    startTime: '14:00',
    endTime: '15:00',
    status: 'confirmed',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    userId: '3',
    employeeId: '2',
    title: 'Kampanya Analiz Toplantısı',
    description: 'Geçen ay kampanya sonuçlarının değerlendirilmesi',
    date: new Date(new Date().setDate(new Date().getDate() + 5)),
    startTime: '11:00',
    endTime: '12:00',
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Zaman slotları oluşturucu fonksiyon
export const generateTimeSlots = (
  date: Date,
  existingReservations: Reservation[] = []
): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const dateStr = date.toDateString();
  
  // Çalışma saatleri: 09:00 - 18:00, her slot 1 saat
  const startHour = 9;
  const endHour = 18;
  
  for (let hour = startHour; hour < endHour; hour++) {
    const startTime = `${hour.toString().padStart(2, '0')}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
    
    // Bu slot'ta rezervasyon var mı kontrol et
    const isBooked = existingReservations.some(
      (res) =>
        res.date.toDateString() === dateStr &&
        res.startTime === startTime &&
        res.status !== 'cancelled'
    );
    
    slots.push({
      id: `slot-${date.getTime()}-${hour}`,
      startTime,
      endTime,
      available: !isBooked,
    });
  }
  
  return slots;
};

// Tarihe göre rezervasyonları getir
export const getReservationsByDate = (date: Date): Reservation[] => {
  const dateStr = date.toDateString();
  return mockReservations.filter(
    (res) => res.date.toDateString() === dateStr && res.status !== 'cancelled'
  );
};

// Kullanıcıya göre rezervasyonları getir
export const getReservationsByUser = (userId: string): Reservation[] => {
  return mockReservations.filter((res) => res.userId === userId);
};

// Çalışana göre rezervasyonları getir
export const getReservationsByEmployee = (employeeId: string): Reservation[] => {
  return mockReservations.filter((res) => res.employeeId === employeeId);
};

