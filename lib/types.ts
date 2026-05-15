export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'rabbit' | 'bird' | 'hamster' | 'other';
  breed: string;
  age: number;
  weight: number; // in pounds
  color: string;
  dateOfBirth: string;
  microchipId?: string;
  allergies: string[];
  notes: string;
  photoUrl?: string;
  createdAt: string;
}

export interface Vaccination {
  id: string;
  petId: string;
  name: string;
  description: string;
  dateAdministered: string;
  nextDueDate: string;
  veterinarian: string;
  clinic: string;
  batchNumber?: string;
  notes: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  petId: string;
  type: 'checkup' | 'vaccination' | 'dental' | 'grooming' | 'surgery' | 'other';
  veterinarian: string;
  clinic: string;
  date: string;
  time: string;
  reason: string;
  notes: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface HealthRecord {
  id: string;
  petId: string;
  recordType: 'test' | 'diagnosis' | 'procedure' | 'treatment' | 'general';
  title: string;
  date: string;
  description: string;
  result?: string;
  veterinarian: string;
  clinic: string;
  notes: string;
  fileUrl?: string;
  createdAt: string;
}

export interface PetHealthProfile {
  petId: string;
  lastCheckupDate?: string;
  knownConditions: string[];
  currentMedications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    reason: string;
  }>;
  dietaryNotes: string;
  exerciseLevel: 'low' | 'moderate' | 'high';
  weight: number;
  lastWeightCheck: string;
}
