import { type FC, useState } from 'react';
import type { User } from '../App';

interface LoginViewProps {
  onLogin: (user: User) => void;
  users: User[];
  branding?: { siteName: string; siteSubtitle: string; logoUrl: string };
}

export const LoginView: FC<LoginViewProps> = ({ onLogin, users, branding }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      onLogin(user);
    } else {
      setError('Usuário ou senha incorretos.');
    }
  };

  return (
    <div className="fixed inset-0 bg-[#f8fafc] flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-8 sm:p-12">
          {/* Brand/Logo Area */}
          <div className="flex flex-col items-center mb-8">
            {branding?.logoUrl ? (
              <img src={branding.logoUrl} alt="Logo" className="w-16 h-16 object-contain mb-4" />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center mb-4 shadow-sm text-white">
                <span className="material-symbols-outlined text-[32px]">settings</span>
              </div>
            )}
            <h1 className="text-[28px] font-bold text-gray-800 tracking-tight text-center">
              {branding?.siteName || 'Suporte Tech'}
            </h1>
            <p className="text-gray-500 text-[15px] mt-1 text-center">
              Acesso ao {branding?.siteSubtitle || 'Painel de Controle'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm font-semibold border border-red-100 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {error}
              </div>
            )}

            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2">Usuário</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">person</span>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Seu usuário de acesso"
                  className="w-full pl-12 pr-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-2">Senha</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 transition-all placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-500/20"
            >
              Entrar no Sistema
            </button>
          </form>
        </div>
        
        <div className="bg-gray-50 border-t border-gray-100 p-4 text-center">
          <p className="text-gray-400 text-xs font-semibold">
            &copy; {new Date().getFullYear()} {branding?.siteName || 'Suporte Tech'}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};
