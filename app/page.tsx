'use client';

import { useState } from 'react';
import DashboardView from '@/components/dashboard';
import PetsView from '@/components/pets';
import VaccinationView from '@/components/vaccinations';
import AppointmentsView from '@/components/appointments';
import HealthRecordsView from '@/components/health-records';
import AIInsightsView from '@/components/ai-insights';
import SymptomAnalyzerView from '@/components/symptom-analyzer';
import Navigation from '@/components/navigation';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pets' | 'vaccinations' | 'appointments' | 'health' | 'insights' | 'symptoms'>('dashboard');

  return (
    <div className="flex h-screen bg-background">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'pets' && <PetsView />}
        {activeTab === 'vaccinations' && <VaccinationView />}
        {activeTab === 'appointments' && <AppointmentsView />}
        {activeTab === 'health' && <HealthRecordsView />}
        {activeTab === 'insights' && <AIInsightsView />}
        {activeTab === 'symptoms' && <SymptomAnalyzerView />}
      </main>
    </div>
  );
}
