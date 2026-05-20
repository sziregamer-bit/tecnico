import { type FC, useState, useEffect } from 'react';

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

interface EditTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket | null;
  statuses: string[];
  onUpdateTicket: (id: string, newStatus: string, newAdminActions: string) => Promise<void>;
}

export const EditTicketModal: FC<EditTicketModalProps> = ({ isOpen, onClose, ticket, statuses, onUpdateTicket }) => {
  const [status, setStatus] = useState('');
  const [adminActions, setAdminActions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (ticket) {
      setStatus(ticket.status);
      setAdminActions(ticket.adminActions || '');
    }
  }, [ticket]);

  if (!isOpen || !ticket) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onUpdateTicket(ticket.id.replace('#', ''), status, adminActions);
    setIsSubmitting(false);
    onClose();
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString('pt-BR');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#1e293b] px-6 py-4 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-[20px] font-bold text-white leading-tight">Editar Chamado {ticket.id}</h2>
            <p className="text-gray-400 text-[13px] mt-0.5">Modo Administrador</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex justify-center items-center rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <form id="editTicketForm" onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Assunto</label>
                <div className="text-gray-800 font-medium">{ticket.subject}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Abertura</label>
                  <div className="text-gray-700 text-sm">{formatDate(ticket.openedAt)}</div>
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Encerramento</label>
                  <div className="text-gray-700 text-sm">{formatDate(ticket.closedAt)}</div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-700 uppercase tracking-wider mb-2">Status do Chamado *</label>
              <select 
                required
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all font-medium text-gray-800"
              >
                {statuses.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-700 uppercase tracking-wider mb-2">Notas / Ações do Admin</label>
              <textarea 
                value={adminActions}
                onChange={(e) => setAdminActions(e.target.value)}
                placeholder="Descreva as ações tomadas ou notas internas..."
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all min-h-[120px] resize-y placeholder:text-gray-400"
              ></textarea>
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 shrink-0">
          <button 
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-gray-600 font-semibold hover:bg-gray-200 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            form="editTicketForm"
            disabled={isSubmitting}
            className="bg-[#2563eb] text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm hover:bg-blue-700 hover:shadow transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <span className="material-symbols-outlined text-[18px]">save</span>
            )}
            Salvar Alterações
          </button>
        </div>

      </div>
    </div>
  );
};
