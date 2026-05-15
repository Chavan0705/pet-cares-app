'use client';

import { useEffect, useState } from 'react';
import { getPets, getUpcomingAppointments, getUpcomingVaccinations } from '@/lib/storage';
import { Pet, Appointment, Vaccination } from '@/lib/types';
import { Calendar, AlertCircle, Syringe, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function DashboardView() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);
  const [upcomingVaccinations, setUpcomingVaccinations] = useState<Vaccination[]>([]);

  useEffect(() => {
    setPets(getPets());
    setUpcomingAppointments(getUpcomingAppointments());
    setUpcomingVaccinations(getUpcomingVaccinations());
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Welcome to PetCare
        </h1>
        <p className="text-muted-foreground">
          Manage your pet&apos;s health, vaccinations, and appointments all in one place
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="p-6 bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Total Pets</p>
              <p className="text-3xl font-bold text-foreground">{pets.length}</p>
            </div>
            <Heart className="w-10 h-10 text-primary opacity-20" />
          </div>
        </Card>

        <Card className="p-6 bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Upcoming Appointments</p>
              <p className="text-3xl font-bold text-foreground">{upcomingAppointments.length}</p>
            </div>
            <Calendar className="w-10 h-10 text-primary opacity-20" />
          </div>
        </Card>

        <Card className="p-6 bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Due Vaccinations</p>
              <p className="text-3xl font-bold text-foreground">{upcomingVaccinations.length}</p>
            </div>
            <Syringe className="w-10 h-10 text-accent opacity-20" />
          </div>
        </Card>

        <Card className="p-6 bg-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Health Status</p>
              <p className="text-2xl font-bold text-primary">Good</p>
            </div>
            <AlertCircle className="w-10 h-10 text-primary opacity-20" />
          </div>
        </Card>
      </div>

      {/* Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <Card className="p-6 bg-card">
          <h2 className="text-xl font-bold text-foreground mb-4">Upcoming Appointments</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.slice(0, 5).map((appt) => (
                <div key={appt.id} className="border-l-4 border-primary pl-4 pb-4">
                  <p className="font-semibold text-foreground">{appt.veterinarian}</p>
                  <p className="text-sm text-muted-foreground">{appt.clinic}</p>
                  <p className="text-sm text-primary font-medium mt-1">
                    {formatDate(appt.date)} at {appt.time}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{appt.reason}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No upcoming appointments scheduled</p>
          )}
        </Card>

        {/* Due Vaccinations */}
        <Card className="p-6 bg-card">
          <h2 className="text-xl font-bold text-foreground mb-4">Due Vaccinations</h2>
          {upcomingVaccinations.length > 0 ? (
            <div className="space-y-4">
              {upcomingVaccinations.slice(0, 5).map((vac) => (
                <div key={vac.id} className="border-l-4 border-accent pl-4 pb-4">
                  <p className="font-semibold text-foreground">{vac.name}</p>
                  <p className="text-sm text-muted-foreground">{vac.description}</p>
                  <p className="text-sm text-accent font-medium mt-1">
                    Due: {formatDate(vac.nextDueDate)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{vac.clinic}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">All vaccinations are up to date</p>
          )}
        </Card>
      </div>

      {/* Quick Start */}
      {pets.length === 0 && (
        <Card className="p-6 bg-primary/5 border border-primary/20 mt-8">
          <h3 className="font-bold text-foreground mb-2">Getting Started</h3>
          <p className="text-muted-foreground text-sm">
            Start by adding your first pet to begin tracking their health, vaccinations, and appointments.
          </p>
        </Card>
      )}
    </div>
  );
}
