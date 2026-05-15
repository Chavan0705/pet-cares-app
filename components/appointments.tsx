'use client';

import { useEffect, useState } from 'react';
import { getAppointments, saveAppointment, deleteAppointment, getPets } from '@/lib/storage';
import { Appointment, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, Edit2, CheckCircle, Clock } from 'lucide-react';
import AppointmentForm from './appointment-form';

export default function AppointmentsView() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [selectedPetFilter, setSelectedPetFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('scheduled');

  useEffect(() => {
    setAppointments(getAppointments());
    setPets(getPets());
  }, []);

  const handleSaveAppointment = (appointment: Appointment) => {
    saveAppointment(appointment);
    setAppointments(getAppointments());
    setShowForm(false);
    setEditingAppointment(null);
  };

  const handleDeleteAppointment = (appointmentId: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      deleteAppointment(appointmentId);
      setAppointments(getAppointments());
    }
  };

  const handleEdit = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setShowForm(true);
  };

  const filteredAppointments = appointments.filter((a) => {
    const petMatch = selectedPetFilter === 'all' || a.petId === selectedPetFilter;
    const statusMatch = statusFilter === 'all' || a.status === statusFilter;
    return petMatch && statusMatch;
  });

  const getPetName = (petId: string) => {
    return pets.find((p) => p.id === petId)?.name || 'Unknown Pet';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const appointmentTypeColors: Record<string, string> = {
    checkup: 'bg-primary/10 text-primary border-primary/20',
    vaccination: 'bg-accent/10 text-accent border-accent/20',
    dental: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    grooming: 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800',
    surgery: 'bg-destructive/10 text-destructive border-destructive/20',
    other: 'bg-muted text-muted-foreground border-border',
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Appointments
          </h1>
          <p className="text-muted-foreground">Schedule and manage vet appointments</p>
        </div>
        <Button
          onClick={() => {
            setEditingAppointment(null);
            setShowForm(true);
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Schedule Appointment
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-card mb-8">
          <AppointmentForm
            appointment={editingAppointment || undefined}
            pets={pets}
            onSave={handleSaveAppointment}
            onCancel={() => {
              setShowForm(false);
              setEditingAppointment(null);
            }}
          />
        </Card>
      )}

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {pets.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Filter by Pet
            </label>
            <select
              value={selectedPetFilter}
              onChange={(e) => setSelectedPetFilter(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Pets</option>
              {pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  {pet.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Filter by Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {filteredAppointments.length > 0 ? (
        <div className="space-y-4">
          {filteredAppointments.map((appt) => (
            <Card key={appt.id} className="p-6 bg-card">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-foreground capitalize">
                      {appt.type}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        appointmentTypeColors[appt.type]
                      }`}
                    >
                      {appt.type.charAt(0).toUpperCase() + appt.type.slice(1)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appt.status === 'completed'
                          ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                          : appt.status === 'cancelled'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-primary mb-1">
                    Pet: {getPetName(appt.petId)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Date & Time</p>
                  <p className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {formatDate(appt.date)} at {appt.time}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Veterinarian</p>
                  <p className="text-sm font-medium text-foreground">{appt.veterinarian}</p>
                </div>
              </div>

              <div className="mb-4 p-3 bg-muted/50 rounded-lg space-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Clinic:</span> {appt.clinic}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Reason:</span> {appt.reason}
                  </p>
                </div>
                {appt.notes && (
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Notes:</span> {appt.notes}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(appt)}
                  className="gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteAppointment(appt.id)}
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 bg-card text-center">
          <p className="text-muted-foreground mb-4">No appointments found</p>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Schedule an Appointment
          </Button>
        </Card>
      )}
    </div>
  );
}
