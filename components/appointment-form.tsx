'use client';

import { useState } from 'react';
import { Appointment, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';

const appointmentTypes = ['checkup', 'vaccination', 'dental', 'grooming', 'surgery', 'other'];
const appointmentStatuses = ['scheduled', 'completed', 'cancelled'];

interface AppointmentFormProps {
  appointment?: Appointment;
  pets: Pet[];
  onSave: (appointment: Appointment) => void;
  onCancel: () => void;
}

export default function AppointmentForm({
  appointment,
  pets,
  onSave,
  onCancel,
}: AppointmentFormProps) {
  const [formData, setFormData] = useState<Appointment>(
    appointment || {
      id: Date.now().toString(),
      petId: pets[0]?.id || '',
      type: 'checkup',
      veterinarian: '',
      clinic: '',
      date: '',
      time: '',
      reason: '',
      notes: '',
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    }
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.petId && formData.date && formData.time && formData.veterinarian.trim()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">
        {appointment ? 'Edit Appointment' : 'Schedule Appointment'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Pet *
          </label>
          <select
            name="petId"
            value={formData.petId}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            <option value="">Select a pet</option>
            {pets.map((pet) => (
              <option key={pet.id} value={pet.id}>
                {pet.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Appointment Type *
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {appointmentTypes.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Date *
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Time *
          </label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Veterinarian *
          </label>
          <input
            type="text"
            name="veterinarian"
            value={formData.veterinarian}
            onChange={handleInputChange}
            placeholder="e.g., Dr. Smith"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Clinic
          </label>
          <input
            type="text"
            name="clinic"
            value={formData.clinic}
            onChange={handleInputChange}
            placeholder="e.g., Happy Paws Clinic"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {appointment && (
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {appointmentStatuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Reason for Visit *
        </label>
        <input
          type="text"
          name="reason"
          value={formData.reason}
          onChange={handleInputChange}
          placeholder="e.g., Annual checkup, Vaccination booster"
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Additional notes about the appointment..."
          rows={3}
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          {appointment ? 'Update Appointment' : 'Schedule Appointment'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
