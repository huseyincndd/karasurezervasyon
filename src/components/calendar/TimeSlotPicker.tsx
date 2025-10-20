'use client';

import React from 'react';
import { TimeSlot } from '@/types';
import { cn } from '@/lib/utils';

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedSlot: TimeSlot | null;
  onSlotSelect: (slot: TimeSlot) => void;
}

export function TimeSlotPicker({
  slots,
  selectedSlot,
  onSlotSelect,
}: TimeSlotPickerProps) {
  if (slots.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <svg
          className="w-12 h-12 mx-auto mb-3 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p>Bu tarih için müsait slot bulunmamaktadır.</p>
      </div>
    );
  }

  const availableSlots = slots.filter((slot) => slot.available);
  const bookedSlots = slots.filter((slot) => !slot.available);

  return (
    <div className="space-y-4">
      {availableSlots.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Müsait Saatler ({availableSlots.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {availableSlots.map((slot) => {
              const isSelected = selectedSlot?.id === slot.id;
              return (
                <button
                  key={slot.id}
                  onClick={() => onSlotSelect(slot)}
                  className={cn(
                    'px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all',
                    'hover:border-blue-500 hover:bg-blue-50',
                    'focus:outline-none focus:ring-2 focus:ring-blue-500',
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
                      : 'border-gray-200 bg-white text-gray-700'
                  )}
                >
                  {slot.startTime}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {bookedSlots.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Dolu Saatler ({bookedSlots.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {bookedSlots.map((slot) => (
              <div
                key={slot.id}
                className="px-4 py-3 rounded-lg border-2 border-gray-200 bg-gray-50 text-sm font-medium text-gray-400 cursor-not-allowed"
              >
                {slot.startTime}
              </div>
            ))}
          </div>
        </div>
      )}

      {availableSlots.length === 0 && (
        <div className="text-center py-4 text-amber-600 bg-amber-50 rounded-lg border border-amber-200">
          <p className="font-medium">Tüm slotlar dolu</p>
          <p className="text-sm mt-1">Lütfen başka bir gün seçiniz.</p>
        </div>
      )}
    </div>
  );
}

