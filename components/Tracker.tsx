import React, { useState, useEffect } from 'react';
import { Check, Droplets, Pill, Dumbbell, Utensils, Save } from 'lucide-react';
import { WeeklyData, WeeklyEvaluation } from '../types';

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export const Tracker: React.FC = () => {
  const [activeWeek, setActiveWeek] = useState(1);
  const [trackingData, setTrackingData] = useState<WeeklyData>({});
  const [evaluations, setEvaluations] = useState<{[key: number]: WeeklyEvaluation}>({});

  useEffect(() => {
    const savedTracker = localStorage.getItem('secaps_tracker');
    if (savedTracker) setTrackingData(JSON.parse(savedTracker));
    
    const savedEvals = localStorage.getItem('secaps_evaluations');
    if (savedEvals) setEvaluations(JSON.parse(savedEvals));
  }, []);

  const toggleCheck = (week: number, dayIndex: number, type: string, subIndex?: number) => {
    const key = `w${week}_d${dayIndex}`;
    const currentDay = trackingData[key] || { water: [false, false, false], secaps: false, exercise: false, meals: false };
    
    let newData;
    if (type === 'water' && typeof subIndex === 'number') {
      const newWater = [...(currentDay.water || [false, false, false])];
      newWater[subIndex] = !newWater[subIndex];
      newData = { ...currentDay, water: newWater };
    } else {
      // @ts-ignore
      newData = { ...currentDay, [type]: !currentDay[type] };
    }

    const updatedTracking = { ...trackingData, [key]: newData };
    setTrackingData(updatedTracking);
    localStorage.setItem('secaps_tracker', JSON.stringify(updatedTracking));
  };

  const handleEvalChange = (field: keyof WeeklyEvaluation, value: string) => {
    const currentEval = evaluations[activeWeek] || {
        initialWeight: '', finalWeight: '', difference: '', daysSecaps: '', daysExercise: '', avgHydration: '', feeling: ''
    };
    const newEvals = { ...evaluations, [activeWeek]: { ...currentEval, [field]: value } };
    setEvaluations(newEvals);
    localStorage.setItem('secaps_evaluations', JSON.stringify(newEvals));
  };

  const getDayData = (week: number, dayIndex: number) => {
    return trackingData[`w${week}_d${dayIndex}`] || { water: [false, false, false], secaps: false, exercise: false, meals: false };
  };

  const currentEval = evaluations[activeWeek] || {
    initialWeight: '', finalWeight: '', difference: '', daysSecaps: '', daysExercise: '', avgHydration: '', feeling: ''
  };

  return (
    <div className="max-w-5xl mx-auto p-4 pb-20">
       <header className="mb-8 border-b pb-4 border-gray-200 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Controle Semanal</h2>
          <p className="text-gray-600 mt-2">A consistência é a chave para o resultado.</p>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(w => (
            <button
              key={w}
              onClick={() => setActiveWeek(w)}
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${
                activeWeek === w 
                ? 'bg-emerald-600 text-white shadow-md' 
                : 'bg-white text-gray-600 border hover:bg-gray-50'
              }`}
            >
              Semana {w}
            </button>
          ))}
        </div>
      </header>

      {/* TRACKER TABLE */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Dia</th>
                <th className="p-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <div className="flex flex-col items-center gap-1">
                    <Pill size={16} className="text-orange-500" /> Secaps Max
                  </div>
                </th>
                <th className="p-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                   <div className="flex flex-col items-center gap-1">
                    <Droplets size={16} className="text-blue-500" /> Água (2.25L)
                  </div>
                </th>
                <th className="p-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <div className="flex flex-col items-center gap-1">
                    <Dumbbell size={16} className="text-purple-500" /> Exercício
                  </div>
                </th>
                <th className="p-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <div className="flex flex-col items-center gap-1">
                    <Utensils size={16} className="text-green-500" /> Refeições OK
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {DAYS.map((day, idx) => {
                const data = getDayData(activeWeek, idx);
                return (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-bold text-gray-700">{day}</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => toggleCheck(activeWeek, idx, 'secaps')}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all mx-auto ${
                          data.secaps ? 'bg-orange-500 border-orange-500 text-white' : 'border-gray-300 text-transparent hover:border-orange-400'
                        }`}
                      >
                        <Check size={16} strokeWidth={4} />
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        {[0, 1, 2].map((i) => (
                           <button 
                            key={i}
                            onClick={() => toggleCheck(activeWeek, idx, 'water', i)}
                            className={`w-6 h-6 rounded border flex items-center justify-center transition-all ${
                              data.water[i] ? 'bg-blue-500 border-blue-500 text-white' : 'border-gray-300 text-transparent hover:border-blue-400'
                            }`}
                          >
                            <Check size={12} strokeWidth={4} />
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                       <button 
                        onClick={() => toggleCheck(activeWeek, idx, 'exercise')}
                        className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all mx-auto ${
                          data.exercise ? 'bg-purple-500 border-purple-500 text-white' : 'border-gray-300 text-transparent hover:border-purple-400'
                        }`}
                      >
                        <Check size={16} strokeWidth={4} />
                      </button>
                    </td>
                    <td className="p-4 text-center">
                       <button 
                        onClick={() => toggleCheck(activeWeek, idx, 'meals')}
                        className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all mx-auto ${
                          data.meals ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-green-400'
                        }`}
                      >
                        <Check size={16} strokeWidth={4} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* AVALIAÇÃO DA SEMANA */}
      <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
            📝 Avaliação da Semana {activeWeek}
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Peso Inicial (kg)</label>
                <input 
                    type="number" 
                    className="w-full p-2 rounded border border-gray-300"
                    value={currentEval.initialWeight}
                    onChange={e => handleEvalChange('initialWeight', e.target.value)}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Peso Final (kg)</label>
                <input 
                    type="number" 
                    className="w-full p-2 rounded border border-gray-300"
                    value={currentEval.finalWeight}
                    onChange={e => handleEvalChange('finalWeight', e.target.value)}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Diferença (kg)</label>
                <input 
                    type="text" 
                    className="w-full p-2 rounded border border-gray-300 bg-white"
                    placeholder="-2kg"
                    value={currentEval.difference}
                    onChange={e => handleEvalChange('difference', e.target.value)}
                />
            </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 mb-4">
             <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Dias c/ Secaps (/7)</label>
                <input 
                    type="number" 
                    className="w-full p-2 rounded border border-gray-300"
                    value={currentEval.daysSecaps}
                    onChange={e => handleEvalChange('daysSecaps', e.target.value)}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Dias c/ Exercício (/7)</label>
                <input 
                    type="number" 
                    className="w-full p-2 rounded border border-gray-300"
                    value={currentEval.daysExercise}
                    onChange={e => handleEvalChange('daysExercise', e.target.value)}
                />
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Hidratação (L/dia)</label>
                <input 
                    type="text" 
                    className="w-full p-2 rounded border border-gray-300"
                    value={currentEval.avgHydration}
                    onChange={e => handleEvalChange('avgHydration', e.target.value)}
                />
            </div>
        </div>
        
        <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Como se sentiu?</label>
            <textarea 
                className="w-full p-2 rounded border border-gray-300"
                rows={2}
                value={currentEval.feeling}
                onChange={e => handleEvalChange('feeling', e.target.value)}
            />
        </div>
      </div>
    </div>
  );
};