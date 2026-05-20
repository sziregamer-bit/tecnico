import type { FC } from 'react';

interface Ticket {
  status: string;
}

interface DashboardSummaryProps {
  tickets: Ticket[];
}

export const DashboardSummary: FC<DashboardSummaryProps> = ({ tickets }) => {
  // Computar métricas em tempo real baseando-se no estado real dos tickets
  const abertos = tickets.filter(
    (t) => t.status === 'Pendente'
  ).length;
  
  const atendimento = tickets.filter(
    (t) => t.status === 'Em Progresso' || t.status === 'Em Atendimento'
  ).length;
  
  const aguardando = tickets.filter(
    (t) => t.status === 'Validando' || t.status === 'Aguardando Peças'
  ).length;
  
  const concluidos = tickets.filter(
    (t) => t.status === 'Concluído'
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Card 1: Chamados Abertos */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all hover:shadow-md">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Chamados Abertos</span>
            <div className="w-7 h-7 rounded-full bg-red-50 flex items-center justify-center">
              <span className="material-symbols-outlined text-red-500 text-[16px] font-bold">priority_high</span>
            </div>
          </div>
          <div className="text-3xl font-semibold text-gray-800 leading-tight">
            {abertos.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-[12px] text-red-600 font-medium">
          <span>↑</span>
          <span>Atualizado em tempo real</span>
        </div>
      </div>

      {/* Card 2: Em Atendimento */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all hover:shadow-md">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Em Atendimento</span>
            <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-500 text-[16px]">person</span>
            </div>
          </div>
          <div className="text-3xl font-semibold text-gray-800 leading-tight">
            {atendimento.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-[12px] text-green-600 font-medium">
          <span>●</span>
          <span>Técnicos em campo</span>
        </div>
      </div>

      {/* Card 3: Aguardando Peças */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all hover:shadow-md">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Aguardando Peças</span>
            <div className="w-7 h-7 rounded-full bg-amber-50 flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-600 text-[16px]">inventory_2</span>
            </div>
          </div>
          <div className="text-3xl font-semibold text-gray-800 leading-tight">
            {aguardando.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="mt-3 text-[12px] text-gray-500">
          Aguardando validação/peças
        </div>
      </div>

      {/* Card 4: Concluídos */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 flex flex-col justify-between shadow-sm relative overflow-hidden transition-all hover:shadow-md">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Concluídos</span>
            <div className="w-7 h-7 rounded-full bg-green-50 flex items-center justify-center">
              <span className="material-symbols-outlined text-green-600 text-[16px]">check</span>
            </div>
          </div>
          <div className="text-3xl font-semibold text-gray-800 leading-tight">
            {concluidos.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-[12px] text-green-600 font-medium">
          <span>✓</span>
          <span>Resolvidos com sucesso</span>
        </div>
      </div>
    </div>
  );
};
