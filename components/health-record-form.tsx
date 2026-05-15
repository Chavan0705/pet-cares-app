'use client';

import { useState } from 'react';
import { HealthRecord, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';

const recordTypes = ['test', 'diagnosis', 'procedure', 'treatment', 'general'];

interface HealthRecordFormProps {
  record?: HealthRecord;
  pets: Pet[];
  onSave: (record: HealthRecord) => void;
  onCancel: () => void;
}

export default function HealthRecordForm({
  record,
  pets,
  onSave,
  onCancel,
}: HealthRecordFormProps) {
  const [formData, setFormData] = useState<HealthRecord>(
    record || {
      id: Date.now().toString(),
      petId: pets[0]?.id || '',
      recordType: 'general',
      title: '',
      date: new Date().toISOString().split('T')[0],
      description: '',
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
    if (formData.title.trim() && formData.petId && formData.description.trim()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">
        {record ? 'Edit Health Record' : 'Add Health Record'}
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
            Record Type *
          </label>
          <select
            name="recordType"
            value={formData.recordType}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {recordTypes.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Blood Test Results, Dental Cleaning"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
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
            Veterinarian
          </label>
          <input
            type="text"
            name="veterinarian"
            value={formData.veterinarian}
            onChange={handleInputChange}
            placeholder="e.g., Dr. Smith"
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Description *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Details about the health record..."
          rows={3}
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Test Result / Outcome
        </label>
        <input
          type="text"
          name="result"
          value={formData.result || ''}
          onChange={handleInputChange}
          placeholder="Optional - e.g., Normal, Elevated, Requires Treatment"
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Additional Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleInputChange}
          placeholder="Any additional notes or follow-up needed..."
          rows={3}
          className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="flex-1">
          {record ? 'Update Record' : 'Add Record'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
}
