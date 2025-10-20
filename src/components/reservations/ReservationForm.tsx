'use client';

import React, { useState } from 'react';
import { TimeSlot } from '@/types';
import { Input, TextArea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Calendar } from '@/components/calendar/Calendar';
import { TimeSlotPicker } from '@/components/calendar/TimeSlotPicker';
import { generateTimeSlots, mockReservations } from '@/lib/mockData';
import { formatDate } from '@/lib/utils';

interface ReservationFormProps {
  onSubmit: (data: ReservationFormData) => void;
  onCancel: () => void;
  initialData?: Partial<ReservationFormData>;
}

export interface ReservationFormData {
  title: string;
  description: string;
  date: Date;
  timeSlot: TimeSlot;
}

export function ReservationForm({
  onSubmit,
  onCancel,
  initialData,
}: ReservationFormProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    initialData?.date || null
  );
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(
    initialData?.timeSlot || null
  );
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');

  const timeSlots = selectedDate
    ? generateTimeSlots(selectedDate, mockReservations)
    : [];

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    setStep(2);
  };

  const handleSlotSelect = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !title) return;

    onSubmit({
      title,
      description,
      date: selectedDate,
      timeSlot: selectedSlot,
    });
  };

  const canSubmit = selectedDate && selectedSlot && title.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Step 1: Tarih Seçimi */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
              step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}
          >
            1
          </div>
          <h3 className="text-lg font-semibold">Tarih Seçin</h3>
        </div>
        <Calendar
          selectedDate={selectedDate}
          onDateSelect={handleDateSelect}
          highlightedDates={mockReservations.map((r) => r.date)}
        />
        {selectedDate && (
          <p className="mt-2 text-sm text-gray-600">
            Seçili tarih: <span className="font-medium">{formatDate(selectedDate)}</span>
          </p>
        )}
      </div>

      {/* Step 2: Saat Seçimi */}
      {step >= 2 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              2
            </div>
            <h3 className="text-lg font-semibold">Saat Seçin</h3>
          </div>
          <TimeSlotPicker
            slots={timeSlots}
            selectedSlot={selectedSlot}
            onSlotSelect={handleSlotSelect}
          />
          {selectedSlot && (
            <p className="mt-2 text-sm text-gray-600">
              Seçili saat:{' '}
              <span className="font-medium">
                {selectedSlot.startTime} - {selectedSlot.endTime}
              </span>
            </p>
          )}
        </div>
      )}

      {/* Step 3: Detaylar */}
      {step >= 3 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              3
            </div>
            <h3 className="text-lg font-semibold">Rezervasyon Detayları</h3>
          </div>
          <div className="space-y-4">
            <Input
              label="Görüşme Başlığı *"
              type="text"
              placeholder="Örn: Sosyal Medya Stratejisi Görüşmesi"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <TextArea
              label="Açıklama (Opsiyonel)"
              placeholder="Görüşme hakkında ek bilgiler..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>
        </div>
      )}

      {/* Actions */}
      {step >= 3 && (
        <div className="flex gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
            İptal
          </Button>
          <Button type="submit" disabled={!canSubmit} className="flex-1">
            Rezervasyon Oluştur
          </Button>
        </div>
      )}
    </form>
  );
}

