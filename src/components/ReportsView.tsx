import type { FC } from 'react';

interface ReportTicket {
  priority: string;
  status: string;
  category: string;
}

interface ReportsViewProps {
  tickets: ReportTicket[];
}

export const ReportsView: FC<ReportsViewProps> = ({ tickets }) => {
  // Compute metrics based on real tickets state
  const total = tickets.length;
  
  const priorities = tickets.reduce((acc: Record<string, number>, t) => {
    acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, {});

  const categories = tickets.reduce((acc: Record<string, number>, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});

  const statuses = tickets.reduce((acc: Record<string, number>, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-8">
      {/* Title */}
      <div>
        <h2 className="text-[24px] font-bold text-gray-800 leading-tight">Relatórios de Atendimento</h2>
        <p className="text-body-md text-gray-500 mt-1">
          Indicadores consolidados e gráficos analíticos sobre a eficiência operacional do Suporte Técnico.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Priority Report */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500">bar_chart</span>
              Chamados por Prioridade
            </h3>
            <p className="text-body-md text-gray-500 mt-1">Proporção por nível de urgência.</p>
          </div>
          
          <div className="flex flex-col gap-4">
            {['Crítica', 'Alta', 'Média', 'Baixa'].map((prio) => {
              const count = priorities[prio] || 0;
              const percent = total > 0 ? (count / total) * 100 : 0;
              const color = prio === 'Crítica' ? 'bg-red-500' : prio === 'Alta' ? 'bg-orange-500' : prio === 'Média' ? 'bg-amber-500' : 'bg-green-500';
              
              return (
                <div key={prio} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-body-md">
                    <span className="font-semibold text-gray-700">{prio}</span>
                    <span className="text-gray-500 font-medium">{count} ({percent.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${color} transition-all duration-500`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Report */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500">pie_chart</span>
              Distribuição por Categoria
            </h3>
            <p className="text-body-md text-gray-500 mt-1">Chamados acumulados por setor.</p>
          </div>
          
          <div className="flex flex-col gap-4">
            {Object.keys(categories).length === 0 ? (
              <p className="text-body-md text-gray-400 italic">Nenhum chamado cadastrado.</p>
            ) : (
              Object.entries(categories).map(([cat, count]) => {
                const percent = total > 0 ? (count / total) * 100 : 0;
                return (
                  <div key={cat} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-body-md">
                      <span className="font-semibold text-gray-700">{cat}</span>
                      <span className="text-gray-500 font-medium">{count} ({percent.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-blue-500 transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Status Report */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-500">donut_large</span>
              Status dos Atendimentos
            </h3>
            <p className="text-body-md text-gray-500 mt-1">Progresso atual dos fluxos de trabalho.</p>
          </div>
          
          <div className="flex flex-col gap-4">
            {Object.keys(statuses).length === 0 ? (
              <p className="text-body-md text-gray-400 italic">Nenhum chamado cadastrado.</p>
            ) : (
              Object.entries(statuses).map(([st, count]) => {
                const percent = total > 0 ? (count / total) * 100 : 0;
                return (
                  <div key={st} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-body-md">
                      <span className="font-semibold text-gray-700">{st}</span>
                      <span className="text-gray-500 font-medium">{count} ({percent.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-[#545f73] transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

      {/* Dynamic Summary Panel */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
        <div>
          <h4 className="text-[16px] font-bold text-gray-700">Total de Chamados no Sistema</h4>
          <p className="text-body-md text-gray-500 mt-0.5">Indicador geral acumulado no banco de dados.</p>
        </div>
        <div className="text-4xl font-extrabold text-orange-600 bg-orange-50 w-20 h-20 rounded-2xl flex items-center justify-center border border-orange-100">
          {total}
        </div>
      </div>
    </div>
  );
};
