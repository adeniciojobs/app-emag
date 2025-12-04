import React, { useState, useEffect } from 'react';
import { UserData } from '../types';
import { Save, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export const Anamnesis: React.FC = () => {
  const initialData: UserData = {
    name: '', birthDate: '', age: '', sex: '', phone: '', email: '', startDate: '',
    weight: '', height: '', imc: '', neck: '', shoulders: '', chest: '', waist: '', abdomen: '', hips: '',
    thighRight: '', thighLeft: '', armRight: '', armLeft: '',
    conditions: false, conditionsDetail: '', medications: false, medicationsDetail: '',
    allergyShellfish: false, pregnantBreastfeeding: false, thyroid: false, thyroidType: '',
    diabetes: false, diabetesType: '', cardioIssues: false, cardioDetail: '', gastroIssues: false, gastroDetail: '',
    idealWeight: '', weightToLose: '', triedLosingBefore: false, triedLosingFrequency: '', triedLosingMethod: '',
    usedSupplements: false, usedSupplementsDetail: '', usedSupplementsResult: '', reboundEffect: false, reboundFrequency: '',
    dietQuality: '', mealsPerDay: '', fastFoodFreq: '', sweetsFreq: '', sodaFreq: '', waterIntake: '', alcoholFreq: '', snacking: '',
    activityLevel: '', activityFreq: '', activityType: '', timeAvailable: '', physicalLimitations: false, physicalLimitationsDetail: '',
    anxietyEating: '', stressLevel: '', sleepQuality: '', motivationLevel: '', mainMotivation: '',
    monthGoal: '', committed: '',
    commitPrepMeals: false, commitExercise: false, commitSecaps: false, commitTable: false,
    signature: '', signatureDate: ''
  };

  const [data, setData] = useState<UserData>(initialData);
  const [showInterpretation, setShowInterpretation] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('secaps_anamnesis_full');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const handleChange = (field: keyof UserData, value: any) => {
    const newData = { ...data, [field]: value };
    setData(newData);
    localStorage.setItem('secaps_anamnesis_full', JSON.stringify(newData));
  };

  const calculateIMC = () => {
    const w = parseFloat(data.weight);
    const h = parseFloat(data.height);
    if (w && h) {
        const imc = (w / (h * h)).toFixed(2);
        handleChange('imc', imc);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn p-4 pb-20">
      <header className="mb-8 border-b pb-4 border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800">Ficha de Anamnese</h2>
        <p className="text-gray-600 mt-2">Preencha com sinceridade. O autoconhecimento é o primeiro passo.</p>
      </header>

      {/* DADOS PESSOAIS */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center gap-2">1. Dados Pessoais</h3>
        <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
                <label className="label">Nome Completo</label>
                <input type="text" className="input" value={data.name} onChange={e => handleChange('name', e.target.value)} />
            </div>
            <div>
                <label className="label">Data de Nascimento</label>
                <input type="date" className="input" value={data.birthDate} onChange={e => handleChange('birthDate', e.target.value)} />
            </div>
            <div>
                <label className="label">Idade</label>
                <input type="number" className="input" value={data.age} onChange={e => handleChange('age', e.target.value)} />
            </div>
            <div>
                <label className="label">Sexo</label>
                <select className="input" value={data.sex} onChange={e => handleChange('sex', e.target.value)}>
                    <option value="">Selecione</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Outro">Outro</option>
                </select>
            </div>
             <div>
                <label className="label">Telefone</label>
                <input type="tel" className="input" value={data.phone} onChange={e => handleChange('phone', e.target.value)} />
            </div>
             <div className="md:col-span-2">
                <label className="label">E-mail</label>
                <input type="email" className="input" value={data.email} onChange={e => handleChange('email', e.target.value)} />
            </div>
            <div>
                <label className="label">Data de Início do Programa</label>
                <input type="date" className="input" value={data.startDate} onChange={e => handleChange('startDate', e.target.value)} />
            </div>
        </div>
      </section>

      {/* DADOS ANTROPOMÉTRICOS */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center gap-2">2. Dados Antropométricos Iniciais</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div>
                <label className="label">Peso Atual (kg)</label>
                <input type="number" className="input" value={data.weight} onBlur={calculateIMC} onChange={e => handleChange('weight', e.target.value)} />
            </div>
            <div>
                <label className="label">Altura (m)</label>
                <input type="number" step="0.01" className="input" value={data.height} onBlur={calculateIMC} onChange={e => handleChange('height', e.target.value)} />
            </div>
            <div>
                <label className="label">IMC (Peso ÷ Altura²)</label>
                <input type="text" className="input bg-gray-50" readOnly value={data.imc} />
            </div>
        </div>
        <h4 className="font-bold text-gray-700 mb-3">Medidas Corporais (cm):</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Pescoço', 'Ombros', 'Tórax', 'Cintura', 'Abdômen', 'Quadril'].map((label) => {
                const key = { 'Pescoço': 'neck', 'Ombros': 'shoulders', 'Tórax': 'chest', 'Cintura': 'waist', 'Abdômen': 'abdomen', 'Quadril': 'hips' }[label] as keyof UserData;
                return (
                    <div key={key}>
                        <label className="label">{label}</label>
                        <input type="number" className="input" value={data[key] as string} onChange={e => handleChange(key, e.target.value)} />
                    </div>
                )
            })}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            <div><label className="label">Coxa Dir.</label><input type="number" className="input" value={data.thighRight} onChange={e => handleChange('thighRight', e.target.value)} /></div>
            <div><label className="label">Coxa Esq.</label><input type="number" className="input" value={data.thighLeft} onChange={e => handleChange('thighLeft', e.target.value)} /></div>
            <div><label className="label">Braço Dir.</label><input type="number" className="input" value={data.armRight} onChange={e => handleChange('armRight', e.target.value)} /></div>
            <div><label className="label">Braço Esq.</label><input type="number" className="input" value={data.armLeft} onChange={e => handleChange('armLeft', e.target.value)} /></div>
        </div>
      </section>

      {/* HISTÓRICO DE SAÚDE */}
      <section className="bg-orange-50 p-6 rounded-xl border border-orange-200">
        <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">3. Histórico de Saúde</h3>
        
        <div className="space-y-4">
            <YesNoInput label="1. Possui alguma condição de saúde diagnosticada?" checked={data.conditions} onChange={v => handleChange('conditions', v)} detail={data.conditionsDetail} onDetailChange={v => handleChange('conditionsDetail', v)} detailLabel="Qual(is)?" />
            <YesNoInput label="2. Faz uso de medicamentos contínuos?" checked={data.medications} onChange={v => handleChange('medications', v)} detail={data.medicationsDetail} onDetailChange={v => handleChange('medicationsDetail', v)} detailLabel="Qual(is)?" />
            
            <div className="p-3 bg-white rounded border border-red-100">
                <label className="flex items-center gap-2 font-bold text-gray-800">
                    <input type="checkbox" checked={data.allergyShellfish} onChange={e => handleChange('allergyShellfish', e.target.checked)} className="checkbox text-red-600" />
                    3. Tem alergia a crustáceos? 
                </label>
                {data.allergyShellfish && <span className="text-red-600 text-sm font-bold block ml-6 mt-1">⚠️ CONTRAINDICAÇÃO para uso do Secaps Max</span>}
            </div>

            <div className="p-3 bg-white rounded border border-red-100">
                <label className="flex items-center gap-2 font-bold text-gray-800">
                    <input type="checkbox" checked={data.pregnantBreastfeeding} onChange={e => handleChange('pregnantBreastfeeding', e.target.checked)} className="checkbox text-red-600" />
                    4. Está gestante ou amamentando?
                </label>
                {data.pregnantBreastfeeding && <span className="text-red-600 text-sm font-bold block ml-6 mt-1">⚠️ Consulte médico antes de usar Secaps Max</span>}
            </div>

            <div className="space-y-2">
                 <label className="font-medium block">5. Possui problemas de tireoide?</label>
                 <div className="flex gap-4 flex-wrap">
                    <label className="flex items-center gap-1"><input type="radio" name="thyroid" checked={!data.thyroid} onChange={() => handleChange('thyroid', false)} /> Não</label>
                    <label className="flex items-center gap-1"><input type="radio" name="thyroid" checked={data.thyroid} onChange={() => handleChange('thyroid', true)} /> Sim</label>
                 </div>
                 {data.thyroid && (
                    <select className="input mt-1" value={data.thyroidType} onChange={e => handleChange('thyroidType', e.target.value)}>
                        <option value="">Selecione o tipo...</option>
                        <option value="Hipotireoidismo">Hipotireoidismo</option>
                        <option value="Hipertireoidismo">Hipertireoidismo</option>
                        <option value="Outro">Outro</option>
                    </select>
                 )}
            </div>
             
             <div className="space-y-2">
                 <label className="font-medium block">6. Tem diabetes?</label>
                 <div className="flex gap-4 flex-wrap">
                    <label className="flex items-center gap-1"><input type="radio" name="diabetes" checked={!data.diabetes} onChange={() => handleChange('diabetes', false)} /> Não</label>
                    <label className="flex items-center gap-1"><input type="radio" name="diabetes" checked={data.diabetes} onChange={() => handleChange('diabetes', true)} /> Sim</label>
                 </div>
                 {data.diabetes && (
                    <select className="input mt-1" value={data.diabetesType} onChange={e => handleChange('diabetesType', e.target.value)}>
                        <option value="">Selecione o tipo...</option>
                        <option value="Tipo 1">Tipo 1</option>
                        <option value="Tipo 2">Tipo 2</option>
                    </select>
                 )}
            </div>

            <YesNoInput label="7. Problemas cardiovasculares?" checked={data.cardioIssues} onChange={v => handleChange('cardioIssues', v)} detail={data.cardioDetail} onDetailChange={v => handleChange('cardioDetail', v)} detailLabel="Especifique:" />
            <YesNoInput label="8. Problemas gastrointestinais?" checked={data.gastroIssues} onChange={v => handleChange('gastroIssues', v)} detail={data.gastroDetail} onDetailChange={v => handleChange('gastroDetail', v)} detailLabel="Especifique:" />

        </div>
      </section>

      {/* HISTÓRICO DE PESO */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4">4. Histórico de Peso</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div><label className="label">9. Peso Ideal/Objetivo</label><input type="number" className="input" value={data.idealWeight} onChange={e => handleChange('idealWeight', e.target.value)} /></div>
            <div><label className="label">Peso a perder (kg)</label><input type="number" className="input" value={data.weightToLose} onChange={e => handleChange('weightToLose', e.target.value)} /></div>
        </div>
        <YesNoInput label="10. Já tentou emagrecer antes?" checked={data.triedLosingBefore} onChange={v => handleChange('triedLosingBefore', v)} detail={data.triedLosingMethod} onDetailChange={v => handleChange('triedLosingMethod', v)} detailLabel="Quantas vezes? Como foi?" />
        <YesNoInput label="11. Já usou outros suplementos?" checked={data.usedSupplements} onChange={v => handleChange('usedSupplements', v)} detail={data.usedSupplementsDetail} onDetailChange={v => handleChange('usedSupplementsDetail', v)} detailLabel="Qual(is)? Resultado:" />
        <div className="mt-4">
             <label className="label">12. Ganhou peso após parar algum programa? (Efeito sanfona)</label>
             <div className="flex gap-4">
                <label className="flex items-center gap-1"><input type="radio" checked={!data.reboundEffect} onChange={() => handleChange('reboundEffect', false)} /> Não</label>
                <label className="flex items-center gap-1"><input type="radio" checked={data.reboundEffect} onChange={() => handleChange('reboundEffect', true)} /> Sim</label>
             </div>
        </div>
      </section>

      {/* ESTILO DE VIDA */}
      <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4">5. Estilo de Vida e Hábitos</h3>
        <div className="space-y-4">
            <SelectInput label="13. Classificação da alimentação atual" value={data.dietQuality} onChange={v => handleChange('dietQuality', v)} options={['Muito saudável', 'Saudável', 'Regular', 'Pouco saudável', 'Nada saudável']} />
            <SelectInput label="14. Quantas refeições faz por dia?" value={data.mealsPerDay} onChange={v => handleChange('mealsPerDay', v)} options={['1-2 refeições', '3 refeições', '4-5 refeições', 'Mais de 5']} />
            <SelectInput label="15. Consome fast food/ultraprocessados?" value={data.fastFoodFreq} onChange={v => handleChange('fastFoodFreq', v)} options={['Nunca', 'Raramente (1x/mês)', 'Às vezes (1-2x/sem)', 'Frequentemente (3+)', 'Diariamente']} />
            <SelectInput label="16. Ingere doces/açúcar?" value={data.sweetsFreq} onChange={v => handleChange('sweetsFreq', v)} options={['Não', 'Raramente', 'Às vezes', 'Frequentemente', 'Diariamente']} />
            <SelectInput label="17. Consome refrigerantes/açucarados?" value={data.sodaFreq} onChange={v => handleChange('sodaFreq', v)} options={['Não', 'Raramente', 'Às vezes', 'Frequentemente', 'Diariamente']} />
            <SelectInput label="18. Litros de água por dia?" value={data.waterIntake} onChange={v => handleChange('waterIntake', v)} options={['Menos de 1L', '1-1.5L', '1.5-2L', '2-3L', 'Mais de 3L']} />
            <SelectInput label="19. Bebidas alcoólicas?" value={data.alcoholFreq} onChange={v => handleChange('alcoholFreq', v)} options={['Não', 'Raramente', 'Socialmente', 'Frequentemente']} />
            <SelectInput label="20. Costuma beliscar?" value={data.snacking} onChange={v => handleChange('snacking', v)} options={['Não', 'Raramente', 'Às vezes', 'Frequentemente']} />
        </div>
      </section>

       {/* ATIVIDADE FÍSICA */}
       <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4">6. Atividade Física</h3>
        <div className="space-y-4">
             <SelectInput label="21. Pratica exercícios atualmente?" value={data.activityLevel} onChange={v => handleChange('activityLevel', v)} options={['Não, sedentário(a)', 'Não, mas pretendo', 'Sim, ocasionalmente', 'Sim, regularmente']} />
             <SelectInput label="22. Frequência semanal?" value={data.activityFreq} onChange={v => handleChange('activityFreq', v)} options={['1-2 vezes', '3-4 vezes', '5-6 vezes', 'Diariamente']} />
             
             <div>
                <label className="label">23. Tipo de exercício que pratica/pretende:</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                    {['Caminhada', 'Corrida', 'Musculação', 'Em casa', 'Natação', 'Ciclismo', 'Dança', 'Outro'].map(type => (
                        <label key={type} className="flex items-center gap-2 text-sm">
                            <input type="radio" name="activityType" checked={data.activityType === type} onChange={() => handleChange('activityType', type)} /> {type}
                        </label>
                    ))}
                </div>
             </div>

             <SelectInput label="24. Tempo disponível?" value={data.timeAvailable} onChange={v => handleChange('timeAvailable', v)} options={['15-20 min', '30 min', '45 min', '1 hora ou mais']} />
             <YesNoInput label="25. Possui limitações físicas?" checked={data.physicalLimitations} onChange={v => handleChange('physicalLimitations', v)} detail={data.physicalLimitationsDetail} onDetailChange={v => handleChange('physicalLimitationsDetail', v)} detailLabel="Qual(is)?" />
        </div>
      </section>

      {/* EMOCIONAL */}
       <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-emerald-700 mb-4">7. Aspectos Emocionais</h3>
        <div className="space-y-4">
             <SelectInput label="26. Come por ansiedade/estresse?" value={data.anxietyEating} onChange={v => handleChange('anxietyEating', v)} options={['Nunca', 'Raramente', 'Às vezes', 'Frequentemente', 'Sempre']} />
             <SelectInput label="27. Nível de estresse atual" value={data.stressLevel} onChange={v => handleChange('stressLevel', v)} options={['Baixo', 'Moderado', 'Alto', 'Muito Alto']} />
             <SelectInput label="28. Qualidade do sono" value={data.sleepQuality} onChange={v => handleChange('sleepQuality', v)} options={['Ótima (7-9h)', 'Boa (6-8h)', 'Regular', 'Ruim (<6h)']} />
             <div>
                <label className="label">29. Motivação para emagrecer (1 a 10)</label>
                <input type="range" min="1" max="10" value={data.motivationLevel || 5} onChange={e => handleChange('motivationLevel', e.target.value)} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                <div className="text-center font-bold text-emerald-600">{data.motivationLevel || 5}</div>
             </div>
             <div>
                <label className="label">30. Principal motivo:</label>
                 <select className="input" value={data.mainMotivation} onChange={e => handleChange('mainMotivation', e.target.value)}>
                    <option value="">Selecione</option>
                    <option value="Saúde">Saúde</option>
                    <option value="Estética">Estética</option>
                    <option value="Autoestima">Autoestima</option>
                    <option value="Recomendação Médica">Recomendação Médica</option>
                </select>
             </div>
        </div>
      </section>

       {/* EXPECTATIVAS E COMPROMISSO */}
       <section className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-800 mb-4">8. Expectativas e Compromisso</h3>
        <div className="space-y-4">
            <div>
                <label className="label font-bold text-emerald-900">31. Meta de perda este mês (kg)?</label>
                <input type="number" className="input" placeholder="Rec: 2-4kg" value={data.monthGoal} onChange={e => handleChange('monthGoal', e.target.value)} />
            </div>
             <SelectInput label="32. Está disposto(a) a seguir por 30 dias?" value={data.committed} onChange={v => handleChange('committed', v)} options={['Sim, totalmente', 'Sim, com flexibilidade', 'Ainda em dúvida']} />
             
             <div className="bg-white p-4 rounded-lg border border-emerald-100">
                <p className="font-bold mb-2">33. Pode dedicar tempo para:</p>
                <div className="space-y-2">
                    <Checkbox label="Preparar refeições saudáveis?" checked={data.commitPrepMeals} onChange={v => handleChange('commitPrepMeals', v)} />
                    <Checkbox label="Exercitar-se regularmente?" checked={data.commitExercise} onChange={v => handleChange('commitExercise', v)} />
                    <Checkbox label="Tomar o Secaps Max diariamente?" checked={data.commitSecaps} onChange={v => handleChange('commitSecaps', v)} />
                    <Checkbox label="Preencher tabelas de controle?" checked={data.commitTable} onChange={v => handleChange('commitTable', v)} />
                </div>
             </div>

             <div className="mt-4 pt-4 border-t border-emerald-200">
                <label className="label">Assinatura do Compromisso:</label>
                <input type="text" placeholder="Digite seu nome" className="input bg-transparent border-b-2 border-emerald-500 rounded-none px-0" value={data.signature} onChange={e => handleChange('signature', e.target.value)} />
                <div className="text-right text-sm mt-1 text-emerald-700">Data: {new Date().toLocaleDateString()}</div>
             </div>
        </div>
      </section>

      <div className="flex justify-center mt-8">
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-emerald-700 transition-transform hover:scale-105" onClick={() => alert('Dados Salvos com Sucesso!')}>
            <Save size={20} /> SALVAR FICHA COMPLETA
        </button>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <button onClick={() => setShowInterpretation(!showInterpretation)} className="w-full text-left font-bold text-xl text-gray-700 flex justify-between items-center bg-gray-50 p-4 rounded-lg">
            <span>🎯 Guia de Interpretação (Clique para ver)</span>
            <span>{showInterpretation ? '▲' : '▼'}</span>
        </button>
        
        {showInterpretation && (
            <div className="mt-4 space-y-6">
                <ProfileCard 
                    title="PERFIL 1: INICIANTE MOTIVADO"
                    desc="Sedentário, alimentação regular, alta motivação."
                    recs={['Comece com exercícios leves (15-20 min)', 'Foque em mudanças graduais', 'Meta realista: 2-3kg']}
                />
                 <ProfileCard 
                    title="PERFIL 2: INTERMEDIÁRIO DETERMINADO"
                    desc="Exercícios ocasionais, alimentação regular, já tentou antes."
                    recs={['Exercícios moderados (30-45 min)', 'Secaps + 2L água', 'Meta: 3-4kg', 'Trabalhe ansiedade']}
                />
                 <ProfileCard 
                    title="PERFIL 3: AVANÇADO FOCADO"
                    desc="Exercícios regulares, alimentação saudável, quer quebrar platô."
                    recs={['Exercícios intensos (45-60 min)', 'Plano otimizado', 'Meta: 3-5kg', 'Foco em manutenção']}
                />
                 <ProfileCard 
                    title="PERFIL 4: ATENÇÃO ESPECIAL"
                    desc="Condições de saúde, efeito sanfona, ansiedade alta."
                    recs={['CONSULTE MÉDICO', 'Comece devagar', 'Priorize saúde mental', 'Meta conservadora: 1-2kg']}
                    alert
                />
            </div>
        )}
      </div>
    </div>
  );
};

// Helper Components
const YesNoInput = ({ label, checked, onChange, detail, onDetailChange, detailLabel }: any) => (
    <div>
        <label className="font-medium block mb-1">{label}</label>
        <div className="flex gap-4 mb-2">
            <label className="flex items-center gap-1"><input type="radio" checked={!checked} onChange={() => onChange(false)} /> Não</label>
            <label className="flex items-center gap-1"><input type="radio" checked={checked} onChange={() => onChange(true)} /> Sim</label>
        </div>
        {checked && (
            <input type="text" placeholder={detailLabel} className="input" value={detail} onChange={e => onDetailChange(e.target.value)} />
        )}
    </div>
);

const SelectInput = ({ label, value, onChange, options }: any) => (
    <div>
        <label className="font-medium block mb-1">{label}</label>
        <select className="input" value={value} onChange={e => onChange(e.target.value)}>
            <option value="">Selecione...</option>
            {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);

const Checkbox = ({ label, checked, onChange }: any) => (
    <label className="flex items-center gap-2 text-gray-700">
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} className="rounded text-emerald-600 focus:ring-emerald-500 h-5 w-5" />
        {label}
    </label>
);

const ProfileCard = ({ title, desc, recs, alert }: any) => (
    <div className={`p-4 rounded-xl border-l-4 shadow-sm ${alert ? 'bg-red-50 border-red-500' : 'bg-gray-50 border-emerald-500'}`}>
        <h4 className={`font-bold ${alert ? 'text-red-800' : 'text-emerald-800'}`}>{title}</h4>
        <p className="text-sm text-gray-600 mb-2">{desc}</p>
        <ul className="text-sm space-y-1">
            {recs.map((r: string, i: number) => <li key={i} className="flex items-start gap-2"><CheckCircle size={14} className="mt-1 shrink-0" /> {r}</li>)}
        </ul>
    </div>
);

const InputStyle = `
  .input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    outline: none;
    transition: all 0.2s;
  }
  .input:focus {
    border-color: #10b981;
    box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
  }
  .label {
    display: block;
    font-size: 0.875rem;
    font-weight: 500;
    color: #374151;
    margin-bottom: 0.25rem;
  }
`;
