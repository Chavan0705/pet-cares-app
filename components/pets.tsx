'use client';

import { useEffect, useState } from 'react';
import { getPets, savePet, deletePet } from '@/lib/storage';
import { Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import PetForm from './pet-form';

const petTypes = ['dog', 'cat', 'rabbit', 'bird', 'hamster', 'other'];

export default function PetsView() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);

  useEffect(() => {
    setPets(getPets());
  }, []);

  const handleSavePet = (pet: Pet) => {
    savePet(pet);
    setPets(getPets());
    setShowForm(false);
    setEditingPet(null);
  };

  const handleDeletePet = (petId: string) => {
    if (confirm('Are you sure you want to delete this pet?')) {
      deletePet(petId);
      setPets(getPets());
    }
  };

  const handleEdit = (pet: Pet) => {
    setEditingPet(pet);
    setShowForm(true);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">My Pets</h1>
          <p className="text-muted-foreground">Manage and track your pet profiles</p>
        </div>
        <Button
          onClick={() => {
            setEditingPet(null);
            setShowForm(true);
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Pet
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-card mb-8">
          <PetForm
            pet={editingPet || undefined}
            onSave={handleSavePet}
            onCancel={() => {
              setShowForm(false);
              setEditingPet(null);
            }}
          />
        </Card>
      )}

      {pets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Card key={pet.id} className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{pet.name}</h3>
                  <p className="text-muted-foreground text-sm">{pet.breed}</p>
                </div>
                <div className="text-2xl">
                  {pet.type === 'dog' && '🐕'}
                  {pet.type === 'cat' && '🐱'}
                  {pet.type === 'rabbit' && '🐰'}
                  {pet.type === 'bird' && '🐦'}
                  {pet.type === 'hamster' && '🐹'}
                  {pet.type === 'other' && '🐾'}
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="text-foreground capitalize">{pet.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Age:</span>
                  <span className="text-foreground">{pet.age} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Weight:</span>
                  <span className="text-foreground">{pet.weight} lbs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Color:</span>
                  <span className="text-foreground">{pet.color}</span>
                </div>
              </div>

              {pet.allergies.length > 0 && (
                <div className="mb-4 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                  <p className="text-xs font-semibold text-destructive mb-1">Allergies</p>
                  <p className="text-sm text-destructive/80">{pet.allergies.join(', ')}</p>
                </div>
              )}

              {pet.notes && (
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm text-foreground">{pet.notes}</p>
                </div>
              )}

              <div className="flex gap-2 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(pet)}
                  className="flex-1 gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeletePet(pet.id)}
                  className="flex-1 gap-2"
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
          <p className="text-muted-foreground mb-4">No pets added yet</p>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Your First Pet
          </Button>
        </Card>
      )}
    </div>
  );
}
