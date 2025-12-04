import React, { useState, useEffect } from 'react';
import { MeasurementsData, MeasurementEntry } from '../types';
import { Save } from 'lucide-react';

export const Calculators: React.FC = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [imc, setImc] = useState<number | null>(null);
  
  const [measurements, setMeasurements] = useState<MeasurementsData>({
      start: { weight: '', neck: '', shoulders: '', chest: '', waist: '', abdomen: '', hips: '', thighRight: '', thighLeft: '', armRight: '', armLeft: '' },
      week2: { weight: '', neck: '', shoulders: '', chest: '', waist: '', abdomen: '', hips: '', thighRight: '', thighLeft: '', armRight: '', armLeft: '' },
      week4: { weight: '', neck: '', shoulders: '', chest: '', waist: '', abdomen: '', hips: '', thighRight: '', thighLeft: '', armRight: '', armLeft: '' },
  });

  useEffect(() => {
    const saved = localStorage.getItem('secaps_measurements');
    if (saved) setMeasurements(JSON.parse(saved));
  }, []);

  const handleMeasureChange = (period: keyof MeasurementsData, field: keyof MeasurementEntry, value: string) => {
    const newData = { ...measurements, [period]: { ...measurements[period], [field]: value } };
    setMeasurements(newData);
    localStorage.setItem('secaps_measurements', JSON.stringify(newData));
  };

  const calculateIMC = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w && h) {
      const val = w / (h * h);
      setImc(parseFloat(val.toFixed(2)));
    }
  };

  const getImcStatus = (val: number) => {
    if (val < 18.5) return { label: 'Abaixo do peso', color: 'text-blue-500', advice: 'Consulte nutricionista' };
    if (val < 24.9) return { label: 'Peso normal', color: 'text-green-500', advice: 'Manutenção/1-2kg' };
    if (val < 29.9) return { label: 'Sobrepeso', color: 'text-yellow-500', advice: 'Meta: 2-4kg' };
    if (val < 34.9) return { label: 'Obesidade Grau I', color: 'text-orange-500', advice: 'Meta: 3-5kg' };
    if (val < 39.9) return { label: 'Obesidade Grau II', color: 'text-red-500', advice: 'Meta: 3-5kg + Acompanhamento' };
    return { label: 'Obesidade Grau III', color: 'text-red-700', advice: 'Acompanhamento médico obrigatório' };
  };

  const status = imc ? getImcStatus(imc) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-4 pb-20 animate-fadeIn">
      <header className="border-b pb-4 border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">Metas e Medidas</h2>
        <p className="text-gray-600 mt-2">Acompanhe sua evolução física e métricas de saúde.</p>
      </header>

      {/* IMC CALCULATOR */}
      <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-500">
          <h3 className="text-xl font-bold mb-4">Calculadora de IMC</h3>
          <div className="grid md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700">Peso (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full p-3 border rounded-lg"
                placeholder="Ex: 80"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Altura (m)</label>
              <input 
                type="number" 
                step="0.01"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full p-3 border rounded-lg"
                placeholder="Ex: 1.70"
              />
            </div>
            <button 
              onClick={calculateIMC}
              className="bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Calcular
            </button>
          </div>

          {imc && status && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center border border-gray-200">
              <div className="flex justify-center items-center gap-4">
                  <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wide">Seu IMC</p>
                      <p className="text-4xl font-extrabold text-gray-900">{imc}</p>
                  </div>
                  <div className="text-left border-l pl-4 border-gray-300">
                      <p className={`text-lg font-bold ${status.color}`}>{status.label}</p>
                      <p className="text-sm text-gray-600">{status.advice}</p>
                  </div>
              </div>
            </div>
          )}
      </div>

      {/* BODY MEASUREMENTS TABLE */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 bg-emerald-50 border-b border-emerald-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-emerald-800">📏 Controle de Medidas Corporais</h3>
              <p className="text-xs text-emerald-600">Meça sempre no mesmo horário (pref. jejum)</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">Medida</th>
                        <th className="px-6 py-3">Início</th>
                        <th className="px-6 py-3">Semana 2</th>
                        <th className="px-6 py-3">Semana 4</th>
                    </tr>
                </thead>
                <tbody>
                    {[
                        { k: 'weight', l: 'Peso (kg)' },
                        { k: 'neck', l: 'Pescoço (cm)' },
                        { k: 'shoulders', l: 'Ombros (cm)' },
                        { k: 'chest', l: 'Tórax (cm)' },
                        { k: 'waist', l: 'Cintura (cm)' },
                        { k: 'abdomen', l: 'Abdômen (cm)' },
                        { k: 'hips', l: 'Quadril (cm)' },
                        { k: 'thighRight', l: 'Coxa Dir (cm)' },
                        { k: 'thighLeft', l: 'Coxa Esq (cm)' },
                        { k: 'armRight', l: 'Braço Dir (cm)' },
                        { k: 'armLeft', l: 'Braço Esq (cm)' },
                    ].map((row) => (
                        <tr key={row.k} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{row.l}</td>
                            {(['start', 'week2', 'week4'] as const).map(p => (
                                <td key={p} className="px-6 py-4">
                                    <input 
                                        type="number" 
                                        className="w-full p-1 border rounded focus:ring-emerald-500 focus:border-emerald-500"
                                        value={measurements[p][row.k as keyof MeasurementEntry]}
                                        onChange={(e) => handleMeasureChange(p, row.k as keyof MeasurementEntry, e.target.value)}
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                    <tr className="bg-emerald-50 font-bold">
                        <td className="px-6 py-4">Perda Total</td>
                        <td className="px-6 py-4 text-center">-</td>
                        <td className="px-6 py-4 text-center">
                            {measurements.start.weight && measurements.week2.weight 
                             ? (parseFloat(measurements.start.weight) - parseFloat(measurements.week2.weight)).toFixed(1) + 'kg'
                             : '-'}
                        </td>
                         <td className="px-6 py-4 text-center text-emerald-700">
                             {measurements.start.weight && measurements.week4.weight 
                             ? (parseFloat(measurements.start.weight) - parseFloat(measurements.week4.weight)).toFixed(1) + 'kg'
                             : '-'}
                        </td>
                    </tr>
                </tbody>
            </table>
          </div>
      </div>
    </div>
  );
};
