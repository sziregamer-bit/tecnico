import { useState } from 'react';
import type { FC } from 'react';

interface User {
  id: string;
  username: string;
  password?: string;
  name: string;
  role: 'Administrador' | 'Técnico' | 'Cliente';
  email: string;
  phone: string;
  photoUrl: string;
}

interface UsersManagementProps {
  users: User[];
  setUsers: (users: User[]) => void;
}

export const UsersManagement: FC<UsersManagementProps> = ({ users, setUsers }) => {
  const emptyUser: User = {
    id: '',
    username: '',
    password: '',
    name: '',
    role: 'Cliente',
    email: '',
    phone: '',
    photoUrl: ''
  };
  const [newUser, setNewUser] = useState<User>(emptyUser);

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.username.trim()) return;
    const id = (users.length + 1).toString();
    setUsers([...users, { ...newUser, id }]);
    setNewUser(emptyUser);
  };

  const updateUser = (id: string, field: keyof User, value: string) => {
    setUsers(
      users.map(u => (u.id === id ? { ...u, [field]: value } : u))
    );
  };

  const deleteUser = (id: string) => {
    if (window.confirm('Deseja realmente excluir este usuário?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
      <h3 className="text-[16px] font-bold text-gray-700 flex items-center gap-2">
        <span className="material-symbols-outlined text-gray-500">group</span>
        Gerenciar Usuários
      </h3>
      <form onSubmit={addUser} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <input
          type="text"
          placeholder="Nome"
          value={newUser.name}
          onChange={e => setNewUser({ ...newUser, name: e.target.value })}
          className="col-span-1 md:col-span-2 px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl"
          required
        />
        <input
          type="email"
          placeholder="E‑mail"
          value={newUser.email}
          onChange={e => setNewUser({ ...newUser, email: e.target.value })}
          className="px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl"
        />
        <select
          value={newUser.role}
          onChange={e => setNewUser({ ...newUser, role: e.target.value as any })}
          className="px-4 py-2.5 bg-[#f6f5f2] border border-gray-200 rounded-xl"
        >
          <option value="Administrador">Administrador</option>
          <option value="Técnico">Técnico</option>
          <option value="Cliente">Cliente</option>
        </select>
        <button
          type="submit"
          className="bg-[#e05638] text-white font-bold py-2.5 px-4 rounded-xl hover:bg-[#c84a31]"
        >
          <span className="material-symbols-outlined text-sm mr-1">add</span>Adicionar
        </button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Nome</th>
              <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">E‑mail</th>
              <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Cargo</th>
              <th className="px-3 py-2 text-center text-sm font-medium text-gray-600">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={u.name}
                    onChange={e => updateUser(u.id, 'name', e.target.value)}
                    className="w-full px-2 py-1 bg-[#f6f5f2] border border-gray-200 rounded"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="email"
                    value={u.email}
                    onChange={e => updateUser(u.id, 'email', e.target.value)}
                    className="w-full px-2 py-1 bg-[#f6f5f2] border border-gray-200 rounded"
                  />
                </td>
                <td className="px-3 py-2">
                  <select
                    value={u.role}
                    onChange={e => updateUser(u.id, 'role', e.target.value)}
                    className="w-full px-2 py-1 bg-[#f6f5f2] border border-gray-200 rounded"
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Técnico">Técnico</option>
                    <option value="Cliente">Cliente</option>
                  </select>
                </td>
                <td className="px-3 py-2 text-center">
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Excluir usuário"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
