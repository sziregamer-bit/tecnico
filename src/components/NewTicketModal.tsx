import { type FC, useState } from 'react';

interface NewTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  statuses: string[];
  onAddTicket: (ticket: {
    subject: string;
    category: string;
    priority: string;
    status: string;
  }) => void;
}

export const NewTicketModal: FC<NewTicketModalProps> = ({
  isOpen,
  onClose,
  categories,
  statuses,
  onAddTicket,
}) => {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState(categories[0] || '');
  const [priority, setPriority] = useState('Média');
  const [status, setStatus] = useState(statuses[0] || 'Pendente');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    onAddTicket({ subject, category, priority, status });
    setSubject('');
    setCategory(categories[0] || '');
    setPriority('Média');
    setStatus(statuses[0] || 'Pendente');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with frosted glass effect */}
      <div 
        className="fixed inset-0 bg-[#545f73]/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden transform transition-all z-10">
        {/* Header */}
        <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex justify-between items-center">
          <h3 className="text-[16px] font-bold text-gray-700">Abrir Novo Chamado de Suporte</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 rounded-lg p-1.5 hover:bg-gray-100 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
              Assunto do Chamado
            </label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Descreva o problema de forma resumida..."
              className="w-full px-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-gray-400"
              required
            />
          </div>

          {/* Grid for Category, Priority and Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
                Prioridade
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all"
              >
                <option value="Crítica">Crítica 🔴</option>
                <option value="Alta">Alta 🟠</option>
                <option value="Média">Média 🟡</option>
                <option value="Baixa">Baixa 🟢</option>
              </select>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-[12px] font-bold text-gray-500 uppercase tracking-wider">
                Status Inicial
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all"
              >
                {statuses.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-2">
            <button 
              type="button"
              onClick={onClose}
              className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-2.5 px-5 rounded-xl transition-colors text-body-md font-semibold"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white py-2.5 px-5 rounded-xl transition-colors text-body-md font-semibold shadow-sm"
            >
              Adicionar Chamado
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
