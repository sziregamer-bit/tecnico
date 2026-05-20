import type { FC } from 'react';

interface SidebarProps {
  isOpen: boolean;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onNewTicketClick: () => void;
  userProfile?: { name: string; role: string; photoUrl: string };
  branding?: { siteName: string; siteSubtitle: string; logoUrl: string };
}

export const Sidebar: FC<SidebarProps> = ({ 
  isOpen, 
  currentTab, 
  setCurrentTab,
  onNewTicketClick,
  userProfile,
  branding
}) => {
  return (
    <nav className={`fixed left-0 top-0 h-full w-sidebar-width bg-[#545f73]/80 backdrop-blur-xl text-white flex flex-col py-6 px-4 z-20 transition-all duration-300 border-r border-white/20 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:flex`}>
      {/* Brand Logo Header */}
      <div className="flex items-center gap-4 mb-4 px-2">
        {branding?.logoUrl ? (
          <img src={branding.logoUrl} alt="Logo" className="w-10 h-10 object-contain rounded-md shrink-0 shadow-sm" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-white text-xl">settings</span>
          </div>
        )}
        <div className="flex flex-col justify-center">
          <h1 className="text-headline-md font-headline-md text-white font-semibold m-0 leading-tight">
            {branding?.siteName || 'Suporte Tech'}
          </h1>
          <p className="text-body-md font-body-md text-white/70 m-0 leading-tight mt-0.5">
            {branding?.siteSubtitle || 'Painel de Controle'}
          </p>
        </div>
      </div>

      {/* Light Grey Line below Header (Linha cinza claro) */}
      <div className="h-[1px] bg-white/10 my-4" />

      {/* Navigation Links */}
      <div className="flex flex-col gap-2 flex-grow">
        {/* Painel Geral Link (Não visível para Cliente) */}
        {userProfile?.role !== 'Cliente' && (
          <button 
            onClick={() => setCurrentTab('painel')}
            className={`flex items-center gap-3 w-full rounded-lg px-4 py-3 border-l-4 transition-all duration-200 text-left ${
              currentTab === 'painel' 
                ? 'bg-white/15 text-orange-300 border-orange-400 font-semibold' 
                : 'text-white/70 hover:text-white border-transparent hover:bg-white/5 hover:rounded-lg'
            }`}
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-label-md font-label-md">Painel Geral</span>
          </button>
        )}

        {/* Meus Chamados Link */}
        <button 
          onClick={() => setCurrentTab('chamados')}
          className={`flex items-center gap-3 w-full rounded-lg px-4 py-3 border-l-4 transition-all duration-200 text-left ${
            currentTab === 'chamados' 
              ? 'bg-white/15 text-orange-300 border-orange-400 font-semibold' 
              : 'text-white/70 hover:text-white border-transparent hover:bg-white/5 hover:rounded-lg'
          }`}
        >
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="text-label-md font-label-md">Meus Chamados</span>
        </button>

        {/* Relatórios Link (Não visível para Cliente) */}
        {userProfile?.role !== 'Cliente' && (
          <button 
            onClick={() => setCurrentTab('relatorios')}
            className={`flex items-center gap-3 w-full rounded-lg px-4 py-3 border-l-4 transition-all duration-200 text-left ${
              currentTab === 'relatorios' 
                ? 'bg-white/15 text-orange-300 border-orange-400 font-semibold' 
                : 'text-white/70 hover:text-white border-transparent hover:bg-white/5 hover:rounded-lg'
            }`}
          >
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-label-md font-label-md">Relatórios</span>
          </button>
        )}

        {/* Configurações Link */}
        <button 
          onClick={() => setCurrentTab('configuracoes')}
          className={`flex items-center gap-3 w-full rounded-lg px-4 py-3 border-l-4 transition-all duration-200 text-left ${
            currentTab === 'configuracoes' 
              ? 'bg-white/15 text-orange-300 border-orange-400 font-semibold' 
              : 'text-white/70 hover:text-white border-transparent hover:bg-white/5 hover:rounded-lg'
          }`}
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-label-md font-label-md">Configurações</span>
        </button>
      </div>

      {/* Light Grey Line above Footer (Linha cinza claro) */}
      <div className="h-[1px] bg-white/10 my-4" />

      {/* Footer / Add Ticket and User Info */}
      <div className="pt-2 mt-auto flex flex-col gap-4">
        
        {/* User Info Card */}
        {userProfile && (
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-full bg-[#d8e2ff] border border-[#adc6ff] flex items-center justify-center shrink-0 select-none overflow-hidden">
              {userProfile.photoUrl ? (
                <img src={userProfile.photoUrl} alt="User avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-[14px] font-bold tracking-wider text-[#004395]">
                  {userProfile.name ? userProfile.name.substring(0, 2).toUpperCase() : 'ST'}
                </span>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">{userProfile.role || 'Cargo'}</span>
              <span className="text-sm font-semibold text-white leading-tight mt-0.5">{userProfile.name || 'Nome do Usuário'}</span>
            </div>
          </div>
        )}

        <button 
          onClick={onNewTicketClick}
          className="w-full bg-orange-600/90 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-700 transition-colors shadow-md backdrop-blur-sm border border-orange-500/30 font-bold"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span className="text-label-md font-label-md">+ Novo Chamado</span>
        </button>
      </div>
    </nav>
  );
};
