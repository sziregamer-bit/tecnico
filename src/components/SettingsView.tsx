import { type FC, useState, useEffect } from 'react';
import type { User } from '../App';

interface SettingsViewProps {
  categories: string[];
  statuses: string[];
  onAddCategory: (category: string) => void;
  onAddStatus: (status: string) => void;
  isAdmin?: boolean;
  isTechnician?: boolean;
  isClient?: boolean;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  setUsers: (users: User[]) => void;
  branding?: { siteName: string; siteSubtitle: string; logoUrl: string };
  setBranding?: (branding: { siteName: string; siteSubtitle: string; logoUrl: string }) => void;
  tickets: any[];
  setTickets: (tickets: any[]) => void;
}

const emptyUserForm = {
  username: '',
  name: '',
  email: '',
  phone: '',
  cargo: '',
  role: 'Cliente' as User['role'],
  password: '',
  photoUrl: ''
};

export const SettingsView: FC<SettingsViewProps> = ({
  categories,
  statuses,
  onAddCategory,
  onAddStatus,
  isAdmin,
  currentUser,
  setCurrentUser,
  users,
  setUsers,
  branding,
  setBranding,
  tickets,
  setTickets
}) => {
  // --- Perfil do Usuário ---
  const [profileName, setProfileName] = useState(currentUser.name || '');
  const [profileEmail, setProfileEmail] = useState(currentUser.email || '');
  const [profilePhone, setProfilePhone] = useState(currentUser.phone || '');
  const [profileCargo, setProfileCargo] = useState(currentUser.cargo || '');
  const [profilePhoto, setProfilePhoto] = useState(currentUser.photoUrl || '');
  const [helpMessage, setHelpMessage] = useState('');
  const [helpEmail, setHelpEmail] = useState('');
  const [helpSite, setHelpSite] = useState('');

  useEffect(() => {
    setProfileName(currentUser.name || '');
    setProfileEmail(currentUser.email || '');
    setProfilePhone(currentUser.phone || '');
    setProfileCargo(currentUser.cargo || '');
    setProfilePhoto(currentUser.photoUrl || '');
  }, [currentUser]);

  // --- Segurança e Acesso ---
  const [secCurrentPwd, setSecCurrentPwd] = useState('');
  const [secNewPwd, setSecNewPwd] = useState('');
  const [secConfirmPwd, setSecConfirmPwd] = useState('');
  const [secMsg, setSecMsg] = useState('');
  const [secMsgType, setSecMsgType] = useState<'success' | 'error'>('success');

  // --- Usuários do Sistema ---
  const [userFormMode, setUserFormMode] = useState<'add' | 'edit' | null>(null);
  const [editUserId, setEditUserId] = useState<string | null>(null);
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [userFormError, setUserFormError] = useState('');

  // --- Categorias ---
  const [newCategory, setNewCategory] = useState('');

  // --- Status ---
  const [newStatus, setNewStatus] = useState('');

  // --- Branding ---
  const [siteName, setSiteName] = useState(branding?.siteName || '');
  const [siteSubtitle, setSiteSubtitle] = useState(branding?.siteSubtitle || '');
  const [logoUrl, setLogoUrl] = useState(branding?.logoUrl || '');

  useEffect(() => {
    if (branding) {
      setSiteName(branding.siteName);
      setSiteSubtitle(branding.siteSubtitle);
      setLogoUrl(branding.logoUrl);
    }
  }, [branding]);

  // --- Handlers: Perfil ---
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: User = {
      ...currentUser,
      name: profileName,
      email: profileEmail,
      phone: profilePhone,
      cargo: profileCargo,
      photoUrl: profilePhoto
    };
    setCurrentUser(updated);
    setUsers(users.map(u => u.id === currentUser.id ? updated : u));
  };

  // --- Funções de exclusão de chamados (admin) ---
  const handleDeleteTicket = (id: string) => {
    const pwd = window.prompt('Digite sua senha para confirmar a exclusão do chamado:');
    if (pwd !== currentUser?.password) {
      alert('Senha incorreta. Operação cancelada.');
      return;
    }
    setTickets(tickets.filter(t => t.id !== id));
  };

  const handleDeleteAll = () => {
    if (!window.confirm('Tem certeza que deseja excluir TODOS os chamados?')) return;
    const pwd = window.prompt('Digite sua senha para confirmar a exclusão de todos os chamados:');
    if (pwd !== currentUser?.password) {
      alert('Senha incorreta. Operação cancelada.');
      return;
    }
    setTickets([]);
  };

  // --- Handlers: Segurança ---
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSecMsg('');

    if (secCurrentPwd !== currentUser.password) {
      setSecMsg('Senha atual incorreta.');
      setSecMsgType('error');
      return;
    }
    if (!secNewPwd || secNewPwd.length < 3) {
      setSecMsg('Nova senha deve ter no mínimo 3 caracteres.');
      setSecMsgType('error');
      return;
    }
    if (secNewPwd !== secConfirmPwd) {
      setSecMsg('Nova senha e confirmação não conferem.');
      setSecMsgType('error');
      return;
    }

    const updated: User = { ...currentUser, password: secNewPwd };
    setCurrentUser(updated);
    setUsers(users.map(u => u.id === currentUser.id ? updated : u));
    setSecCurrentPwd('');
    setSecNewPwd('');
    setSecConfirmPwd('');
    setSecMsg('Senha alterada com sucesso!');
    setSecMsgType('success');
  };

  // --- Handlers: Usuários ---
  const openAddUser = () => {
    setUserForm(emptyUserForm);
    setEditUserId(null);
    setUserFormMode('add');
    setUserFormError('');
  };

  const openEditUser = (user: User) => {
    setUserForm({
      username: user.username,
      name: user.name,
      email: user.email,
      phone: user.phone,
      cargo: user.cargo,
      role: user.role,
      password: '',
      photoUrl: user.photoUrl || ''
    });
    setEditUserId(user.id);
    setUserFormMode('edit');
    setUserFormError('');
  };

  const cancelUserForm = () => {
    setUserFormMode(null);
    setEditUserId(null);
    setUserFormError('');
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserFormError('');

    if (!userForm.username.trim() || !userForm.name.trim() || !userForm.email.trim()) {
      setUserFormError('Preencha todos os campos obrigatórios.');
      return;
    }

    const existing = users.find(u => u.username === userForm.username && u.id !== editUserId);
    if (existing) {
      setUserFormError('Nome de usuário já existe.');
      return;
    }

    if (userFormMode === 'add') {
      if (!userForm.password) {
        setUserFormError('Senha é obrigatória para novos usuários.');
        return;
      }
      const newId = String(Math.max(...users.map(u => parseInt(u.id)), 0) + 1);
      const newUser: User = {
        id: newId,
        username: userForm.username.trim(),
        name: userForm.name.trim(),
        email: userForm.email.trim(),
        phone: userForm.phone.trim(),
        cargo: userForm.cargo.trim(),
        role: userForm.role,
        password: userForm.password,
        photoUrl: userForm.photoUrl || ''
      };
      setUsers([...users, newUser]);
    } else {
      const updated: User = {
        ...users.find(u => u.id === editUserId)!,
        username: userForm.username.trim(),
        name: userForm.name.trim(),
        email: userForm.email.trim(),
        phone: userForm.phone.trim(),
        cargo: userForm.cargo.trim(),
        role: userForm.role,
        photoUrl: userForm.photoUrl || '',
        ...(userForm.password ? { password: userForm.password } : {})
      };
      setUsers(users.map(u => u.id === editUserId ? updated : u));
      if (currentUser.id === editUserId) {
        setCurrentUser(updated);
      }
    }

    cancelUserForm();
  };

  const handleRemoveUser = (user: User) => {
    if (user.id === currentUser.id) {
      alert('Você não pode remover o próprio usuário.');
      return;
    }
    if (!window.confirm(`Tem certeza que deseja remover o usuário "${user.username}"?`)) return;
    setUsers(users.filter(u => u.id !== user.id));
  };

  // --- Handlers: Categorias ---
  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    onAddCategory(newCategory.trim());
    setNewCategory('');
  };

  // --- Handlers: Status ---
  const handleAddStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStatus.trim()) return;
    onAddStatus(newStatus.trim());
    setNewStatus('');
  };

  // --- Handlers: Branding ---
  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    setBranding?.({ siteName, siteSubtitle, logoUrl });
  };

  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleProfilePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Selecione uma imagem.'); return; }
    const dataUrl = await readFileAsDataURL(file);
    setProfilePhoto(dataUrl);
  };

  const handleBrandingLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Selecione uma imagem.'); return; }
    const dataUrl = await readFileAsDataURL(file);
    setLogoUrl(dataUrl);
  };

  const handleUserPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Selecione uma imagem.'); return; }
    const dataUrl = await readFileAsDataURL(file);
    setUserForm({ ...userForm, photoUrl: dataUrl });
  };

  const roleBadge = (role: string) => {
    const colors: Record<string, string> = {
      Administrador: 'bg-orange-100 text-orange-700 border-orange-200',
      Técnico: 'bg-blue-100 text-blue-700 border-blue-200',
      Cliente: 'bg-green-100 text-green-700 border-green-200'
    };
    return colors[role] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="flex flex-col gap-8 items-center justify-center min-h-screen w-full max-w-3xl mx-auto px-4">
      <div>
        <h2 className="text-[24px] font-bold text-gray-800 leading-tight">Configurações</h2>
        <p className="text-body-md text-gray-500 mt-1">Gerencie seu perfil e as parametrizações gerais do sistema de suporte técnico.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* ============================================ */}
        {/* PERFIL DO USUÁRIO — Todos os perfis          */}
        {/* ============================================ */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500">person</span>
              Perfil do Usuário
            </h3>
            <p className="text-body-md text-gray-500 mt-1">Atualize suas informações pessoais.</p>
          </div>

          <div className="flex items-center gap-3 mb-1">
            <span className={`inline-flex px-3 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wide border ${roleBadge(currentUser.role)}`}>
              {currentUser.role}
            </span>
            <span className="text-[13px] text-gray-400">@{currentUser.username}</span>
          </div>

          <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nome Completo</label>
              <input type="text" value={profileName} onChange={e => setProfileName(e.target.value)} placeholder="Seu nome"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">E-mail</label>
              <input type="email" value={profileEmail} onChange={e => setProfileEmail(e.target.value)} placeholder="seu@email.com"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Telefone</label>
              <input type="text" value={profilePhone} onChange={e => setProfilePhone(e.target.value)} placeholder="(11) 99999-9999"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cargo</label>
              <input type="text" value={profileCargo} onChange={e => setProfileCargo(e.target.value)} placeholder="Seu cargo/função"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Foto do Perfil</label>
              <div className="flex items-center gap-3">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Preview"
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-200 shrink-0" />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-[#d8e2ff] border-2 border-[#adc6ff] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px] text-[#004395]">person</span>
                  </div>
                )}
                <label className="flex-1 cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleProfilePhotoUpload} className="hidden" />
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md hover:border-blue-400 transition-all text-gray-500">
                    <span className="material-symbols-outlined text-[18px]">upload</span>
                    <span>Escolher foto do computador</span>
                  </div>
                </label>
                {profilePhoto && (
                  <button type="button" onClick={() => setProfilePhoto('')}
                    className="text-red-400 hover:text-red-600 transition-colors p-1" title="Remover foto">
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                )}
              </div>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm mt-2">
              <span className="material-symbols-outlined text-[18px]">save</span>
              Salvar Perfil
            </button>
          </form>
        </div>

        {/* ============================================ */}
        {/* SEGURANÇA E ACESSO — Todos os perfis         */}
        {/* ============================================ */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5 border-l-4 border-l-amber-400">
          <div>
            <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-500">lock</span>
              Segurança e Acesso
            </h3>
            <p className="text-body-md text-gray-500 mt-1">Altere sua senha de acesso ao sistema.</p>
          </div>

          <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
            {secMsg && (
              <div className={`p-3 rounded-xl text-sm font-semibold border flex items-center gap-2 ${
                secMsgType === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                <span className="material-symbols-outlined text-[18px]">{secMsgType === 'success' ? 'check_circle' : 'error'}</span>
                {secMsg}
              </div>
            )}
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Senha Atual</label>
              <input type="password" value={secCurrentPwd} onChange={e => setSecCurrentPwd(e.target.value)} placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nova Senha</label>
              <input type="password" value={secNewPwd} onChange={e => setSecNewPwd(e.target.value)} placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Confirmar Nova Senha</label>
              <input type="password" value={secConfirmPwd} onChange={e => setSecConfirmPwd(e.target.value)} placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
            </div>
            <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm mt-2">
              <span className="material-symbols-outlined text-[18px]">key</span>
              Alterar Senha
            </button>
          </form>
        </div>

        {/* ============================================ */}
        {/* USUÁRIOS DO SISTEMA — Admin only             */}
        {/* ============================================ */}
        {isAdmin && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5 md:col-span-2 border-l-4 border-l-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-500">group</span>
                  Usuários do Sistema
                </h3>
                <p className="text-body-md text-gray-500 mt-1">Gerencie todos os usuários: cadastre, edite ou remova acessos.</p>
              </div>
              {userFormMode === null && (
                <button onClick={openAddUser} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 transition-colors text-body-md shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                  Adicionar Usuário
                </button>
              )}
            </div>

            {/* Formulário de Add/Edit */}
            {userFormMode !== null && (
              <form onSubmit={handleSaveUser} className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex flex-col gap-4">
                <h4 className="text-[14px] font-bold text-gray-600">{userFormMode === 'add' ? 'Novo Usuário' : 'Editar Usuário'}</h4>

                {userFormError && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-xl text-sm font-semibold border border-red-200 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">error</span>
                    {userFormError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Usuário *</label>
                    <input type="text" value={userForm.username} onChange={e => setUserForm({ ...userForm, username: e.target.value })} placeholder="username"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nome *</label>
                    <input type="text" value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} placeholder="Nome completo"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">E-mail *</label>
                    <input type="email" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} placeholder="email@exemplo.com"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all" required />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Telefone</label>
                    <input type="text" value={userForm.phone} onChange={e => setUserForm({ ...userForm, phone: e.target.value })} placeholder="(11) 99999-9999"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Cargo</label>
                    <input type="text" value={userForm.cargo} onChange={e => setUserForm({ ...userForm, cargo: e.target.value })} placeholder="Cargo/função"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Função *</label>
                    <select value={userForm.role} onChange={e => setUserForm({ ...userForm, role: e.target.value as User['role'] })}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all">
                      <option value="Administrador">Administrador</option>
                      <option value="Técnico">Técnico</option>
                      <option value="Cliente">Cliente</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      Senha {userFormMode === 'add' ? '*' : '(deixe vazio para manter)'}
                    </label>
                    <input type="password" value={userForm.password} onChange={e => setUserForm({ ...userForm, password: e.target.value })} placeholder="••••••••"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md focus:outline-none focus:border-secondary transition-all"
                      required={userFormMode === 'add'} />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">Foto</label>
                    <div className="flex items-center gap-2">
                      {userForm.photoUrl ? (
                        <img src={userForm.photoUrl} alt="" className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#d8e2ff] border border-[#adc6ff] flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[14px] text-[#004395]">person</span>
                        </div>
                      )}
                      <label className="cursor-pointer flex-1">
                        <input type="file" accept="image/*" onChange={handleUserPhotoUpload} className="hidden" />
                        <div className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-body-md hover:border-blue-400 transition-all text-gray-500 text-xs cursor-pointer">
                          <span className="material-symbols-outlined text-[16px]">upload</span>
                          <span>Foto</span>
                        </div>
                      </label>
                      {userForm.photoUrl && (
                        <button type="button" onClick={() => setUserForm({ ...userForm, photoUrl: '' })}
                          className="text-red-400 hover:text-red-600 p-1" title="Remover foto">
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={cancelUserForm} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-4 rounded-lg transition-colors text-body-md font-semibold">
                    Cancelar
                  </button>
                  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-colors text-body-md shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    {userFormMode === 'add' ? 'Cadastrar' : 'Salvar'}
                  </button>
                </div>
              </form>
            )}

            {/* Tabela de Usuários */}
            {userFormMode === null && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50/75 border-b border-gray-200">
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider pl-4 w-10"></th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Usuário</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Nome</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">E-mail</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Telefone</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Cargo</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Função</th>
                      <th className="p-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider text-right pr-4">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="text-body-md divide-y divide-gray-100">
                    {users.map(user => (
                      <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="pl-4">
                          {user.photoUrl ? (
                            <img src={user.photoUrl} alt=""
                              className="w-8 h-8 rounded-full object-cover border border-gray-200"
                              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden') }} />
                          ) : null}
                          <div className={`w-8 h-8 rounded-full bg-[#d8e2ff] border border-[#adc6ff] flex items-center justify-center ${user.photoUrl ? 'hidden' : ''}`}>
                            <span className="text-[10px] font-bold tracking-wider text-[#004395]">{user.name.substring(0, 2).toUpperCase()}</span>
                          </div>
                        </td>
                        <td className="p-3 font-mono text-code-sm text-gray-500">@{user.username}</td>
                        <td className="p-3 text-gray-700 font-semibold">{user.name}</td>
                        <td className="p-3 text-gray-600">{user.email}</td>
                        <td className="p-3 text-gray-500">{user.phone || '—'}</td>
                        <td className="p-3 text-gray-600">{user.cargo || '—'}</td>
                        <td className="p-3">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-lg text-[10px] font-bold tracking-wider uppercase border ${roleBadge(user.role)}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-3 text-right pr-4">
                          <div className="flex justify-end gap-1">
                            <button onClick={() => openEditUser(user)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Editar">
                              <span className="material-symbols-outlined text-[18px]">edit</span>
                            </button>
                            <button onClick={() => handleRemoveUser(user)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Remover">
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ============================================ */}
        {/* MARCA DO SISTEMA — Admin only                */}
        {/* ============================================ */}
        {isAdmin && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5 border-l-4 border-l-orange-500">
            <div>
              <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-orange-500">palette</span>
                Marca do Sistema
              </h3>
              <p className="text-body-md text-gray-500 mt-1">Altere o título, subtítulo e o logo do sistema.</p>
            </div>

            <form onSubmit={handleSaveBranding} className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nome do Sistema</label>
                <input type="text" value={siteName} onChange={e => setSiteName(e.target.value)} placeholder="Ex: Suporte Tech"
                  className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" required />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Subtítulo</label>
                <input type="text" value={siteSubtitle} onChange={e => setSiteSubtitle(e.target.value)} placeholder="Ex: Painel de Controle"
                  className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all" />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Logo do Sistema</label>
                <div className="flex items-center gap-3">
                  {logoUrl ? (
                    <img src={logoUrl} alt="Logo Preview"
                      className="w-12 h-12 object-contain border border-gray-200 rounded-lg shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px] text-gray-400">image</span>
                    </div>
                  )}
                  <label className="flex-1 cursor-pointer">
                    <input type="file" accept="image/*" onChange={handleBrandingLogoUpload} className="hidden" />
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md hover:border-orange-400 transition-all text-gray-500">
                      <span className="material-symbols-outlined text-[18px]">upload</span>
                      <span>Escolher logo do computador</span>
                    </div>
                  </label>
                  {logoUrl && (
                    <button type="button" onClick={() => setLogoUrl('')}
                      className="text-red-400 hover:text-red-600 transition-colors p-1" title="Remover logo">
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                  )}
                </div>
              </div>
              <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm mt-2">
                <span className="material-symbols-outlined text-[18px]">save</span>
                Aplicar Marca
              </button>
            </form>
          </div>
        )}

            {/* Seção de Exclusão de Chamados — Admin only */}
            {isAdmin && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5 border-l-4 border-l-red-500 mt-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                    <span className="material-symbols-outlined text-red-500">delete</span>
                    Exclusão de Chamados
                  </h3>
                  <button onClick={handleDeleteAll} className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-lg text-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
                    Excluir Todos
                  </button>
                </div>
                <p className="text-body-md text-gray-500 mb-2">Remova chamados individualmente ou em massa. Confirmação com senha requerida.</p>
                <div className="overflow-x-auto max-h-64">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b">
                        <th className="p-2 text-xs font-bold uppercase">ID</th>
                        <th className="p-2 text-xs font-bold uppercase">Assunto</th>
                        <th className="p-2 text-xs font-bold uppercase">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="text-body-md divide-y divide-gray-100">
                      {tickets.map(t => (
                        <tr key={t.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="p-2 font-mono text-sm text-gray-600">{t.id}</td>
                          <td className="p-2 text-gray-700">{t.subject}</td>
                          <td className="p-2">
                            <button onClick={() => handleDeleteTicket(t.id)} className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded">
                              Excluir
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {/* Seção de Informações de Ajuda — Admin only */}
            {isAdmin && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5 border-l-4 border-l-blue-500 mt-6">
                <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-500">help</span>
                  Informações de Ajuda
                </h3>
                <form className="flex flex-col gap-4">
                  <div>
                    <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Mensagem de Ajuda</label>
                    <textarea value={helpMessage} onChange={e => setHelpMessage(e.target.value)} rows={3} placeholder="Como podemos ajudar?" className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary"></textarea>
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">E-mail de Contato</label>
                    <input type="email" value={helpEmail} onChange={e => setHelpEmail(e.target.value)} placeholder="contato@exemplo.com" className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-1">Site de Suporte</label>
                    <input type="url" value={helpSite} onChange={e => setHelpSite(e.target.value)} placeholder="https://suporte.exemplo.com" className="w-full px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary" />
                  </div>
                  <button type="button" onClick={() => alert('Informações de ajuda salvas (placeholder).')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    Salvar Ajuda
                  </button>
                </form>
              </div>
            )}

        {/* ============================================ */}
        {/* CATEGORIAS — Admin only                      */}
        {/* ============================================ */}
        {isAdmin && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div>
              <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-gray-500">category</span>
                Cadastrar Categorias
              </h3>
              <p className="text-body-md text-gray-500 mt-1">Adicione novas áreas técnicas para classificar os chamados.</p>
            </div>

            <form onSubmit={handleAddCategorySubmit} className="flex gap-2">
              <input type="text" value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="Ex: Infraestrutura, Banco de Dados..."
                className="flex-1 px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all placeholder:text-gray-400" required />
              <button type="submit" className="bg-gray-800 hover:bg-black text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm">
                <span className="material-symbols-outlined text-[18px]">add</span>
                Cadastrar
              </button>
            </form>

            <div>
              <h4 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-3">Categorias Ativas</h4>
              <div className="flex flex-wrap gap-2.5">
                {categories.map(cat => (
                  <span key={cat} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-body-md font-semibold bg-blue-50 text-blue-700 border border-blue-100 uppercase text-[11px] tracking-wide">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================ */}
        {/* STATUS DE CHAMADOS — Admin only              */}
        {/* ============================================ */}
        {isAdmin && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div>
              <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
                <span className="material-symbols-outlined text-gray-500">change_circle</span>
                Cadastrar Status
              </h3>
              <p className="text-body-md text-gray-500 mt-1">Adicione novas etapas para o ciclo de vida dos chamados.</p>
            </div>

            <form onSubmit={handleAddStatusSubmit} className="flex gap-2">
              <input type="text" value={newStatus} onChange={e => setNewStatus(e.target.value)} placeholder="Ex: Em Análise, Aguardando Cliente..."
                className="flex-1 px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl text-body-md focus:outline-none focus:border-secondary transition-all placeholder:text-gray-400" required />
              <button type="submit" className="bg-gray-800 hover:bg-black text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors text-body-md shadow-sm">
                <span className="material-symbols-outlined text-[18px]">add</span>
                Cadastrar
              </button>
            </form>

            <div>
              <h4 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-3">Fluxos de Status Ativos</h4>
              <div className="flex flex-wrap gap-2.5">
                {statuses.map(st => (
                  <span key={st} className="inline-flex items-center px-3 py-1.5 rounded-xl text-body-md font-semibold bg-white text-gray-600 border border-gray-300">
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};