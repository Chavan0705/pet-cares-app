'use client';

import { useEffect, useState } from 'react';
import { getPets, getHealthRecords, getVaccinations, getAppointments } from '@/lib/storage';
import { Pet, HealthRecord, Vaccination, Appointment } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Sparkles, Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';
import { useCompletion } from '@ai-sdk/react';

export default function AIInsightsView() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [petData, setPetData] = useState<{
    health: HealthRecord[];
    vaccinations: Vaccination[];
    appointments: Appointment[];
  } | null>(null);

  const [completion, setCompletion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');

  useEffect(() => {
    setPets(getPets());
  }, []);

  useEffect(() => {
    if (selectedPet) {
      setPetData({
        health: getHealthRecords(selectedPet.id),
        vaccinations: getVaccinations(selectedPet.id),
        appointments: getAppointments(selectedPet.id),
      });
    }
  }, [selectedPet]);

  const buildPrompt = () => {
    if (!selectedPet || !petData) return '';

    const prompt = `You are a helpful pet health advisor. Based on the following pet information, provide personalized health insights and recommendations:

Pet Profile:
- Name: ${selectedPet.name}
- Type: ${selectedPet.type}
- Breed: ${selectedPet.breed}
- Age: ${selectedPet.age} years
- Weight: ${selectedPet.weight} lbs
- Known Allergies: ${selectedPet.allergies.length > 0 ? selectedPet.allergies.join(', ') : 'None'}

Recent Health Records (${petData.health.length}):
${
  petData.health.slice(0, 5).map((r) => `- ${r.title} (${r.date}): ${r.description}`).join('\n') ||
  'No recent health records'
}

Vaccination Status (${petData.vaccinations.length}):
${
  petData.vaccinations
    .slice(0, 3)
    .map((v) => `- ${v.name}: Last given ${v.dateAdministered}, Next due ${v.nextDueDate}`)
    .join('\n') || 'No vaccination records'
}

Please provide:
1. Overall health assessment
2. Vaccination status recommendations
3. Diet and exercise suggestions for this pet type and age
4. Preventive care recommendations
5. Any concerning trends or areas to monitor

Be concise, friendly, and specific to this pet's needs.`;

    return prompt;
  };

  const handleGetInsights = async (prompt: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/health-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      setCompletion(data.text || '');
    } catch (error) {
      console.error('Error fetching insights:', error);
      setCompletion('Error getting insights. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getHealthTips = () => {
    if (!selectedPet) return [];

    const tips = [];

    // Age-based tips
    if (selectedPet.age < 1) {
      tips.push({
        title: 'Puppy/Kitten Care',
        description: 'Ensure frequent vet checkups every 3-4 weeks for vaccination series',
        icon: Lightbulb,
      });
    }

    if (selectedPet.age > 7) {
      tips.push({
        title: 'Senior Pet Care',
        description:
          'Consider bi-annual checkups and specialized senior pet screenings (dental, bloodwork)',
        icon: TrendingUp,
      });
    }

    // Type-based tips
    if (selectedPet.type === 'dog') {
      tips.push({
        title: 'Exercise Requirements',
        description: 'Most dogs need 30-60 minutes of daily exercise for optimal health',
        icon: Lightbulb,
      });
    }

    if (selectedPet.type === 'cat') {
      tips.push({
        title: 'Dental Health',
        description: 'Cats are prone to dental disease - consider annual dental cleanings',
        icon: AlertCircle,
      });
    }

    // Allergy warnings
    if (selectedPet.allergies.length > 0) {
      tips.push({
        title: 'Allergy Management',
        description: `Monitor for reactions to: ${selectedPet.allergies.join(', ')}`,
        icon: AlertCircle,
      });
    }

    return tips.length > 0 ? tips : [];
  };

  const tips = getHealthTips();

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-accent" />
          AI Health Insights
        </h1>
        <p className="text-muted-foreground">
          Get AI-powered health recommendations tailored to your pet
        </p>
      </div>

      {pets.length === 0 ? (
        <Card className="p-12 bg-card text-center">
          <p className="text-muted-foreground">Add a pet first to get AI health insights</p>
        </Card>
      ) : (
        <div className="space-y-8">
          {/* Pet Selection */}
          <Card className="p-6 bg-card">
            <label className="block text-sm font-medium text-foreground mb-2">
              Select a Pet
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pets.map((pet) => (
                <button
                  key={pet.id}
                  onClick={() => setSelectedPet(pet)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedPet?.id === pet.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-2xl mb-2">
                    {pet.type === 'dog' && '🐕'}
                    {pet.type === 'cat' && '🐱'}
                    {pet.type === 'rabbit' && '🐰'}
                    {pet.type === 'bird' && '🐦'}
                    {pet.type === 'hamster' && '🐹'}
                    {pet.type === 'other' && '🐾'}
                  </div>
                  <p className="font-bold text-foreground">{pet.name}</p>
                  <p className="text-xs text-muted-foreground">{pet.age} years old</p>
                </button>
              ))}
            </div>
          </Card>

          {selectedPet && (
            <>
              {/* Quick Health Tips */}
              {tips.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">Quick Health Tips</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tips.map((tip, idx) => {
                      const IconComponent = tip.icon;
                      return (
                        <Card key={idx} className="p-4 bg-card border-l-4 border-l-accent">
                          <div className="flex gap-3">
                            <IconComponent className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-foreground text-sm">{tip.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {tip.description}
                              </p>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* AI Insights Section */}
              <Card className="p-6 bg-card">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  Personalized Health Assessment
                </h2>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (input.trim()) {
                      handleGetInsights(input);
                      setInput('');
                    }
                  }}
                  className="space-y-4 mb-6"
                >
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything about your pet's health... or I can provide a general health assessment"
                    className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={3}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? 'Analyzing...' : 'Get Health Insights'}
                  </button>
                </form>

                {completion && (
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h3 className="font-semibold text-foreground mb-2">AI Assessment:</h3>
                    <div className="text-foreground text-sm leading-relaxed whitespace-pre-wrap">
                      {completion}
                    </div>
                  </div>
                )}

                {!completion && !isLoading && (
                  <button
                    onClick={() => {
                      handleGetInsights(buildPrompt());
                    }}
                    className="w-full px-4 py-3 bg-primary/10 text-primary rounded-lg border border-primary/20 font-medium hover:bg-primary/20 transition-colors"
                  >
                    Generate General Health Assessment
                  </button>
                )}
              </Card>
            </>
          )}
        </div>
      )}
    </div>
  );
}
