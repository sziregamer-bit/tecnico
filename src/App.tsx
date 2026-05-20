import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardSummary } from './components/DashboardSummary';
import { CategoryFilters } from './components/CategoryFilters';
import { TicketTable } from './components/TicketTable';
import { NewTicketModal } from './components/NewTicketModal';
import { EditTicketModal } from './components/EditTicketModal';
import { MyTicketsView } from './components/MyTicketsView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { LoginView } from './components/LoginView';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';

export interface User {
  id: string;
  username: string;
  password?: string;
  name: string;
  cargo: string;
  role: 'Administrador' | 'Técnico' | 'Cliente';
  email: string;
  phone: string;
  photoUrl: string;
}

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

function App() {
  // --- ESTADOS GLOBAIS DA APLICAÇÃO ---
  const [currentTab, setCurrentTab] = useState('painel'); // 'painel' | 'chamados' | 'relatorios' | 'configuracoes'
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [showEditTicketModal, setShowEditTicketModal] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [isLoading, setIsLoading] = useState(false);
  const [supabaseError, setSupabaseError] = useState<string | null>(null);

  // Usuários do sistema
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      username: 'admin',
      password: 'admin',
      name: 'Administrador Sistema',
      cargo: 'Administrador do Sistema',
      role: 'Administrador',
      email: 'admin@admin.com',
      phone: '',
      photoUrl: ''
    }
  ]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const isAdmin = currentUser?.role === 'Administrador';
  const isTechnician = currentUser?.role === 'Técnico';
  const isClient = currentUser?.role === 'Cliente';

  const userProfile = currentUser ? {
    name: currentUser.name,
    role: currentUser.role,
    photoUrl: currentUser.photoUrl
  } : undefined;

  const [branding, setBranding] = useState({
    siteName: 'Suporte Tech',
    siteSubtitle: 'Painel de Controle',
    logoUrl: ''
  });

  // Categorias e Status Iniciais do Sistema (Fallback Local / Cadastros Iniciais)
  const [categories, setCategories] = useState<string[]>([
    'TI',
    'Elétrica',
    'Segurança',
    'Telecomunicações'
  ]);
  const [statuses, setStatuses] = useState<string[]>([
    'Pendente',
    'Em Atendimento',
    'Aguardando Peças',
    'Concluído'
  ]);

  // Função utilitária para gerar classes de categorias dinâmicas
  const getCategoryClass = (category: string) => {
    const lower = category.toLowerCase();
    if (lower === 'ti') return 'bg-blue-50 text-blue-700 border-blue-100';
    if (lower === 'elétrica') return 'bg-amber-50 text-amber-700 border-amber-100';
    if (lower === 'segurança') return 'bg-red-50 text-red-700 border-red-100';
    if (lower === 'telecomunicações' || lower === 'telecom') return 'bg-purple-50 text-purple-700 border-purple-100';

    // Gerador de cores harmoniosas consistente para novas categorias criadas
    const colorClasses = [
      'bg-pink-50 text-pink-700 border-pink-100',
      'bg-emerald-50 text-emerald-700 border-emerald-100',
      'bg-indigo-50 text-indigo-700 border-indigo-100',
      'bg-teal-50 text-teal-700 border-teal-100',
      'bg-cyan-50 text-cyan-700 border-cyan-100'
    ];
    const charSum = category.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colorClasses[Math.abs(charSum) % colorClasses.length];
  };

  // Função utilitária para prioridades
  const getPriorityInfo = (priority: string) => {
    switch (priority) {
      case 'Crítica':
        return { priorityColor: 'bg-red-500', priorityTextClass: 'text-red-600' };
      case 'Alta':
        return { priorityColor: 'bg-orange-500', priorityTextClass: 'text-orange-600' };
      case 'Média':
        return { priorityColor: 'bg-amber-500', priorityTextClass: 'text-amber-655' };
      case 'Baixa':
      default:
        return { priorityColor: 'bg-green-500', priorityTextClass: 'text-green-600' };
    }
  };

  // Função utilitária para status
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Pendente':
        return 'border-gray-300 text-gray-650 bg-white';
      case 'Em Atendimento':
      case 'Em Progresso':
        return 'border-orange-200 text-orange-700 bg-orange-50/50';
      case 'Aguardando Peças':
      case 'Validando':
        return 'border-amber-200 text-amber-700 bg-amber-50/50';
      case 'Concluído':
        return 'border-green-200 text-green-700 bg-green-50/50';
      default:
        return 'border-gray-300 text-gray-600 bg-white';
    }
  };

  // Chamados iniciais (Usados como fallback offline caso Supabase não esteja pronto)
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '#1024',
      subject: 'Erro na rede Wi-Fi',
      category: 'TI',
      categoryClass: 'bg-blue-50 text-blue-700 border-blue-100',
      priority: 'Crítica',
      priorityColor: 'bg-red-500',
      priorityTextClass: 'text-red-600',
      status: 'Pendente',
      statusClass: 'border-gray-300 text-gray-655 bg-white',
      openedAt: new Date().toISOString(),
    },
    {
      id: '#1025',
      subject: 'Manutenção Ar-Condicionado',
      category: 'Elétrica',
      categoryClass: 'bg-amber-50 text-amber-700 border-amber-100',
      priority: 'Média',
      priorityColor: 'bg-amber-500',
      priorityTextClass: 'text-amber-655',
      status: 'Em Atendimento',
      statusClass: 'border-orange-200 text-orange-700 bg-orange-50/50',
      openedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: '#1026',
      subject: 'Câmera portão principal offline',
      category: 'Segurança',
      categoryClass: 'bg-red-50 text-red-700 border-red-100',
      priority: 'Alta',
      priorityColor: 'bg-orange-500',
      priorityTextClass: 'text-orange-600',
      status: 'Aguardando Peças',
      statusClass: 'border-amber-200 text-amber-700 bg-amber-50/50',
      openedAt: new Date(Date.now() - 172800000).toISOString(),
    },
  ]);

  // --- CARREGAMENTO DO SUPABASE (FETCH REAL DE DADOS) ---
  const fetchAllData = async () => {
    if (!isSupabaseConfigured || !supabase) return;
    
    setIsLoading(true);
    setSupabaseError(null);

    try {
      // 1. Ler categorias
      const { data: catData, error: catError } = await supabase
        .from('categories')
        .select('name')
        .order('name');
      
      if (catError) throw catError;
      if (catData && catData.length > 0) {
        setCategories(catData.map(c => c.name));
      }

      // 2. Ler status
      const { data: statusData, error: statusError } = await supabase
        .from('statuses')
        .select('name')
        .order('name');
      
      if (statusError) throw statusError;
      if (statusData && statusData.length > 0) {
        setStatuses(statusData.map(s => s.name));
      }

      // 3. Ler tickets
      const { data: ticketData, error: ticketError } = await supabase
        .from('tickets')
        .select('*')
        .order('id', { ascending: false });
      
      if (ticketError) throw ticketError;
      if (ticketData) {
        const mapped = ticketData.map((t: any) => ({
          id: `#${t.id}`,
          subject: t.subject,
          category: t.category,
          categoryClass: getCategoryClass(t.category),
          priority: t.priority,
          priorityColor: getPriorityInfo(t.priority).priorityColor,
          priorityTextClass: getPriorityInfo(t.priority).priorityTextClass,
          status: t.status,
          statusClass: getStatusClass(t.status),
          openedAt: t.opened_at,
          closedAt: t.closed_at,
          adminActions: t.admin_actions
        }));
        setTickets(mapped);
      }
    } catch (err: any) {
      console.error('Supabase fetch error:', err);
      setSupabaseError(
        'Tabelas pendentes de criação no Supabase. Por favor, execute o script DDL no SQL Editor do painel para habilitar persistência real.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // --- COMPORTAMENTOS (ADICIONAR TICKET / CATEGORIA / STATUS) ---
  
  // Abrir chamado
  const handleAddTicket = async (newTicketData: {
    subject: string;
    category: string;
    priority: string;
    status: string;
  }) => {
    if (isSupabaseConfigured && supabase) {
      setIsLoading(true);
      try {
        const { error } = await supabase
          .from('tickets')
          .insert([{
            subject: newTicketData.subject,
            category: newTicketData.category,
            priority: newTicketData.priority,
            status: newTicketData.status
          }]);
        
        if (error) throw error;
        await fetchAllData(); // Recarrega do banco
      } catch (err) {
        console.error('Error inserting ticket:', err);
        alert('Erro ao salvar no Supabase. Salvando localmente em memória.');
        saveTicketLocally(newTicketData);
      } finally {
        setIsLoading(false);
      }
    } else {
      saveTicketLocally(newTicketData);
    }
  };

  const saveTicketLocally = (newTicketData: {
    subject: string;
    category: string;
    priority: string;
    status: string;
  }) => {
    const nextIdNumber = tickets.length > 0 
      ? parseInt(tickets[0].id.replace('#', '')) + 1 
      : 1027;
    const nextId = `#${nextIdNumber}`;
    const { priorityColor, priorityTextClass } = getPriorityInfo(newTicketData.priority);

    const newTicket: Ticket = {
      id: nextId,
      subject: newTicketData.subject,
      category: newTicketData.category,
      categoryClass: getCategoryClass(newTicketData.category),
      priority: newTicketData.priority,
      priorityColor,
      priorityTextClass,
      status: newTicketData.status,
      statusClass: getStatusClass(newTicketData.status),
      openedAt: new Date().toISOString(),
    };
    setTickets([newTicket, ...tickets]);
  };

  // Atualizar chamado (Modo Admin)
  const handleUpdateTicket = async (id: string, newStatus: string, newAdminActions: string) => {
    let closedAtValue = null;
    if (newStatus === 'Concluído') {
      closedAtValue = new Date().toISOString();
    }

    if (isSupabaseConfigured && supabase) {
      setIsLoading(true);
      try {
        const { error } = await supabase
          .from('tickets')
          .update({ 
            status: newStatus, 
            admin_actions: newAdminActions,
            closed_at: closedAtValue
          })
          .eq('id', parseInt(id));
        
        if (error) throw error;
        await fetchAllData();
      } catch (err) {
        console.error('Error updating ticket:', err);
        alert('Erro ao atualizar no Supabase. Salvando localmente em memória.');
        updateTicketLocally(id, newStatus, newAdminActions, closedAtValue);
      } finally {
        setIsLoading(false);
      }
    } else {
      updateTicketLocally(id, newStatus, newAdminActions, closedAtValue);
    }
  };

  const updateTicketLocally = (id: string, newStatus: string, newAdminActions: string, closedAtValue: string | null) => {
    setTickets(tickets.map(t => {
      if (t.id === `#${id}`) {
        return {
          ...t,
          status: newStatus,
          statusClass: getStatusClass(newStatus),
          adminActions: newAdminActions,
          closedAt: closedAtValue || undefined
        };
      }
      return t;
    }));
  };

  // Cadastrar novas Categorias
  const handleAddCategory = async (newCat: string) => {
    if (categories.includes(newCat)) return;

    if (isSupabaseConfigured && supabase) {
      setIsLoading(true);
      try {
        const { error } = await supabase
          .from('categories')
          .insert([{ name: newCat }]);
        
        if (error) throw error;
        await fetchAllData();
      } catch (err) {
        console.error('Error adding category:', err);
        setCategories([...categories, newCat]);
      } finally {
        setIsLoading(false);
      }
    } else {
      setCategories([...categories, newCat]);
    }
  };

  // Cadastrar novos Status
  const handleAddStatus = async (newSt: string) => {
    if (statuses.includes(newSt)) return;

    if (isSupabaseConfigured && supabase) {
      setIsLoading(true);
      try {
        const { error } = await supabase
          .from('statuses')
          .insert([{ name: newSt }]);
        
        if (error) throw error;
        await fetchAllData();
      } catch (err) {
        console.error('Error adding status:', err);
        setStatuses([...statuses, newSt]);
      } finally {
        setIsLoading(false);
      }
    } else {
      setStatuses([...statuses, newSt]);
    }
  };

  // Filtrar os tickets de acordo com o filtro do dashboard principal
  const filteredDashboardTickets = tickets.filter(
    (t) => selectedCategory === 'Todos' || t.category === selectedCategory
  );

  if (!currentUser) {
    return (
      <LoginView 
        onLogin={(user) => {
          setCurrentUser(user);
          if (user.role === 'Cliente') {
            setCurrentTab('chamados');
          } else {
            setCurrentTab('painel');
          }
        }} 
        users={users}
        branding={branding}
      />
    );
  }

  return (
    <>
      {/* Sidebar Corporativa com suporte total a navegação e destaque ativo */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        currentTab={currentTab} 
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          setIsSidebarOpen(false); // Fecha no mobile ao navegar
        }} 
        onNewTicketClick={() => setShowNewTicketModal(true)} 
        userProfile={userProfile}
        branding={branding}
      />
      
      {/* Overlay de fundo transparente no mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-10 md:hidden backdrop-blur-xs" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Container Principal */}
      <div className="flex-1 ml-0 md:ml-sidebar-width flex flex-col min-h-screen bg-[#f8fafc]">
        
        {/* Header Superior em Português e barra alargada */}
        <Header 
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
          isAdmin={isAdmin} 
          onLogout={() => {
            setCurrentUser(null);
            setCurrentTab('painel');
          }} 
          userProfile={userProfile}
        />

        {/* Notificações e Status da Conexão com o Supabase */}
        {!isSupabaseConfigured && (
          <div className="bg-amber-50 border-b border-amber-200 px-margin-desktop py-2.5 flex items-center gap-2 text-amber-800 text-[13px] font-semibold">
            <span className="material-symbols-outlined text-[18px]">cloud_off</span>
            <span>Modo Demo Offline ativo. Insira a sua <strong>VITE_SUPABASE_ANON_KEY</strong> no arquivo `.env.local` na pasta `app` para conectar seu Supabase reativo.</span>
          </div>
        )}

        {isSupabaseConfigured && supabaseError && (
          <div className="bg-red-50 border-b border-red-200 px-margin-desktop py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-red-800 text-[13px]">
            <div className="flex items-center gap-2 font-semibold">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{supabaseError}</span>
            </div>
            <button 
              onClick={fetchAllData}
              className="bg-white border border-red-200 hover:bg-red-100 text-red-700 py-1 px-3 rounded-lg text-[11px] font-bold self-start md:self-auto transition-colors cursor-pointer"
            >
              Tentar Novamente
            </button>
          </div>
        )}

        {isSupabaseConfigured && !supabaseError && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-margin-desktop py-2 flex items-center gap-2 text-emerald-800 text-[12px] font-semibold">
            <span className="material-symbols-outlined text-[16px] text-emerald-600">cloud_done</span>
            <span>Conectado com sucesso ao Supabase reativo da sua organização!</span>
          </div>
        )}

        {/* Visualizações Dinâmicas baseadas nas abas */}
        <main className="flex-1 p-margin-mobile md:p-margin-desktop w-full max-w-[1600px]">
          
          {isLoading && (
            <div className="flex justify-center items-center py-8">
              <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {!isLoading && currentTab === 'painel' && (
            <>
              {/* Estatísticas Consolidadas em Tempo Real */}
              <DashboardSummary tickets={tickets} />
              
              {/* Filtro Horizontal de Categorias */}
              <CategoryFilters 
                categories={categories} 
                selectedCategory={selectedCategory} 
                setSelectedCategory={setSelectedCategory} 
              />
              
              {/* Cabeçalho da Tabela Principal */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                  <h2 className="text-[20px] font-bold text-gray-700">Gerenciamento de Chamados</h2>
                  <p className="text-body-sm text-gray-400 mt-0.5">Lista geral de atividades em andamento.</p>
                </div>
                <button 
                  onClick={() => setShowNewTicketModal(true)}
                  className="bg-[#e05638] border border-orange-500 text-white hover:bg-orange-700 py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all text-body-md font-semibold shadow-sm cursor-pointer hover:shadow"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  Novo Chamado
                </button>
              </div>

              {/* Tabela de Chamados Dinâmicos com Filtro */}
              <TicketTable 
                tickets={filteredDashboardTickets} 
                isAdmin={isAdmin}
                onEditTicket={(ticket) => {
                  setEditingTicket(ticket);
                  setShowEditTicketModal(true);
                }}
              />
            </>
          )}

          {!isLoading && currentTab === 'chamados' && (
            <MyTicketsView 
              tickets={tickets} 
              categories={categories} 
              statuses={statuses} 
              isAdmin={isAdmin}
              onEditTicket={(ticket) => {
                setEditingTicket(ticket);
                setShowEditTicketModal(true);
              }}
              userProfile={userProfile}
            />
          )}

          {!isLoading && currentTab === 'relatorios' && (
            <ReportsView tickets={tickets} />
          )}

          {!isLoading && currentTab === 'configuracoes' && (
            <SettingsView 
              tickets={tickets}
              setTickets={setTickets}
              categories={categories} 
              statuses={statuses} 
              onAddCategory={handleAddCategory} 
              onAddStatus={handleAddStatus} 
              isAdmin={isAdmin}
              isTechnician={isTechnician}
              isClient={isClient}
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              users={users}
              setUsers={setUsers}
              branding={branding}
              setBranding={setBranding}
            />
          )}

        </main>
      </div>

      {/* Modal de Abertura de Novo Chamado Reativo */}
      <NewTicketModal 
        isOpen={showNewTicketModal} 
        onClose={() => setShowNewTicketModal(false)} 
        categories={categories} 
        statuses={statuses} 
        onAddTicket={handleAddTicket} 
      />

      {/* Modal de Edição de Chamado (Admin) */}
      <EditTicketModal
        isOpen={showEditTicketModal}
        onClose={() => {
          setShowEditTicketModal(false);
          setEditingTicket(null);
        }}
        ticket={editingTicket}
        statuses={statuses}
        onUpdateTicket={handleUpdateTicket}
      />
    </>
  );
}

export default App;
