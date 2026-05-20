import type { FC } from 'react';

interface Ticket {
  id: string;
  subject: string;
  category: string;
  categoryClass: string;
  priority: string;
  priorityColor: string;
  priorityTextClass: string;
  status: string;
  statusClass: string;
  openedAt?: string;
  closedAt?: string;
  adminActions?: string;
}

interface TicketTableProps {
  tickets: Ticket[];
  isAdmin?: boolean;
  onEditTicket?: (ticket: Ticket) => void;
}

export const TicketTable: FC<TicketTableProps> = ({ tickets, isAdmin, onEditTicket }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-50/75 border-b border-gray-200">
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-6">ID</th>
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Assunto</th>
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Categoria</th>
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Prioridade</th>
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
              <th className="p-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider text-right pr-6">Ações</th>
            </tr>
          </thead>
          <tbody className="text-body-md divide-y divide-gray-100">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400 italic">
                  Nenhum chamado encontrado nesta categoria.
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-4 text-code-sm font-mono text-gray-400 pl-6">{ticket.id}</td>
                  <td className="p-4 text-gray-700 font-semibold">{ticket.subject}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[10px] font-bold tracking-wider uppercase border ${ticket.categoryClass}`}>
                      {ticket.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${ticket.priorityColor}`}></div>
                      <span className={`font-medium ${ticket.priorityTextClass}`}>{ticket.priority}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex px-3 py-1 rounded-xl text-[12px] font-semibold border ${ticket.statusClass}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="p-4 text-right pr-6">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                      </button>
                      {isAdmin && (
                        <button 
                          onClick={() => onEditTicket?.(ticket)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Editar Chamado"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
