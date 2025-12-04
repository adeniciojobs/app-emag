import React from 'react';
import { Section } from '../types';
import { 
  BookOpen, 
  User, 
  Calculator, 
  CalendarCheck, 
  Utensils, 
  Dumbbell, 
  ClipboardCheck, 
  Pill,
  CheckSquare,
  Trophy,
  X
} from 'lucide-react';

interface SidebarProps {
  currentSection: Section;
  setSection: (s: Section) => void;
  isOpen: boolean;
  setIsOpen: (o: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentSection, setSection, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: Section.COVER, label: 'Capa', icon: BookOpen },
    { id: Section.INTRO, label: 'Bem-Vindo', icon: User },
    { id: Section.ANAMNESIS, label: 'Ficha de Anamnese', icon: ClipboardCheck },
    { id: Section.MEASUREMENTS, label: 'Metas e Medidas', icon: Calculator },
    { id: Section.PROTOCOL, label: 'Protocolo Secaps', icon: Pill },
    { id: Section.DAILY_ROUTINE, label: 'Rotina Diária', icon: CheckSquare },
    { id: Section.NUTRITION, label: 'Guia Alimentar', icon: Utensils },
    { id: Section.EXERCISE, label: 'Plano de Exercícios', icon: Dumbbell },
    { id: Section.TRACKER, label: 'Controle Semanal', icon: CalendarCheck },
    { id: Section.FINAL_REVIEW, label: 'Avaliação Final', icon: Trophy },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <div className={`
        fixed top-0 left-0 h-full bg-white shadow-xl z-30 transition-transform duration-300 ease-in-out w-64 flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-screen
      `}>
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-600 text-white shrink-0">
          <div>
            <h2 className="text-xl font-bold">Secaps Max</h2>
            <p className="text-xs opacity-90">30 Dias de Transformação</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto flex-1 custom-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSection(item.id);
                setIsOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium
                ${currentSection === item.id 
                  ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-600' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t text-xs text-gray-400 text-center shrink-0">
            © 2024 Secaps Max
        </div>
      </div>
    </>
  );
};