'use client';

import { useEffect, useState } from 'react';
import { getVaccinations, saveVaccination, deleteVaccination, getPets } from '@/lib/storage';
import { Vaccination, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';
import VaccinationForm from './vaccination-form';

export default function VaccinationView() {
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingVaccination, setEditingVaccination] = useState<Vaccination | null>(null);
  const [selectedPetFilter, setSelectedPetFilter] = useState<string>('all');

  useEffect(() => {
    setVaccinations(getVaccinations());
    setPets(getPets());
  }, []);

  const handleSaveVaccination = (vaccination: Vaccination) => {
    saveVaccination(vaccination);
    setVaccinations(getVaccinations());
    setShowForm(false);
    setEditingVaccination(null);
  };

  const handleDeleteVaccination = (vaccinationId: string) => {
    if (confirm('Are you sure you want to delete this vaccination record?')) {
      deleteVaccination(vaccinationId);
      setVaccinations(getVaccinations());
    }
  };

  const handleEdit = (vaccination: Vaccination) => {
    setEditingVaccination(vaccination);
    setShowForm(true);
  };

  const filteredVaccinations =
    selectedPetFilter === 'all'
      ? vaccinations
      : vaccinations.filter((v) => v.petId === selectedPetFilter);

  const isOverdue = (dateString: string) => {
    return new Date(dateString) < new Date();
  };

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

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Vaccination Schedules
          </h1>
          <p className="text-muted-foreground">Track and manage pet vaccinations</p>
        </div>
        <Button
          onClick={() => {
            setEditingVaccination(null);
            setShowForm(true);
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Vaccination
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-card mb-8">
          <VaccinationForm
            vaccination={editingVaccination || undefined}
            pets={pets}
            onSave={handleSaveVaccination}
            onCancel={() => {
              setShowForm(false);
              setEditingVaccination(null);
            }}
          />
        </Card>
      )}

      {/* Filter */}
      {pets.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-foreground mb-2">
            Filter by Pet
          </label>
          <select
            value={selectedPetFilter}
            onChange={(e) => setSelectedPetFilter(e.target.value)}
            className="w-full md:w-64 px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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

      {filteredVaccinations.length > 0 ? (
        <div className="space-y-4">
          {filteredVaccinations.map((vac) => (
            <Card
              key={vac.id}
              className={`p-6 bg-card border-l-4 ${
                isOverdue(vac.nextDueDate) ? 'border-l-destructive' : 'border-l-primary'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-foreground">{vac.name}</h3>
                    {isOverdue(vac.nextDueDate) && (
                      <div className="flex items-center gap-1 bg-destructive/10 text-destructive px-2 py-1 rounded-full text-xs font-medium">
                        <AlertCircle className="w-3 h-3" />
                        Overdue
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{vac.description}</p>
                  <p className="text-sm font-medium text-primary">Pet: {getPetName(vac.petId)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Administered</p>
                  <p className="font-medium text-foreground">{formatDate(vac.dateAdministered)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Next Due</p>
                  <p className={`font-medium ${isOverdue(vac.nextDueDate) ? 'text-destructive' : 'text-primary'}`}>
                    {formatDate(vac.nextDueDate)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Veterinarian</p>
                  <p className="font-medium text-foreground">{vac.veterinarian}</p>
                </div>
              </div>

              <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Clinic:</span> {vac.clinic}
                </p>
                {vac.batchNumber && (
                  <p className="text-sm text-muted-foreground mt-1">
                    <span className="font-medium text-foreground">Batch #:</span> {vac.batchNumber}
                  </p>
                )}
                {vac.notes && (
                  <p className="text-sm text-muted-foreground mt-1">
                    <span className="font-medium text-foreground">Notes:</span> {vac.notes}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(vac)}
                  className="gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteVaccination(vac.id)}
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
          <p className="text-muted-foreground mb-4">No vaccination records yet</p>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Vaccination Record
          </Button>
        </Card>
      )}
    </div>
  );
}
