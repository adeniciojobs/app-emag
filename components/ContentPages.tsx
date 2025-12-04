import React from 'react';
import { Section } from '../types';
import { Clock, AlertTriangle, CheckCircle, Flame, Moon, Coffee, Sun, Utensils, ArrowRight } from 'lucide-react';

export const Cover: React.FC<{ start: () => void }> = ({ start }) => (
  <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-emerald-50 to-orange-50 rounded-3xl animate-fadeIn">
    <div className="mb-6 bg-white p-6 rounded-full shadow-lg">
      <Flame size={64} className="text-orange-500" />
    </div>
    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
      Programa de <br/><span className="text-emerald-600">Emagrecimento Saudável</span>
    </h1>
    <h2 className="text-xl md:text-2xl text-gray-600 mb-8 font-light">
      30 Dias de Transformação com <span className="font-bold text-orange-600">Secaps Max</span>
    </h2>
    <div className="flex flex-wrap gap-4 justify-center mb-12 text-sm md:text-base text-gray-700">
        <span className="flex items-center gap-1"><CheckCircle className="text-emerald-500" size={16}/> Suplementação Natural</span>
        <span className="flex items-center gap-1"><CheckCircle className="text-emerald-500" size={16}/> Alimentação Equilibrada</span>
        <span className="flex items-center gap-1"><CheckCircle className="text-emerald-500" size={16}/> Exercícios Progressivos</span>
        <span className="flex items-center gap-1"><CheckCircle className="text-emerald-500" size={16}/> Acompanhamento Estruturado</span>
    </div>
    <button 
      onClick={start}
      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-xl transition-transform transform hover:scale-105 active:scale-95 flex items-center gap-2"
    >
      COMEÇAR JORNADA <ArrowRight />
    </button>
  </div>
);

export const Protocol: React.FC = () => (
  <div className="max-w-3xl mx-auto p-4 space-y-8 animate-fadeIn pb-20">
     <h2 className="text-3xl font-bold text-gray-800 border-b pb-4">Protocolo Secaps Max</h2>
     
     <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-orange-500">
        <h3 className="text-2xl font-bold mb-6 text-orange-600 flex items-center gap-2">
          <Clock /> Como Usar Corretamente
        </h3>
        <ul className="space-y-4 text-lg text-gray-700">
          <li className="flex items-start gap-3">
            <span className="bg-orange-100 text-orange-800 font-bold px-2 py-1 rounded">Dosagem</span>
            1 cápsula por dia.
          </li>
          <li className="flex items-start gap-3">
             <span className="bg-orange-100 text-orange-800 font-bold px-2 py-1 rounded">Horário</span>
             Antes do almoço (principal refeição).
          </li>
          <li className="flex items-start gap-3">
             <span className="bg-orange-100 text-orange-800 font-bold px-2 py-1 rounded">Como</span>
             Com 1 copo cheio de água (250-300ml).
          </li>
        </ul>
     </div>

     <h3 className="text-2xl font-bold text-gray-800">Cronograma Diário</h3>
     <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
           <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2"><Sun size={20}/> MANHÃ (30 min antes do almoço)</h4>
           <ul className="text-sm text-blue-900 space-y-2">
             <li>• Tome 1 cápsula de Secaps Max</li>
             <li>• Beba 1 copo cheio de água</li>
             <li>• Aguarde 30min para almoçar</li>
           </ul>
        </div>
        <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-100">
           <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2"><Utensils size={20}/> DURANTE O ALMOÇO</h4>
           <ul className="text-sm text-emerald-900 space-y-2">
             <li>• Perceba a sensação de saciedade</li>
             <li>• Coma devagar e mastigue bem</li>
             <li>• Você se sentirá satisfeito com menos comida</li>
           </ul>
        </div>
         <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-100 md:col-span-2">
           <h4 className="font-bold text-cyan-800 mb-2 flex items-center gap-2"><Clock size={20}/> AO LONGO DO DIA</h4>
           <ul className="text-sm text-cyan-900 space-y-2">
             <li>• Continue bebendo água (mínimo 2L)</li>
             <li>• A Quitosana e o Psyllium trabalham melhor bem hidratados</li>
             <li>• A Spirulina fornece energia constante</li>
           </ul>
        </div>
     </div>

     <div className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-800">O que Esperar</h3>
        <div className="grid md:grid-cols-3 gap-4">
             <div className="p-4 bg-gray-50 rounded-lg border">
                <h4 className="font-bold text-emerald-600 mb-2">Semana 1</h4>
                <ul className="text-sm space-y-1">
                    <li>• Maior saciedade</li>
                    <li>• Redução do apetite</li>
                    <li>• Menos vontade de beliscar</li>
                    <li>• Melhora do intestino</li>
                </ul>
             </div>
              <div className="p-4 bg-gray-50 rounded-lg border">
                <h4 className="font-bold text-emerald-600 mb-2">Semanas 2-3</h4>
                <ul className="text-sm space-y-1">
                    <li>• Redução de medidas</li>
                    <li>• Mais energia</li>
                    <li>• Controle de doces</li>
                    <li>• Peso diminuindo</li>
                </ul>
             </div>
              <div className="p-4 bg-gray-50 rounded-lg border">
                <h4 className="font-bold text-emerald-600 mb-2">Semana 4</h4>
                <ul className="text-sm space-y-1">
                    <li>• Resultados visíveis</li>
                    <li>• Roupas mais folgadas</li>
                    <li>• Bem-estar geral</li>
                    <li>• Hábitos transformados</li>
                </ul>
             </div>
        </div>
     </div>

     <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
        <h4 className="font-bold text-red-700 mb-4 flex items-center gap-2"><AlertTriangle/> Alertas Importantes</h4>
        <div className="text-sm text-red-800 space-y-2">
          <p><strong>CONTRAINDICAÇÕES ABSOLUTAS:</strong></p>
          <ul className="list-disc list-inside ml-2">
            <li>Alergia a crustáceos</li>
            <li>Gestantes/lactantes sem aval médico</li>
            <li>Menores de 19 anos</li>
          </ul>
           <p className="mt-2"><strong>NECESSITA AVALIAÇÃO MÉDICA:</strong></p>
           <ul className="list-disc list-inside ml-2">
            <li>Diabetes (ajustar alimentação)</li>
            <li>Problemas cardiovasculares</li>
            <li>Problemas de tireoide</li>
          </ul>
        </div>
     </div>
  </div>
);

export const Nutrition: React.FC = () => (
    <div className="max-w-4xl mx-auto p-4 space-y-8 animate-fadeIn pb-20">
        <header className="border-b pb-4">
            <h2 className="text-3xl font-bold text-gray-800">Guia Alimentar Saudável</h2>
            <p className="text-gray-600">Coma comida de verdade. Desembale menos, descasque mais.</p>
        </header>

        {/* PRATO SAUDAVEL */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
             <h3 className="text-xl font-bold text-emerald-700 mb-4">🍽️ Modelo do Prato Saudável</h3>
             <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="bg-green-100 p-4 rounded-xl">
                    <div className="text-3xl font-bold text-green-700 mb-1">50%</div>
                    <div className="font-bold text-green-900">Vegetais</div>
                    <p className="text-xs text-green-800">Folhas, legumes, verduras</p>
                </div>
                <div className="bg-blue-100 p-4 rounded-xl">
                    <div className="text-3xl font-bold text-blue-700 mb-1">25%</div>
                    <div className="font-bold text-blue-900">Proteínas</div>
                    <p className="text-xs text-blue-800">Carnes magras, ovos, peixes</p>
                </div>
                <div className="bg-yellow-100 p-4 rounded-xl">
                    <div className="text-3xl font-bold text-yellow-700 mb-1">25%</div>
                    <div className="font-bold text-yellow-900">Carboidratos</div>
                    <p className="text-xs text-yellow-800">Integral, batata, raízes</p>
                </div>
            </div>
        </div>

        {/* ALIMENTOS RECOMENDADOS */}
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 p-5 rounded-lg border border-emerald-100">
                <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2"><CheckCircle size={16}/> PROTEÍNAS MAGRAS</h4>
                <ul className="text-sm space-y-1 text-emerald-900">
                    <li>• Frango (peito, sem pele)</li>
                    <li>• Peixe (tilápia, salmão, atum)</li>
                    <li>• Ovos</li>
                    <li>• Carne vermelha magra (patinho, alcatra)</li>
                    <li>• Queijos brancos (cottage, ricota, minas)</li>
                    <li>• Iogurte natural</li>
                    <li>• Leguminosas (feijão, lentilha, grão-de-bico)</li>
                </ul>
            </div>
             <div className="bg-yellow-50 p-5 rounded-lg border border-yellow-100">
                <h4 className="font-bold text-yellow-800 mb-2 flex items-center gap-2"><CheckCircle size={16}/> CARBOIDRATOS INTELIGENTES</h4>
                <ul className="text-sm space-y-1 text-yellow-900">
                    <li>• Arroz integral</li>
                    <li>• Aveia</li>
                    <li>• Batata doce</li>
                    <li>• Mandioca/aipim, Inhame</li>
                    <li>• Pão integral (moderação)</li>
                    <li>• Tapioca</li>
                    <li>• Frutas (banana, maçã, mamão, melancia)</li>
                </ul>
            </div>
            <div className="bg-green-50 p-5 rounded-lg border border-green-100">
                <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2"><CheckCircle size={16}/> VEGETAIS À VONTADE</h4>
                <ul className="text-sm space-y-1 text-green-900">
                    <li>• Folhas verdes (alface, rúcula, espinafre, couve)</li>
                    <li>• Brócolis, couve-flor, repolho</li>
                    <li>• Abobrinha, berinjela, pepino</li>
                    <li>• Tomate, cenoura, beterraba</li>
                    <li>• Vagem, quiabo, chuchu</li>
                </ul>
            </div>
             <div className="bg-orange-50 p-5 rounded-lg border border-orange-100">
                <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2"><CheckCircle size={16}/> GORDURAS BOAS (Moderação)</h4>
                <ul className="text-sm space-y-1 text-orange-900">
                    <li>• Azeite extra virgem (1-2 col/dia)</li>
                    <li>• Abacate (1/4 da fruta)</li>
                    <li>• Castanhas (pequeno punhado)</li>
                    <li>• Amendoim natural</li>
                    <li>• Sementes (chia, linhaça)</li>
                </ul>
            </div>
        </div>

        {/* ALIMENTOS A EVITAR */}
        <div className="bg-red-50 p-6 rounded-xl border border-red-200">
            <h3 className="font-bold text-red-800 mb-4">🚫 Lista de Alimentos a EVITAR</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-red-800">
                <div>
                    <strong>Ultraprocessados:</strong>
                    <ul className="list-disc list-inside">
                        <li>Refrigerantes (mesmo zero)</li>
                        <li>Sucos industrializados</li>
                        <li>Salgadinhos, Biscoitos</li>
                        <li>Miojo, Embutidos</li>
                        <li>Fast food</li>
                    </ul>
                </div>
                 <div>
                    <strong>Açúcares e Doces:</strong>
                    <ul className="list-disc list-inside">
                        <li>Doces em geral</li>
                        <li>Chocolate ao leite</li>
                        <li>Sorvete</li>
                        <li>Bolos industrializados</li>
                    </ul>
                </div>
                 <div>
                    <strong>Frituras e Álcool:</strong>
                    <ul className="list-disc list-inside">
                        <li>Batata frita, Salgados</li>
                        <li>Empanados, Pastéis</li>
                        <li>Cerveja, Destilados</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* CARDÁPIOS */}
        <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 border-l-4 border-emerald-500 pl-3">Exemplos de Cardápios</h3>
            
            {/* CAFÉ DA MANHÃ */}
            <div className="card-menu bg-white rounded-lg shadow border overflow-hidden">
                <div className="bg-orange-100 px-4 py-2 font-bold text-orange-800 flex items-center gap-2">
                    <Coffee size={18}/> CAFÉ DA MANHÃ (7h-8h)
                </div>
                <div className="p-4 space-y-2 text-gray-700">
                    <p><strong>Opção 1:</strong> 2 ovos mexidos + 2 fatias pão integral + 1 fatia queijo branco + café c/ leite desnatado</p>
                    <p><strong>Opção 2:</strong> 1 tapioca pequena c/ frango desfiado + 1 copo suco verde + 1 banana</p>
                    <p><strong>Opção 3:</strong> 1 tigela de aveia c/ leite desnatado + 1 maçã picada + 1 colher de mel</p>
                </div>
            </div>

            {/* LANCHE DA MANHÃ */}
            <div className="card-menu bg-white rounded-lg shadow border overflow-hidden">
                <div className="bg-yellow-100 px-4 py-2 font-bold text-yellow-800 flex items-center gap-2">
                    <Sun size={18}/> LANCHE DA MANHÃ (10h)
                </div>
                <div className="p-4 space-y-2 text-gray-700">
                    <p><strong>Opção 1:</strong> 1 iogurte natural + 1 colher de granola</p>
                    <p><strong>Opção 2:</strong> 1 fruta (maçã, pera ou banana)</p>
                    <p><strong>Opção 3:</strong> 10 castanhas ou amêndoas</p>
                     <p><strong>Opção 4:</strong> 1 fatia de queijo branco + 3 bolachas integrais</p>
                </div>
            </div>

             {/* ALMOÇO */}
             <div className="card-menu bg-white rounded-lg shadow border overflow-hidden">
                <div className="bg-emerald-100 px-4 py-2 font-bold text-emerald-800 flex items-center gap-2">
                    <Utensils size={18}/> ALMOÇO (12h-13h)
                </div>
                <div className="p-4 space-y-3 text-gray-700">
                    <div className="bg-orange-50 text-orange-800 text-xs font-bold p-2 rounded text-center mb-2">
                        ⚠️ LEMBRE-SE: Tomar Secaps Max 30 minutos antes!
                    </div>
                    <p><strong>Opção 1:</strong> Salada verde à vontade + 3 col. arroz integral + 2 col. feijão + 1 filé frango grelhado (120g) + Legumes refogados</p>
                    <p><strong>Opção 2:</strong> Salada crua variada + 2 batatas doces médias + 1 filé peixe assado (150g) + Brócolis no vapor</p>
                    <p><strong>Opção 3:</strong> Salada folhas verdes + 3 col. quinoa + Carne moída magra (100g) + Abobrinha refogada + Tomate cereja</p>
                    <p><strong>Opção 4 (Veg):</strong> Salada completa + 4 col. grão-de-bico + 2 col. arroz integral + Tofu grelhado + Legumes assados</p>
                </div>
            </div>

            {/* LANCHE DA TARDE */}
            <div className="card-menu bg-white rounded-lg shadow border overflow-hidden">
                <div className="bg-orange-100 px-4 py-2 font-bold text-orange-800 flex items-center gap-2">
                    <Coffee size={18}/> LANCHE DA TARDE (16h)
                </div>
                <div className="p-4 space-y-2 text-gray-700">
                    <p><strong>Opção 1:</strong> 1 tapioca pequena com pasta de amendoim</p>
                    <p><strong>Opção 2:</strong> 1 vitamina de frutas com leite desnatado</p>
                    <p><strong>Opção 3:</strong> 2 ovos cozidos + 1 fruta</p>
                    <p><strong>Opção 4:</strong> 1 sanduíche natural (pão integral + peito de peru + salada)</p>
                </div>
            </div>

             {/* JANTAR */}
             <div className="card-menu bg-white rounded-lg shadow border overflow-hidden">
                <div className="bg-indigo-100 px-4 py-2 font-bold text-indigo-800 flex items-center gap-2">
                    <Moon size={18}/> JANTAR (19h-20h)
                </div>
                <div className="p-4 space-y-2 text-gray-700">
                    <p><strong>Opção 1 (Leve):</strong> Omelete de 3 ovos com legumes + Salada verde + 1 fatia pão integral</p>
                    <p><strong>Opção 2:</strong> Sopa de legumes com frango desfiado + Salada de folhas</p>
                    <p><strong>Opção 3:</strong> Peixe grelhado (150g) + Purê de abóbora (2 colheres) + Salada verde</p>
                    <p><strong>Opção 4:</strong> Macarrão integral (1 pegador) + Molho tomate caseiro + Almôndegas magras + Salada</p>
                </div>
            </div>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-xl">
             <h3 className="font-bold text-gray-800 mb-4">💡 Dicas Importantes de Alimentação</h3>
             <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
                 <li><strong>Mastigue bem:</strong> no mínimo 20 vezes cada garfada.</li>
                 <li><strong>Coma devagar:</strong> 20 min para o cérebro registrar saciedade.</li>
                 <li><strong>Sem celular:</strong> Coma com atenção plena.</li>
                 <li><strong>Pratos menores:</strong> Ajuda no controle de porções.</li>
                 <li><strong>Preparo:</strong> Prefira grelhado/assado/cozido. Tempere com ervas naturais.</li>
                 <li><strong>Refeição Livre:</strong> 1x por semana. Escolha 1 refeição, coma o que quiser sem exagero, volte ao plano depois.</li>
             </ul>
        </div>
    </div>
);

export const Exercise: React.FC = () => (
  <div className="max-w-4xl mx-auto p-4 space-y-8 animate-fadeIn pb-20">
    <header className="border-b pb-4">
      <h2 className="text-3xl font-bold text-gray-800">Plano de Exercícios - 30 Dias</h2>
      <p className="text-gray-600">Progressão inteligente: Adaptação → Progressão → Intensificação → Consolidação</p>
    </header>

    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm">
        <strong>ESTRUTURA:</strong> Frequência 5-6x/sem | Duração 30-45min | Intensidade Progressiva
    </div>

    <div className="space-y-8">
      {/* SEMANA 1 */}
      <div className="week-card">
          <div className="bg-emerald-100 p-4 rounded-t-xl border-b border-emerald-200">
            <h3 className="text-xl font-bold text-emerald-900">SEMANA 1: ADAPTAÇÃO (Iniciante)</h3>
            <p className="text-emerald-700 text-sm">Objetivo: Criar o hábito, preparar o corpo, evitar lesões</p>
          </div>
          <div className="bg-white p-6 rounded-b-xl border border-emerald-100 shadow-sm space-y-4">
             <DayPlan day="SEGUNDA" title="Caminhada">
                5 min Aquecimento + 20 min Caminhada Moderada + 5 min Desaceleração. Total: 30 min.
             </DayPlan>
             <DayPlan day="TERÇA" title="Exercícios em Casa (Corpo Inteiro)">
                3 séries de cada: 10 agachamentos, 8 flexões (joelho no chão), 15 abdominais, 30s prancha, 10 polichinelos. Descanso 1 min.
             </DayPlan>
             <DayPlan day="QUARTA" title="Caminhada">
                5 min Aquecimento + 25 min Caminhada Moderada + 5 min Desaceleração. Total: 35 min.
             </DayPlan>
             <DayPlan day="QUINTA" title="Alongamento e Core">
                10 min Alongamento geral + 15 min Abdominais variados + 5 min Prancha e variações. Total: 30 min.
             </DayPlan>
             <DayPlan day="SEXTA" title="Caminhada Intervalada">
                5 min Aquec. + 20 min (2 min rápido + 2 min leve) + 5 min Desaceleração. Total: 30 min.
             </DayPlan>
             <DayPlan day="SÁBADO" title="Treino Funcional">
                3 séries: 12 agachamentos, 10 afundos (cada perna), 10 flexões, 20 abdominais, 10 burpees modificados.
             </DayPlan>
             <DayPlan day="DOMINGO" title="Descanso Ativo">
                Caminhada leve (20 min) OU Alongamento (10 min) OU Dança/Lazer.
             </DayPlan>
          </div>
      </div>

      {/* SEMANA 2 */}
      <div className="week-card">
          <div className="bg-blue-100 p-4 rounded-t-xl border-b border-blue-200">
            <h3 className="text-xl font-bold text-blue-900">SEMANA 2: PROGRESSÃO</h3>
            <p className="text-blue-700 text-sm">Objetivo: Aumentar intensidade e duração</p>
          </div>
          <div className="bg-white p-6 rounded-b-xl border border-blue-100 shadow-sm space-y-4">
             <DayPlan day="SEGUNDA" title="Caminhada/Corrida Leve">
                5 min Aquec. + 30 min Caminhada rápida/trote leve + 5 min Desacel. Total: 40 min.
             </DayPlan>
             <DayPlan day="TERÇA" title="Musculação em Casa (Superior)">
                3 séries: 12 flexões, 15 tríceps banco, 12 elevação lateral (garrafas), 15 rosca bíceps, 30s prancha.
             </DayPlan>
             <DayPlan day="QUARTA" title="Cardio Intervalado">
                5 min Aquec. + 25 min HIIT Leve (30s intenso + 60s leve) + 5 min volta à calma. Total: 35 min.
             </DayPlan>
             <DayPlan day="QUINTA" title="Musculação em Casa (Inferior)">
                3 séries: 15 agachamentos, 12 afundos, 15 panturrilha, 12 agachamento sumô, 20 abdominais.
             </DayPlan>
             <DayPlan day="SEXTA" title="Cardio Contínuo">
                5 min Aquec. + 30 min Trote constante + 5 min Desacel. Total: 40 min.
             </DayPlan>
             <DayPlan day="SÁBADO" title="Treino Full Body">
                4 séries: 10 burpees, 15 agachamentos, 12 flexões, 15 mountain climbers, 30s prancha, 10 polichinelos.
             </DayPlan>
             <DayPlan day="DOMINGO" title="Recuperação">
                Alongamento (15 min) + Yoga básico ou Caminhada opcional.
             </DayPlan>
          </div>
      </div>

       {/* SEMANA 3 */}
       <div className="week-card">
          <div className="bg-orange-100 p-4 rounded-t-xl border-b border-orange-200">
            <h3 className="text-xl font-bold text-orange-900">SEMANA 3: INTENSIFICAÇÃO</h3>
            <p className="text-orange-700 text-sm">Objetivo: Desafiar o corpo, quebrar platô</p>
          </div>
          <div className="bg-white p-6 rounded-b-xl border border-orange-100 shadow-sm space-y-4">
             <DayPlan day="SEGUNDA" title="HIIT Cardio">
                5 min Aquec. + 25 min HIIT (45s intenso + 45s leve) + 5 min Desacel + 5 min Alongamento. Total: 40 min.
             </DayPlan>
             <DayPlan day="TERÇA" title="Circuito Metabólico">
                4 rodadas, 45s cada: Agachamento salto, Flexões, Mountain climbers, Afundos alternados, Burpees, Prancha. (1 min descanso).
             </DayPlan>
             <DayPlan day="QUARTA" title="Corrida/Caminhada Rápida">
                5 min Aquec. + 35 min ritmo forte + 5 min Desacel. Total: 45 min.
             </DayPlan>
             <DayPlan day="QUINTA" title="Força e Resistência">
                4 séries: 20 agachamentos, 15 flexões, 20 abs bicicleta, 12 afundos, 45s prancha lateral.
             </DayPlan>
             <DayPlan day="SEXTA" title="Cardio Avançado">
                5 min Aquec. + 30 min Variados (1 min intenso + 1 min leve) + 5 min Desacel. Total: 40 min.
             </DayPlan>
             <DayPlan day="SÁBADO" title="Treino Completo Intenso">
                5 rodadas: 15 burpees, 20 agachamentos, 15 flexões, 30 climbers, 20 polichinelos, 1m prancha. (90s descanso).
             </DayPlan>
             <DayPlan day="DOMINGO" title="Atividade Leve">
                Caminhada 30 min, Natação ou Dança.
             </DayPlan>
          </div>
      </div>

       {/* SEMANA 4 */}
       <div className="week-card">
          <div className="bg-purple-100 p-4 rounded-t-xl border-b border-purple-200">
            <h3 className="text-xl font-bold text-purple-900">SEMANA 4: FINALIZAÇÃO E CONSOLIDAÇÃO</h3>
            <p className="text-purple-700 text-sm">Objetivo: Máximo desempenho, resultados visíveis</p>
          </div>
          <div className="bg-white p-6 rounded-b-xl border border-purple-100 shadow-sm space-y-4">
             <DayPlan day="SEGUNDA" title="HIIT Avançado">
                5 min Aquec. + 30 min HIIT (1 min máx + 30s rec) + 5 min Desacel. Total: 45 min.
             </DayPlan>
             <DayPlan day="TERÇA" title="Força Total">
                4 séries: 15 agachamentos c/ peso, 12 flexões difíceis, 20 afundos, 15 abs completos, 1m prancha braço.
             </DayPlan>
             <DayPlan day="QUARTA" title="Cardio Resistência">
                5 min Aquec. + 40 min Ritmo constante + 5 min Desacel. Total: 50 min.
             </DayPlan>
             <DayPlan day="QUINTA" title="Circuito Intenso">
                5 rodadas, sem pausa: 20 agachamento salto, 15 burpees, 30 climbers, 20 flexões, 40 polichinelos, 1m prancha. (2m descanso).
             </DayPlan>
             <DayPlan day="SEXTA" title="Cardio Livre Intenso">
                45 min intensidade moderada-alta (Bike, Natação, Corrida).
             </DayPlan>
             <DayPlan day="SÁBADO" title="Desafio Final">
                Máximo de rodadas em 30 min: 10 burpees, 15 agachamentos, 10 flexões, 20 abdominais, 15 polichinelos.
             </DayPlan>
             <DayPlan day="DOMINGO" title="Recuperação Total">
                Alongamento profundo 20 min, Automassagem, Meditação.
             </DayPlan>
          </div>
      </div>

    </div>
    
    <div className="bg-orange-50 p-6 rounded-xl border border-orange-200 mt-8">
        <h3 className="font-bold text-orange-800 mb-2">⚠️ Sinais de Alerta - Quando Parar</h3>
        <ul className="grid md:grid-cols-2 gap-2 text-sm text-orange-800">
            <li>• Dor no peito</li>
            <li>• Falta de ar severa</li>
            <li>• Tontura ou desmaio</li>
            <li>• Náusea intensa</li>
            <li>• Dor articular aguda</li>
        </ul>
    </div>
  </div>
);

const DayPlan = ({ day, title, children }: any) => (
    <div className="border-b border-gray-100 pb-2 last:border-0 last:pb-0">
        <span className="font-bold text-gray-800 mr-2">{day}:</span>
        <span className="font-semibold text-emerald-700">{title}</span>
        <p className="text-gray-600 text-sm mt-1">{children}</p>
    </div>
);
