import type { FC } from 'react';

interface HeaderProps {
  onMenuToggle: () => void;
  isAdmin: boolean;
  onLogout: () => void;
  userProfile?: { name: string; photoUrl: string; role?: string };
}

export const Header: FC<HeaderProps> = ({ onMenuToggle, isAdmin, onLogout, userProfile }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 top-0 z-10 sticky flex justify-between items-center w-full h-20 px-margin-desktop">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={onMenuToggle} className="md:hidden text-on-surface-variant hover:bg-surface-container-high rounded-full p-2">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="hidden md:block text-headline-md font-headline-md text-[#213547] font-bold">
          Suporte Tech
        </div>
        
        {/* Search Bar - Increased width from max-w-md to max-w-xl (576px) for better proportions */}
        <div className="relative max-w-xl w-full ml-8 hidden sm:block">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
          <input 
            className="w-full pl-12 pr-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-gray-400" 
            placeholder="Buscar chamados..." 
            type="text" 
          />
        </div>
      </div>

      {/* Right Side Icons & Toggles */}
      <div className="flex items-center gap-4">
        
        {/* Botão Sair */}
        <button 
          onClick={onLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors mr-2 cursor-pointer"
          title="Sair do sistema"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          <span className="text-[13px] font-bold tracking-wide hidden sm:block">Sair</span>
        </button>

        {isAdmin && (
          <button className="text-on-surface-variant hover:bg-surface-container-high rounded-full p-2 transition-colors">
            <span className="material-symbols-outlined text-[22px]">notifications</span>
          </button>
        )}
        <button className="text-on-surface-variant hover:bg-surface-container-high rounded-full p-2 transition-colors">
          <span className="material-symbols-outlined text-[22px]">help</span>
        </button>
        
        {/* Avatar */}
        <div className={`w-9 h-9 rounded-full border flex items-center justify-center ml-2 shrink-0 select-none overflow-hidden transition-colors ${isAdmin ? 'bg-orange-100 border-orange-200' : 'bg-[#d8e2ff] border-[#adc6ff]'}`}>
          {userProfile?.photoUrl ? (
            <img src={userProfile.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <span className={`text-[13px] font-bold tracking-wider ${isAdmin ? 'text-orange-700' : 'text-[#004395]'}`}>
              {isAdmin ? 'AD' : (userProfile?.name ? userProfile.name.substring(0, 2).toUpperCase() : 'ST')}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};
