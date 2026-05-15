'use client';

import { useEffect, useState } from 'react';
import { getHealthRecords, saveHealthRecord, deleteHealthRecord, getPets } from '@/lib/storage';
import { HealthRecord, Pet } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Trash2, Edit2, FileText } from 'lucide-react';
import HealthRecordForm from './health-record-form';

export default function HealthRecordsView() {
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<HealthRecord | null>(null);
  const [selectedPetFilter, setSelectedPetFilter] = useState<string>('all');

  useEffect(() => {
    setHealthRecords(getHealthRecords());
    setPets(getPets());
  }, []);

  const handleSaveRecord = (record: HealthRecord) => {
    saveHealthRecord(record);
    setHealthRecords(getHealthRecords());
    setShowForm(false);
    setEditingRecord(null);
  };

  const handleDeleteRecord = (recordId: string) => {
    if (confirm('Are you sure you want to delete this health record?')) {
      deleteHealthRecord(recordId);
      setHealthRecords(getHealthRecords());
    }
  };

  const handleEdit = (record: HealthRecord) => {
    setEditingRecord(record);
    setShowForm(true);
  };

  const filteredRecords =
    selectedPetFilter === 'all'
      ? healthRecords
      : healthRecords.filter((r) => r.petId === selectedPetFilter);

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

  const recordTypeColors: Record<string, string> = {
    test: 'bg-primary/10 text-primary border-primary/20',
    diagnosis: 'bg-destructive/10 text-destructive border-destructive/20',
    procedure: 'bg-accent/10 text-accent border-accent/20',
    treatment: 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800',
    general: 'bg-muted text-muted-foreground border-border',
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Health Records
          </h1>
          <p className="text-muted-foreground">Manage pet health history and medical documents</p>
        </div>
        <Button
          onClick={() => {
            setEditingRecord(null);
            setShowForm(true);
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Record
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-card mb-8">
          <HealthRecordForm
            record={editingRecord || undefined}
            pets={pets}
            onSave={handleSaveRecord}
            onCancel={() => {
              setShowForm(false);
              setEditingRecord(null);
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

      {filteredRecords.length > 0 ? (
        <div className="space-y-4">
          {filteredRecords.map((record) => (
            <Card key={record.id} className="p-6 bg-card">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    <h3 className="text-xl font-bold text-foreground">{record.title}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        recordTypeColors[record.recordType]
                      }`}
                    >
                      {record.recordType.charAt(0).toUpperCase() + record.recordType.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-primary mb-2">
                    Pet: {getPetName(record.petId)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Date</p>
                  <p className="font-medium text-foreground">{formatDate(record.date)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Veterinarian</p>
                  <p className="font-medium text-foreground">{record.veterinarian}</p>
                </div>
              </div>

              <div className="mb-4 p-3 bg-muted/50 rounded-lg space-y-2 text-sm">
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Clinic:</span> {record.clinic}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Description:</span> {record.description}
                  </p>
                </div>
                {record.result && (
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Result:</span> {record.result}
                    </p>
                  </div>
                )}
                {record.notes && (
                  <div>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Notes:</span> {record.notes}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(record)}
                  className="gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteRecord(record.id)}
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
          <p className="text-muted-foreground mb-4">No health records yet</p>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Health Record
          </Button>
        </Card>
      )}
    </div>
  );
}
