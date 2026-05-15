# PetCare Data Models & Storage API

## Overview

PetCare uses browser localStorage for data persistence. All data models are defined in TypeScript for type safety.

## Data Models

### Pet
Complete profile information for each pet.

```typescript
interface Pet {
  id: string;                    // Unique identifier (timestamp-based)
  name: string;                  // Pet's name
  type: 'dog' | 'cat' | 'rabbit' | 'bird' | 'hamster' | 'other';
  breed: string;                 // Pet's breed
  age: number;                   // Age in years (can be decimal)
  weight: number;                // Weight in pounds
  color: string;                 // Coat/body color
  dateOfBirth: string;           // ISO date string (YYYY-MM-DD)
  microchipId?: string;          // Optional microchip number
  allergies: string[];           // Array of known allergies
  notes: string;                 // Additional notes about the pet
  photoUrl?: string;             // Optional photo URL
  createdAt: string;             // ISO timestamp
}
```

**Example**:
```javascript
{
  id: "1234567890",
  name: "Max",
  type: "dog",
  breed: "Golden Retriever",
  age: 3.5,
  weight: 65,
  color: "Golden",
  dateOfBirth: "2022-10-15",
  allergies: ["chicken", "dairy"],
  notes: "Very friendly, loves playing fetch",
  createdAt: "2024-05-16T10:30:00Z"
}
```

### Vaccination
Records of vaccinations given and upcoming ones.

```typescript
interface Vaccination {
  id: string;                    // Unique identifier
  petId: string;                 // Reference to Pet.id
  name: string;                  // Vaccination name (e.g., "Rabies", "DHPP")
  description: string;           // What it protects against
  dateAdministered: string;      // ISO date when given (YYYY-MM-DD)
  nextDueDate: string;           // ISO date when next dose is due
  veterinarian: string;          // Name of vet who administered
  clinic: string;                // Name of clinic
  batchNumber?: string;          // Optional batch/lot number
  notes: string;                 // Additional notes
  createdAt: string;             // ISO timestamp
}
```

**Example**:
```javascript
{
  id: "1234567891",
  petId: "1234567890",
  name: "Rabies",
  description: "Protects against rabies virus",
  dateAdministered: "2025-01-15",
  nextDueDate: "2026-01-15",
  veterinarian: "Dr. Sarah Smith",
  clinic: "Happy Paws Veterinary Clinic",
  batchNumber: "AB123456",
  notes: "Annual booster",
  createdAt: "2025-01-15T09:00:00Z"
}
```

### Appointment
Scheduled veterinary appointments.

```typescript
interface Appointment {
  id: string;                    // Unique identifier
  petId: string;                 // Reference to Pet.id
  type: 'checkup' | 'vaccination' | 'dental' | 'grooming' | 'surgery' | 'other';
  veterinarian: string;          // Name of attending vet
  clinic: string;                // Clinic name
  date: string;                  // ISO date (YYYY-MM-DD)
  time: string;                  // Time in HH:MM format
  reason: string;                // Reason for visit
  notes: string;                 // Additional notes
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;             // ISO timestamp
}
```

**Example**:
```javascript
{
  id: "1234567892",
  petId: "1234567890",
  type: "checkup",
  veterinarian: "Dr. James Johnson",
  clinic: "Happy Paws Veterinary Clinic",
  date: "2026-05-20",
  time: "14:30",
  reason: "Annual wellness check",
  notes: "Bring vaccination records",
  status: "scheduled",
  createdAt: "2026-05-16T14:00:00Z"
}
```

### HealthRecord
Medical records including tests, diagnoses, procedures.

```typescript
interface HealthRecord {
  id: string;                    // Unique identifier
  petId: string;                 // Reference to Pet.id
  recordType: 'test' | 'diagnosis' | 'procedure' | 'treatment' | 'general';
  title: string;                 // Record title
  date: string;                  // ISO date (YYYY-MM-DD)
  description: string;           // Detailed description
  result?: string;               // Test result or outcome
  veterinarian: string;          // Veterinarian name
  clinic: string;                // Clinic name
  notes: string;                 // Follow-up notes
  fileUrl?: string;              // Optional document/image URL
  createdAt: string;             // ISO timestamp
}
```

**Example**:
```javascript
{
  id: "1234567893",
  petId: "1234567890",
  recordType: "test",
  title: "Blood Work Results",
  date: "2026-05-15",
  description: "Annual bloodwork screening",
  result: "All values within normal range",
  veterinarian: "Dr. Sarah Smith",
  clinic: "Happy Paws Veterinary Clinic",
  notes: "Continue current diet, recheck in 6 months",
  createdAt: "2026-05-15T16:00:00Z"
}
```

### PetHealthProfile
Supplementary health information for a pet.

```typescript
interface PetHealthProfile {
  petId: string;                 // Reference to Pet.id
  lastCheckupDate?: string;      // ISO date of last checkup
  knownConditions: string[];     // Chronic conditions, etc.
  currentMedications: Array<{
    name: string;                // Medication name
    dosage: string;              // Dosage (e.g., "500mg")
    frequency: string;           // How often (e.g., "twice daily")
    reason: string;              // Why taking it
  }>;
  dietaryNotes: string;          // Special diet information
  exerciseLevel: 'low' | 'moderate' | 'high';
  weight: number;                // Current weight in pounds
  lastWeightCheck: string;       // ISO date of last weigh-in
}
```

**Example**:
```javascript
{
  petId: "1234567890",
  lastCheckupDate: "2025-12-10",
  knownConditions: ["arthritis"],
  currentMedications: [
    {
      name: "Carprofen",
      dosage: "75mg",
      frequency: "twice daily",
      reason: "arthritis pain management"
    }
  ],
  dietaryNotes: "Limited ingredient diet, no chicken",
  exerciseLevel: "moderate",
  weight: 63,
  lastWeightCheck: "2026-05-15"
}
```

## Storage API

### Pet Management

```typescript
// Get all pets
getPets(): Pet[]

// Get specific pet
getPetById(petId: string): Pet | null

// Save pet (create or update)
savePet(pet: Pet): Pet

// Delete pet
deletePet(petId: string): void

// Get pet with all related data
getPetWithData(petId: string): {
  pet: Pet | null;
  vaccinations: Vaccination[];
  appointments: Appointment[];
  healthRecords: HealthRecord[];
  healthProfile: PetHealthProfile;
}
```

### Vaccination Management

```typescript
// Get all vaccinations (optionally filtered by pet)
getVaccinations(petId?: string): Vaccination[]

// Save vaccination (create or update)
saveVaccination(vaccination: Vaccination): Vaccination

// Delete vaccination
deleteVaccination(vaccinationId: string): void

// Get vaccinations due in next N days
getUpcomingVaccinations(days?: number): Vaccination[]
```

### Appointment Management

```typescript
// Get all appointments (optionally filtered by pet)
getAppointments(petId?: string): Appointment[]

// Save appointment (create or update)
saveAppointment(appointment: Appointment): Appointment

// Delete appointment
deleteAppointment(appointmentId: string): void

// Get appointments in next N days
getUpcomingAppointments(days?: number): Appointment[]
```

### Health Record Management

```typescript
// Get all health records (optionally filtered by pet)
getHealthRecords(petId?: string): HealthRecord[]

// Save health record (create or update)
saveHealthRecord(record: HealthRecord): HealthRecord

// Delete health record
deleteHealthRecord(recordId: string): void
```

### Health Profile Management

```typescript
// Get health profile for pet
getHealthProfiles(petId?: string): PetHealthProfile

// Save health profile
saveHealthProfile(profile: PetHealthProfile): PetHealthProfile
```

## localStorage Keys

All data is stored under these localStorage keys:

```javascript
{
  "petcare_pets": "[Array of Pet objects]",
  "petcare_vaccinations": "[Array of Vaccination objects]",
  "petcare_appointments": "[Array of Appointment objects]",
  "petcare_health_records": "[Array of HealthRecord objects]",
  "petcare_health_profiles": "{Object with petId keys}",
}
```

## Usage Examples

### Adding a New Pet

```typescript
import { savePet } from '@/lib/storage';
import { Pet } from '@/lib/types';

const newPet: Pet = {
  id: Date.now().toString(),
  name: "Bella",
  type: "cat",
  breed: "Siamese",
  age: 2,
  weight: 8,
  color: "Cream and brown",
  dateOfBirth: "2024-05-10",
  allergies: [],
  notes: "Very vocal, loves treats",
  createdAt: new Date().toISOString(),
};

savePet(newPet);
```

### Recording a Vaccination

```typescript
import { saveVaccination } from '@/lib/storage';
import { Vaccination } from '@/lib/types';

const vaccination: Vaccination = {
  id: Date.now().toString(),
  petId: "petId123",
  name: "FVRCP",
  description: "Feline viral rhinotracheitis, calicivirus, panleukopenia",
  dateAdministered: "2026-05-16",
  nextDueDate: "2027-05-16",
  veterinarian: "Dr. Emily Wong",
  clinic: "Pet Plus Veterinary",
  notes: "Booster shot",
  createdAt: new Date().toISOString(),
};

saveVaccination(vaccination);
```

### Scheduling an Appointment

```typescript
import { saveAppointment } from '@/lib/storage';
import { Appointment } from '@/lib/types';

const appointment: Appointment = {
  id: Date.now().toString(),
  petId: "petId123",
  type: "dental",
  veterinarian: "Dr. David Lee",
  clinic: "Smile Vet Dental",
  date: "2026-06-10",
  time: "10:00",
  reason: "Dental cleaning and examination",
  notes: "Bring ID card",
  status: "scheduled",
  createdAt: new Date().toISOString(),
};

saveAppointment(appointment);
```

## Data Validation

All forms validate data before saving:
- Required fields must not be empty
- Dates must be valid ISO format
- Numbers must be valid numeric values
- Enum values must match predefined options

## Export/Backup

To backup your data, you can export localStorage:

```javascript
// In browser console
const backup = JSON.stringify(localStorage, null, 2);
console.log(backup);
// Copy and save to a text file
```

To restore:

```javascript
// Paste backup into browser console
const backup = {...}; // Your backup data
Object.keys(backup).forEach(key => {
  localStorage.setItem(key, backup[key]);
});
```

## Privacy

All data remains in your browser. No data is sent to any server except:
- AI API calls for health insights and symptom analysis
- Optional cloud sync (future feature)

---

**Last Updated**: 2026-05-16
**Version**: 1.0.0
