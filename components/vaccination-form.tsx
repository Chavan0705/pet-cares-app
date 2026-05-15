'use client';

import { useState } from 'react';
import { Vaccination, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface VaccinationFormProps {
  vaccination?: Vaccination;
  pets: Pet[];
  onSave: (vaccination: Vaccination) => void;
  onCancel: () => void;
}

export default function VaccinationForm({
  vaccination,
  pets,
  onSave,
  onCancel,
}: VaccinationFormProps) {
  const [formData, setFormData] = useState<Vaccination>(
    vaccination || {
      id: Date.now().toString(),
      petId: pets[0]?.id || '',
      name: '',
      description: '',
      dateAdministered: new Date().toISOString().split('T')[0],
      nextDueDate: '',
      veterinarian: '',
      clinic: '',
      notes: '',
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
    if (formData.name.trim() && formData.petId && formData.veterinarian.trim()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">
        {vaccination ? 'Edit Vaccination' : 'Add Vaccination Record'}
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
            Vaccination Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., Rabies, DHPP"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Description
          </label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="e.g., Protects against rabies"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Date Administered *
          </label>
          <input
            type="date"
            name="dateAdministered"
            value={formData.dateAdministered}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Next Due Date
          </label>
          <input
            type="date"
            name="nextDueDate"
            value={formData.nextDueDate}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Batch Number
          </label>
          <input
            type="text"
            name="batchNumber"
            value={formData.batchNumber || ''}
            onChange={handleInputChange}
            placeholder="Optional"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Additional notes about the vaccination..."
          rows={3}
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          {vaccination ? 'Update Vaccination' : 'Add Vaccination'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
