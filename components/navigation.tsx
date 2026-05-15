'use client';

import { Heart, Home, PawPrint, Syringe, Calendar, FileText, Sparkles, MessageCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'pets', label: 'Pets', icon: PawPrint },
    { id: 'vaccinations', label: 'Vaccinations', icon: Syringe },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'health', label: 'Health Records', icon: FileText },
    { id: 'insights', label: 'AI Insights', icon: Sparkles },
    { id: 'symptoms', label: 'Symptom Analyzer', icon: MessageCircle },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-primary flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2 text-primary-foreground font-bold text-lg">
          <Heart className="w-5 h-5" />
          PetCare
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-primary-foreground"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } fixed md:static top-16 md:top-0 left-0 h-[calc(100vh-4rem)] md:h-screen w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 flex flex-col z-40`}
      >
        {/* Header */}
        <div className="hidden md:flex items-center gap-2 p-6 border-b border-sidebar-border">
          <Heart className="w-6 h-6 text-sidebar-primary" />
          <span className="text-xl font-bold text-sidebar-foreground">PetCare</span>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border text-sidebar-foreground text-sm">
          <p className="text-sidebar-foreground opacity-75">
            Your pet&apos;s health companion
          </p>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30 mt-16"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main Content Offset for Mobile */}
      <div className="md:hidden h-16" />
    </>
  );
}
