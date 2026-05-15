'use client';

import { Pet, Vaccination, Appointment, HealthRecord, PetHealthProfile } from './types';

const STORAGE_KEYS = {
  PETS: 'petcare_pets',
  VACCINATIONS: 'petcare_vaccinations',
  APPOINTMENTS: 'petcare_appointments',
  HEALTH_RECORDS: 'petcare_health_records',
  HEALTH_PROFILES: 'petcare_health_profiles',
};

// Pets
export function getPets(): Pet[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PETS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function savePet(pet: Pet): Pet {
  const pets = getPets();
  const existingIndex = pets.findIndex((p) => p.id === pet.id);
  
  if (existingIndex >= 0) {
    pets[existingIndex] = pet;
  } else {
    pets.push(pet);
  }
  
  localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(pets));
  return pet;
}

export function deletePet(petId: string): void {
  const pets = getPets().filter((p) => p.id !== petId);
  localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(pets));
}

export function getPetById(petId: string): Pet | null {
  return getPets().find((p) => p.id === petId) || null;
}

// Vaccinations
export function getVaccinations(petId?: string): Vaccination[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.VACCINATIONS);
    const all = data ? JSON.parse(data) : [];
    return petId ? all.filter((v: Vaccination) => v.petId === petId) : all;
  } catch {
    return [];
  }
}

export function saveVaccination(vaccination: Vaccination): Vaccination {
  const vacs = getVaccinations();
  const existingIndex = vacs.findIndex((v) => v.id === vaccination.id);
  
  if (existingIndex >= 0) {
    vacs[existingIndex] = vaccination;
  } else {
    vacs.push(vaccination);
  }
  
  localStorage.setItem(STORAGE_KEYS.VACCINATIONS, JSON.stringify(vacs));
  return vaccination;
}

export function deleteVaccination(vaccinationId: string): void {
  const vacs = getVaccinations().filter((v) => v.id !== vaccinationId);
  localStorage.setItem(STORAGE_KEYS.VACCINATIONS, JSON.stringify(vacs));
}

// Appointments
export function getAppointments(petId?: string): Appointment[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    const all = data ? JSON.parse(data) : [];
    return petId ? all.filter((a: Appointment) => a.petId === petId) : all;
  } catch {
    return [];
  }
}

export function saveAppointment(appointment: Appointment): Appointment {
  const appts = getAppointments();
  const existingIndex = appts.findIndex((a) => a.id === appointment.id);
  
  if (existingIndex >= 0) {
    appts[existingIndex] = appointment;
  } else {
    appts.push(appointment);
  }
  
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appts));
  return appointment;
}

export function deleteAppointment(appointmentId: string): void {
  const appts = getAppointments().filter((a) => a.id !== appointmentId);
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appts));
}

// Health Records
export function getHealthRecords(petId?: string): HealthRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HEALTH_RECORDS);
    const all = data ? JSON.parse(data) : [];
    return petId ? all.filter((r: HealthRecord) => r.petId === petId) : all;
  } catch {
    return [];
  }
}

export function saveHealthRecord(record: HealthRecord): HealthRecord {
  const records = getHealthRecords();
  const existingIndex = records.findIndex((r) => r.id === record.id);
  
  if (existingIndex >= 0) {
    records[existingIndex] = record;
  } else {
    records.push(record);
  }
  
  localStorage.setItem(STORAGE_KEYS.HEALTH_RECORDS, JSON.stringify(records));
  return record;
}

export function deleteHealthRecord(recordId: string): void {
  const records = getHealthRecords().filter((r) => r.id !== recordId);
  localStorage.setItem(STORAGE_KEYS.HEALTH_RECORDS, JSON.stringify(records));
}

// Health Profiles
export function getHealthProfiles(petId?: string): PetHealthProfile | PetHealthProfile[] {
  if (typeof window === 'undefined') return petId ? {} : [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HEALTH_PROFILES);
    const all = data ? JSON.parse(data) : {};
    
    if (petId) {
      return all[petId] || { petId, knownConditions: [], currentMedications: [], dietaryNotes: '', exerciseLevel: 'moderate', weight: 0, lastWeightCheck: '' };
    }
    return all;
  } catch {
    return petId ? {} : [];
  }
}

export function saveHealthProfile(profile: PetHealthProfile): PetHealthProfile {
  const profiles = typeof getHealthProfiles() === 'object' && !Array.isArray(getHealthProfiles()) ? getHealthProfiles() as Record<string, PetHealthProfile> : {};
  profiles[profile.petId] = profile;
  
  localStorage.setItem(STORAGE_KEYS.HEALTH_PROFILES, JSON.stringify(profiles));
  return profile;
}

// Utility functions
export function getUpcomingAppointments(days = 30): Appointment[] {
  const now = new Date();
  const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  
  return getAppointments()
    .filter((a) => {
      const apptDate = new Date(a.date);
      return a.status === 'scheduled' && apptDate >= now && apptDate <= futureDate;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

export function getUpcomingVaccinations(days = 60): Vaccination[] {
  const now = new Date();
  const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  
  return getVaccinations()
    .filter((v) => {
      const dueDate = new Date(v.nextDueDate);
      return dueDate >= now && dueDate <= futureDate;
    })
    .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime());
}

export function getPetWithData(petId: string) {
  return {
    pet: getPetById(petId),
    vaccinations: getVaccinations(petId),
    appointments: getAppointments(petId),
    healthRecords: getHealthRecords(petId),
    healthProfile: getHealthProfiles(petId),
  };
}
