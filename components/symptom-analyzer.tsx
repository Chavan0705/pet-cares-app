'use client';

import { useEffect, useState } from 'react';
import { getPets } from '@/lib/storage';
import { Pet } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { MessageCircle, Send, AlertTriangle } from 'lucide-react';
import { useChat } from '@ai-sdk/react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function SymptomAnalyzerView() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const { messages: chatMessages, input, setInput, handleSubmit, isLoading } = useChat({
    api: '/api/symptom-analyzer',
    body: {
      petProfile: selectedPet,
    },
  });

  useEffect(() => {
    setPets(getPets());
  }, []);

  useEffect(() => {
    if (chatMessages.length > 0) {
      setMessages(
        chatMessages.map((msg) => ({
          id: msg.id || Math.random().toString(),
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        }))
      );
    }
  }, [chatMessages]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      handleSubmit(e);
      setInput('');
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto h-[calc(100vh-64px)] md:h-screen flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
          <MessageCircle className="w-8 h-8 text-primary" />
          Symptom Analyzer
        </h1>
        <p className="text-muted-foreground">
          Chat with AI about your pet's symptoms and health concerns
        </p>
      </div>

      {pets.length === 0 ? (
        <Card className="p-12 bg-card text-center">
          <p className="text-muted-foreground">Add a pet first to use the symptom analyzer</p>
        </Card>
      ) : (
        <div className="flex-1 flex flex-col gap-4 min-h-0">
          {/* Pet Selection */}
          <Card className="p-4 bg-card">
            <label className="block text-sm font-medium text-foreground mb-2">
              Select a Pet
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {pets.map((pet) => (
                <button
                  key={pet.id}
                  onClick={() => {
                    setSelectedPet(pet);
                    setMessages([]);
                  }}
                  className={`p-2 rounded-lg border-2 transition-all text-center ${
                    selectedPet?.id === pet.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="text-xl mb-1">
                    {pet.type === 'dog' && '🐕'}
                    {pet.type === 'cat' && '🐱'}
                    {pet.type === 'rabbit' && '🐰'}
                    {pet.type === 'bird' && '🐦'}
                    {pet.type === 'hamster' && '🐹'}
                    {pet.type === 'other' && '🐾'}
                  </div>
                  <p className="font-bold text-foreground text-sm">{pet.name}</p>
                </button>
              ))}
            </div>
          </Card>

          {selectedPet && (
            <>
              {/* Warning Banner */}
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">
                  <strong>Important:</strong> This AI tool is for informational purposes only. Always
                  consult a qualified veterinarian for medical diagnosis and treatment.
                </p>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-auto bg-card rounded-lg p-4 space-y-4 min-h-0">
                {messages.length === 0 && (
                  <div className="h-full flex items-center justify-center text-center">
                    <div>
                      <MessageCircle className="w-12 h-12 text-muted-foreground opacity-20 mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        Describe your {selectedPet.name}&apos;s symptoms to get AI-powered analysis
                      </p>
                    </div>
                  </div>
                )}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-none'
                          : 'bg-muted text-muted-foreground rounded-bl-none'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg rounded-bl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleFormSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe the symptoms or health concern..."
                  className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Quick Suggestions */}
              {messages.length === 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                  {[
                    'Vomiting',
                    'Diarrhea',
                    'Loss of appetite',
                    'Lethargy',
                    'Itching',
                    'Coughing',
                    'Limping',
                    'Weight loss',
                  ].map((symptom) => (
                    <button
                      key={symptom}
                      onClick={() => setInput(`My pet has ${symptom}`)}
                      className="p-2 bg-muted hover:bg-primary/10 text-foreground rounded border border-border hover:border-primary/50 transition-colors"
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
