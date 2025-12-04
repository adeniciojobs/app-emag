import React, { useState } from 'react';
import { Section } from './types';
import { Sidebar } from './components/Sidebar';
import { Anamnesis } from './components/Anamnesis';
import { Calculators } from './components/Calculators';
import { Tracker } from './components/Tracker';
import { DailyRoutine } from './components/DailyRoutine';
import { FinalReview } from './components/FinalReview';
import { Cover, Protocol, Nutrition, Exercise } from './components/ContentPages';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [section, setSection] = useState<Section>(Section.COVER);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderSection = () => {
    switch (section) {
      case Section.COVER:
        return <Cover start={() => setSection(Section.ANAMNESIS)} />;
      case Section.INTRO:
        return (
            <div className="max-w-3xl mx-auto p-6 space-y-6 animate-fadeIn">
                 <h2 className="text-3xl font-bold text-gray-800">Bem-vindo à sua transformação! 🚀</h2>
                 <p className="text-lg text-gray-600 leading-relaxed">
                     Este programa foi desenvolvido para proporcionar um emagrecimento saudável, seguro e sustentável.
                 </p>
                 <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
                     <h3 className="font-bold text-xl">Pilares do Programa:</h3>
                     <ul className="space-y-3">
                         <li className="flex items-center gap-2"><span className="text-emerald-500">✔</span> Suplementação Natural com Secaps Max</li>
                         <li className="flex items-center gap-2"><span className="text-emerald-500">✔</span> Alimentação Equilibrada e Nutritiva</li>
                         <li className="flex items-center gap-2"><span className="text-emerald-500">✔</span> Exercícios Físicos Progressivos</li>
                         <li className="flex items-center gap-2"><span className="text-emerald-500">✔</span> Acompanhamento Estruturado</li>
                     </ul>
                 </div>
                 <button onClick={() => setSection(Section.ANAMNESIS)} className="text-emerald-600 font-bold hover:underline">Ir para Anamnese &rarr;</button>
            </div>
        );
      case Section.ANAMNESIS:
        return <Anamnesis />;
      case Section.MEASUREMENTS:
        return <Calculators />;
      case Section.DAILY_ROUTINE:
        return <DailyRoutine />;
      case Section.TRACKER:
        return <Tracker />;
      case Section.PROTOCOL:
        return <Protocol />;
      case Section.NUTRITION:
        return <Nutrition />;
      case Section.EXERCISE:
        return <Exercise />;
      case Section.FINAL_REVIEW:
        return <FinalReview />;
      default:
        return <Cover start={() => setSection(Section.ANAMNESIS)} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-gray-800">
      <Sidebar 
        currentSection={section} 
        setSection={setSection} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 h-screen overflow-y-auto relative scroll-smooth bg-gray-50">
        {/* Mobile Header */}
        <div className="md:hidden p-4 bg-white shadow-sm flex items-center justify-between sticky top-0 z-10">
            <span className="font-bold text-emerald-700 text-lg">Secaps Max</span>
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-600">
                <Menu size={24} />
            </button>
        </div>

        <div className="p-4 md:p-8">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default App;