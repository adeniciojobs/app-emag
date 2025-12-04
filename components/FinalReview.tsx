import React, { useState, useEffect } from 'react';
import { FinalReviewData } from '../types';
import { Trophy, Star, ArrowRight } from 'lucide-react';

export const FinalReview: React.FC = () => {
  const [data, setData] = useState<FinalReviewData>({
    challenges: '', handledChallenges: '', doDifferently: '', achievedGoal: '', nextCycleAdjustments: '',
    qualitative: { energy: '', esteem: '', sleep: '', appetite: '', wellbeing: '' },
    achievements: { routine: false, diet: false, water: false, sleep: false, energy: false, clothes: false, compliments: false, stronger: false, lessSugar: false, posture: false }
  });

  useEffect(() => {
    const saved = localStorage.getItem('secaps_final_review');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const handleChange = (field: keyof FinalReviewData, value: any) => {
    const newData = { ...data, [field]: value };
    setData(newData);
    localStorage.setItem('secaps_final_review', JSON.stringify(newData));
  };

  const handleQualitative = (k: string, v: string) => {
      const newData = { ...data, qualitative: { ...data.qualitative, [k]: v } };
      setData(newData);
      localStorage.setItem('secaps_final_review', JSON.stringify(newData));
  };
  
  const toggleAchieve = (k: keyof typeof data.achievements) => {
      const newData = { ...data, achievements: { ...data.achievements, [k]: !data.achievements[k] } };
      setData(newData);
      localStorage.setItem('secaps_final_review', JSON.stringify(newData));
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8 animate-fadeIn pb-20">
         <header className="border-b pb-4 text-center">
             <Trophy size={48} className="text-yellow-500 mx-auto mb-2" />
             <h2 className="text-3xl font-bold text-gray-800">Avaliação Final dos 30 Dias</h2>
             <p className="text-gray-600">Celebre suas vitórias e planeje o futuro!</p>
        </header>

        {/* QUALITATIVE */}
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h3 className="text-xl font-bold text-emerald-800 mb-6">1. Como você se sente agora comparado ao início?</h3>
            <div className="space-y-6">
                <QualitativeRow label="Energia e Disposição" val={data.qualitative.energy} onChange={(v: string) => handleQualitative('energy', v)} />
                <QualitativeRow label="Autoestima e Confiança" val={data.qualitative.esteem} onChange={(v: string) => handleQualitative('esteem', v)} />
                <QualitativeRow label="Qualidade do Sono" val={data.qualitative.sleep} onChange={(v: string) => handleQualitative('sleep', v)} />
                <QualitativeRow label="Controle do Apetite" val={data.qualitative.appetite} onChange={(v: string) => handleQualitative('appetite', v)} />
                <QualitativeRow label="Bem-estar Geral" val={data.qualitative.wellbeing} onChange={(v: string) => handleQualitative('wellbeing', v)} />
            </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
             <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2"><Star className="fill-yellow-400 text-yellow-400"/> Conquistas Não-Numéricas</h3>
             <p className="text-sm mb-4 text-emerald-700">Marque tudo o que você alcançou:</p>
             <div className="grid md:grid-cols-2 gap-3">
                 {[
                     ['routine', 'Criei uma rotina de exercícios'], ['diet', 'Melhorei minha alimentação'],
                     ['water', 'Bebo mais água'], ['sleep', 'Durmo melhor'],
                     ['energy', 'Tenho mais energia'], ['clothes', 'Roupas mais folgadas'],
                     ['compliments', 'Recebi elogios'], ['stronger', 'Me sinto mais forte'],
                     ['lessSugar', 'Reduzi doces/frituras'], ['posture', 'Melhorei minha postura']
                 ].map(([k, l]) => (
                     <label key={k} className="flex items-center gap-2 bg-white p-3 rounded shadow-sm cursor-pointer">
                         <input type="checkbox" checked={data.achievements[k as keyof typeof data.achievements]} onChange={() => toggleAchieve(k as keyof typeof data.achievements)} className="text-emerald-500 h-5 w-5" />
                         <span className="text-gray-700">{l}</span>
                     </label>
                 ))}
             </div>
        </div>

        {/* REFLECTION */}
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 space-y-4">
            <h3 className="text-xl font-bold text-gray-800">2. Reflexão da Jornada</h3>
            <div>
                <label className="font-bold block mb-1">Qual foi sua maior dificuldade?</label>
                <textarea className="w-full p-2 border rounded" rows={2} value={data.challenges} onChange={e => handleChange('challenges', e.target.value)} />
            </div>
             <div>
                <label className="font-bold block mb-1">Como você lidou com ela?</label>
                <textarea className="w-full p-2 border rounded" rows={2} value={data.handledChallenges} onChange={e => handleChange('handledChallenges', e.target.value)} />
            </div>
             <div>
                <label className="font-bold block mb-1">O que você faria diferente?</label>
                <textarea className="w-full p-2 border rounded" rows={2} value={data.doDifferently} onChange={e => handleChange('doDifferently', e.target.value)} />
            </div>
        </div>

        {/* NEXT STEPS */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
             <h3 className="text-xl font-bold text-blue-800 mb-4">3. Próximos Passos</h3>
             <div className="mb-6">
                 <p className="font-bold text-blue-900 mb-2">ATINGIU SUA META?</p>
                 <div className="flex gap-4">
                     <button 
                        onClick={() => handleChange('achievedGoal', 'yes')}
                        className={`px-6 py-2 rounded-full font-bold transition-colors ${data.achievedGoal === 'yes' ? 'bg-green-500 text-white' : 'bg-white text-gray-600'}`}
                     >
                         SIM, CONSEGUI! 🎉
                     </button>
                     <button 
                         onClick={() => handleChange('achievedGoal', 'no')}
                         className={`px-6 py-2 rounded-full font-bold transition-colors ${data.achievedGoal === 'no' ? 'bg-orange-500 text-white' : 'bg-white text-gray-600'}`}
                     >
                         AINDA NÃO 💪
                     </button>
                 </div>
             </div>

             {data.achievedGoal === 'yes' && (
                 <div className="bg-green-100 p-4 rounded text-green-800 mb-4 animate-fadeIn">
                     <strong>Parabéns!</strong> Entre em fase de manutenção. Continue com Secaps Max por 1-2 meses e ajuste a meta para tonificação.
                 </div>
             )}
             {data.achievedGoal === 'no' && (
                 <div className="bg-orange-100 p-4 rounded text-orange-800 mb-4 animate-fadeIn">
                     <strong>Não desanime!</strong> Cada quilo conta. Revise o que funcionou e recomece o ciclo de 30 dias.
                 </div>
             )}

             <div>
                <label className="font-bold block mb-1 text-blue-900">Ajustes para o próximo ciclo (Ciclo 2):</label>
                <textarea 
                    className="w-full p-2 border rounded" 
                    rows={3} 
                    placeholder="Ex: Aumentar carga nos treinos, beber mais água..."
                    value={data.nextCycleAdjustments} 
                    onChange={e => handleChange('nextCycleAdjustments', e.target.value)} 
                />
            </div>
        </div>
        
        <div className="text-center p-6 bg-gray-50 rounded-xl">
            <h3 className="font-bold text-xl mb-2">Dica para Manter Resultados</h3>
            <p className="italic text-gray-600">"Emagrecimento saudável é uma maratona, não uma corrida de velocidade. Mantenha os hábitos!"</p>
        </div>
    </div>
  );
};

const QualitativeRow = ({ label, val, onChange }: any) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2 last:border-0">
        <span className="font-medium text-gray-700">{label}</span>
        <div className="flex gap-2">
            {['Muito melhor', 'Melhor', 'Igual', 'Pior'].map(opt => (
                <button 
                    key={opt}
                    onClick={() => onChange(opt)}
                    className={`text-xs px-3 py-1 rounded-full border transition-colors ${val === opt ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}`}
                >
                    {opt}
                </button>
            ))}
        </div>
    </div>
);
