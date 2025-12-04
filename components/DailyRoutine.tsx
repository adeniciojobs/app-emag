import React, { useState, useEffect } from 'react';
import { DailyRoutineData } from '../types';
import { Sun, Moon, Coffee, Award } from 'lucide-react';

export const DailyRoutine: React.FC = () => {
    const [checklist, setChecklist] = useState<DailyRoutineData>({});
    const [rewards, setRewards] = useState({ r2kg: '', r5kg: '', r15days: '', r30days: '', rFinal: '' });

    useEffect(() => {
        const saved = localStorage.getItem('secaps_daily_routine');
        if (saved) setChecklist(JSON.parse(saved));
        const savedRew = localStorage.getItem('secaps_rewards');
        if (savedRew) setRewards(JSON.parse(savedRew));
    }, []);

    const toggle = (id: string) => {
        const newData = { ...checklist, [id]: !checklist[id] };
        setChecklist(newData);
        localStorage.setItem('secaps_daily_routine', JSON.stringify(newData));
    };

    const handleReward = (key: string, val: string) => {
        const newR = { ...rewards, [key]: val };
        setRewards(newR);
        localStorage.setItem('secaps_rewards', JSON.stringify(newR));
    };

    return (
        <div className="max-w-3xl mx-auto p-4 space-y-8 animate-fadeIn pb-20">
             <header className="border-b pb-4">
                <h2 className="text-3xl font-bold text-gray-800">Rotina Diária de Sucesso</h2>
                <p className="text-gray-600">Siga o passo a passo todos os dias para garantir resultados.</p>
            </header>

            <div className="bg-white rounded-xl shadow border border-gray-100 p-6 space-y-6">
                <Section title="MANHÃ" icon={<Sun className="text-orange-500"/>}>
                     <Item id="d_m_1" label="Acordei e pesei (apenas 1x/semana)" checked={checklist['d_m_1']} toggle={() => toggle('d_m_1')} />
                     <Item id="d_m_2" label="Bebi 1 copo de água ao acordar" checked={checklist['d_m_2']} toggle={() => toggle('d_m_2')} />
                     <Item id="d_m_3" label="Café da manhã saudável realizado" checked={checklist['d_m_3']} toggle={() => toggle('d_m_3')} />
                     <Item id="d_m_4" label="Preparei marmita / Planejei refeições" checked={checklist['d_m_4']} toggle={() => toggle('d_m_4')} />
                </Section>
                
                <Section title="MEIO-DIA" icon={<Sun className="text-yellow-500"/>}>
                     <Item id="d_md_1" label="Tomei Secaps Max 30min antes do almoço" checked={checklist['d_md_1']} toggle={() => toggle('d_md_1')} highlight />
                     <Item id="d_md_2" label="Almoço equilibrado (50% vegetais)" checked={checklist['d_md_2']} toggle={() => toggle('d_md_2')} />
                     <Item id="d_md_3" label="Comi devagar e mastiguei bem" checked={checklist['d_md_3']} toggle={() => toggle('d_md_3')} />
                     <Item id="d_md_4" label="Bebi água durante a tarde" checked={checklist['d_md_4']} toggle={() => toggle('d_md_4')} />
                </Section>

                <Section title="TARDE" icon={<Coffee className="text-orange-700"/>}>
                     <Item id="d_t_1" label="Fiz um lanche saudável" checked={checklist['d_t_1']} toggle={() => toggle('d_t_1')} />
                     <Item id="d_t_2" label="Bebi mais água" checked={checklist['d_t_2']} toggle={() => toggle('d_t_2')} />
                     <Item id="d_t_3" label="Evitei tentações/doces" checked={checklist['d_t_3']} toggle={() => toggle('d_t_3')} />
                </Section>

                <Section title="NOITE" icon={<Moon className="text-indigo-500"/>}>
                     <Item id="d_n_1" label="Pratiquei exercícios (30-45min)" checked={checklist['d_n_1']} toggle={() => toggle('d_n_1')} />
                     <Item id="d_n_2" label="Jantar leve e saudável" checked={checklist['d_n_2']} toggle={() => toggle('d_n_2')} />
                     <Item id="d_n_3" label="Meta de água batida (2-3L)" checked={checklist['d_n_3']} toggle={() => toggle('d_n_3')} />
                     <Item id="d_n_4" label="Evitei comer após 20h" checked={checklist['d_n_4']} toggle={() => toggle('d_n_4')} />
                </Section>

                <Section title="ANTES DE DORMIR" icon={<Moon className="text-purple-500"/>}>
                     <Item id="d_s_1" label="Preenchi tabela de controle no app" checked={checklist['d_s_1']} toggle={() => toggle('d_s_1')} />
                     <Item id="d_s_2" label="Refleti sobre o dia" checked={checklist['d_s_2']} toggle={() => toggle('d_s_2')} />
                     <Item id="d_s_3" label="Dormi 7-8 horas" checked={checklist['d_s_3']} toggle={() => toggle('d_s_3')} />
                </Section>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
                <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2"><Award /> Sistema de Recompensas</h3>
                <p className="text-sm text-yellow-700 mb-4">Defina recompensas não-alimentares (Roupa nova, massagem, cinema, etc).</p>
                <div className="space-y-3">
                    <RewardInput label="Ao perder 2kg" val={rewards.r2kg} onChange={(v: string) => handleReward('r2kg', v)} />
                    <RewardInput label="Ao perder 5kg" val={rewards.r5kg} onChange={(v: string) => handleReward('r5kg', v)} />
                    <RewardInput label="Ao completar 15 dias" val={rewards.r15days} onChange={(v: string) => handleReward('r15days', v)} />
                    <RewardInput label="Ao completar 30 dias" val={rewards.r30days} onChange={(v: string) => handleReward('r30days', v)} />
                    <RewardInput label="Ao atingir meta final" val={rewards.rFinal} onChange={(v: string) => handleReward('rFinal', v)} />
                </div>
            </div>
        </div>
    );
};

const Section = ({ title, icon, children }: any) => (
    <div className="border-b pb-4 last:border-0 last:pb-0">
        <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2">{icon} {title}</h4>
        <div className="space-y-2 pl-6">{children}</div>
    </div>
);

const Item = ({ id, label, checked, toggle, highlight }: any) => (
    <div 
        onClick={toggle}
        className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${checked ? 'bg-emerald-50 text-emerald-800' : 'hover:bg-gray-50'} ${highlight ? 'font-bold' : ''}`}
    >
        <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${checked ? 'bg-emerald-500 border-emerald-500' : 'border-gray-300'}`}>
            {checked && <div className="w-2 h-4 border-r-2 border-b-2 border-white rotate-45 mb-1" />}
        </div>
        <span>{label}</span>
    </div>
);

const RewardInput = ({ label, val, onChange }: any) => (
    <div className="flex flex-col md:flex-row md:items-center gap-2">
        <span className="font-bold text-gray-700 w-48">{label}:</span>
        <input 
            type="text" 
            className="flex-1 p-2 border rounded border-yellow-300 focus:outline-none focus:border-yellow-500 bg-white"
            placeholder="Digite sua recompensa..."
            value={val}
            onChange={e => onChange(e.target.value)}
        />
    </div>
);
