import React from 'react';
import { Home, Users, FileText, Settings, User, LogOut, Menu } from 'lucide-react';

const Sidebar = ({ currentUser, currentPage, setCurrentPage, sidebarCollapsed, setSidebarCollapsed, onLogout }) => {
  const menuItems = currentUser.role === 'admin' ? [
    { icon: Home, label: 'Dashboard', page: 'dashboard' },
    { icon: Users, label: 'Kelola Reporter', page: 'users' },
    { icon: FileText, label: 'Kelola Berita', page: 'news' },
    { icon: Settings, label: 'Pengaturan', page: 'settings' },
  ] : [
    { icon: Home, label: 'Dashboard', page: 'dashboard' },
    { icon: FileText, label: 'Berita Saya', page: 'news' },
    { icon: User, label: 'Profil', page: 'profile' },
  ];

  return (
    <div className={`bg-blue-600 text-white h-screen transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'} flex flex-col`}>
      <div className="p-4">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-xl font-bold">NewsApp</h1>
              <p className="text-blue-200 text-sm capitalize">Dashboard {currentUser.role}</p>
            </div>
          )}
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-white hover:bg-blue-700 p-1 rounded"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <nav className="mt-8 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.page}
            onClick={() => setCurrentPage(item.page)}
            className={`w-full flex items-center px-4 py-3 hover:bg-blue-700 transition-colors ${
              currentPage === item.page ? 'bg-blue-700 border-r-4 border-white' : ''
            }`}
          >
            <item.icon size={20} />
            {!sidebarCollapsed && <span className="ml-3">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4">
        <button
          onClick={onLogout}
          className="w-full flex items-center px-4 py-3 hover:bg-red-600 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          {!sidebarCollapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
