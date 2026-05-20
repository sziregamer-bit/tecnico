import { type FC, useState } from 'react';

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

interface MyTicketsViewProps {
  tickets: Ticket[];
  categories: string[];
  statuses: string[];
  isAdmin?: boolean;
  onEditTicket?: (ticket: Ticket) => void;
  userProfile?: { name: string; role: string; photoUrl: string };
}

export const MyTicketsView: FC<MyTicketsViewProps> = ({ tickets, categories, statuses, isAdmin, onEditTicket, userProfile }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter dynamic tickets state
  const filteredTickets = tickets.filter((ticket) => {
    const matchesCategory = selectedCategory === 'Todos' || ticket.category === selectedCategory;
    const matchesStatus = selectedStatus === 'Todos' || ticket.status === selectedStatus;
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Title */}
      <div>
        <h2 className="text-[24px] font-bold text-gray-800 leading-tight">Chamados de {userProfile?.name || 'Usuário'}</h2>
        <p className="text-body-md text-gray-500 mt-1">
          Gerencie e consulte todos os chamados abertos e resolvidos sob a sua responsabilidade.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Pesquisar chamado ou ID..."
            className="w-full pl-9 pr-4 py-2 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all placeholder:text-gray-400"
          />
        </div>

        {/* Dynamic Category/Status Dropdowns */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Categoria</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all font-semibold text-gray-600"
            >
              <option value="Todos">Todos</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Status</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all font-semibold text-gray-600"
            >
              <option value="Todos">Todos</option>
              {statuses.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Ticket Table */}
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
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400 italic">
                    Nenhum chamado encontrado com os filtros selecionados.
                  </td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => (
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
    </div>
  );
};
