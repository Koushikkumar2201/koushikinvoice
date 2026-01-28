
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from './store.ts';
import { TRANSLATIONS } from './constants.tsx';
import { formatCurrency, formatDate } from './utils.ts';
import { QuotationStatus, InvoiceStatus, UserRole, Client, Product, Quotation, Invoice } from './types.ts';

// Pages
import Dashboard from './pages/Dashboard.tsx';
import Clients from './pages/Clients.tsx';
import Products from './pages/Products.tsx';
import Quotations from './pages/Quotations.tsx';
import Invoices from './pages/Invoices.tsx';
import Settings from './pages/Settings.tsx';
import Login from './pages/Login.tsx';
import QuotationDetail from './pages/QuotationDetail.tsx';
import QuotationEdit from './pages/QuotationEdit.tsx';
import InvoiceDetail from './pages/InvoiceDetail.tsx';

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { user, settings, logout } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const t = TRANSLATIONS[settings.language];

  const menuItems = [
    { path: '/dashboard', label: t.dashboard, icon: 'fa-chart-pie', allowedRoles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { path: '/client', label: t.clients, icon: 'fa-users', allowedRoles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { path: '/products', label: t.products, icon: 'fa-box', allowedRoles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { path: '/quotations', label: t.quotations, icon: 'fa-file-invoice', allowedRoles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { path: '/invoices', label: t.invoices, icon: 'fa-receipt', allowedRoles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { path: '/settings', label: t.settings, icon: 'fa-cog', allowedRoles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
  ];

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    sessionStorage.clear();
    onClose();
    window.location.href = '#/login';
  };

  const sidebarClasses = `fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 flex flex-col ${
    isOpen ? 'translate-x-0' : '-translate-x-full'
  }`;

  const RoleBadge = () => {
    if (!user) return null;
    const config = {
      [UserRole.SUPER_ADMIN]: { color: 'text-amber-500 border-amber-500/20 bg-amber-500/10', icon: 'fa-crown', label: 'Super Admin' },
      [UserRole.ADMIN]: { color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10', icon: 'fa-user-shield', label: 'Admin' },
      [UserRole.USER]: { color: 'text-slate-400 border-slate-500/20 bg-slate-500/10', icon: 'fa-user', label: 'Staff' },
    }[user.role];

    return (
      <div className={`mx-4 mb-6 px-4 py-2 border rounded-xl ${config.color}`}>
         <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
           <i className={`fa-solid ${config.icon}`}></i> {config.label}
         </span>
      </div>
    );
  };

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={onClose} />}
      <aside className={sidebarClasses}>
        <div className="p-6 pb-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/40">
              <i className="fa-solid fa-bolt text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">UltrakeyHub</h1>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
          <RoleBadge />
          <nav className="space-y-1">
            {menuItems.filter(item => item.allowedRoles.includes(user?.role as UserRole)).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => onClose()}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  location.pathname.startsWith(item.path)
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5 transition-transform group-hover:scale-110`}></i>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 mt-auto border-t border-slate-900 bg-slate-950 flex-shrink-0">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border-2 border-slate-800 shadow-md flex-shrink-0">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} alt="Avatar" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-white leading-tight">{user?.username}</p>
              <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all font-semibold group"
          >
            <i className="fa-solid fa-right-from-bracket w-5 group-hover:-translate-x-1 transition-transform"></i>
            {t.logout}
          </button>
        </div>
      </aside>
    </>
  );
};

const Header: React.FC<{ onOpenSidebar: () => void }> = ({ onOpenSidebar }) => {
  const { user } = useStore();
  const roleStyles = {
    [UserRole.SUPER_ADMIN]: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-500/20',
    [UserRole.ADMIN]: 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:border-indigo-500/20',
    [UserRole.USER]: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
  }[user?.role || UserRole.USER];
  
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200 dark:bg-slate-900/80 dark:border-slate-800 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button onClick={onOpenSidebar} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
          <i className="fa-solid fa-bars text-xl"></i>
        </button>
        {user && (
          <span className={`${roleStyles} text-[10px] font-black px-3 py-1.5 rounded-full border uppercase tracking-widest flex items-center gap-1.5`}>
            <i className={`fa-solid ${user.role === UserRole.SUPER_ADMIN ? 'fa-crown' : user.role === UserRole.ADMIN ? 'fa-user-shield' : 'fa-user'} text-[8px]`}></i>
            {user.role.replace('_', ' ')}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>
        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
        <div className="flex items-center gap-2">
           <span className="hidden sm:inline text-sm font-semibold text-slate-700 dark:text-slate-300">{user?.username}</span>
           <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-sm">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} alt="User" />
           </div>
        </div>
      </div>
    </header>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 dark:text-slate-200">
          {children}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const { user, isFirstLogin, setIsFirstLogin, addDemoData, settings } = useStore();
  const [showRolePrompt, setShowRolePrompt] = useState(false);

  // Apply Dark Mode Class
  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = settings.theme === 'dark' || 
      (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  useEffect(() => {
    if (user && !isFirstLogin) {
      const shown = sessionStorage.getItem('role_prompt_shown');
      if (!shown) {
        setShowRolePrompt(true);
      }
    }
  }, [user, isFirstLogin]);

  const closePrompt = () => {
    setShowRolePrompt(false);
    sessionStorage.setItem('role_prompt_shown', 'true');
  };

  return (
    <HashRouter>
      {isFirstLogin && user && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl max-w-md w-full p-10 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100 dark:shadow-none transform -rotate-6">
              <i className="fa-solid fa-database text-3xl"></i>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Add Demo Data?</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium leading-relaxed">Get started faster with professional sample clients, products, quotations, and invoices.</p>
            <div className="flex flex-col gap-4">
              <button onClick={addDemoData} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 transform hover:-translate-y-1">Add Demo Data</button>
              <button onClick={() => setIsFirstLogin(false)} className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Skip</button>
            </div>
          </div>
        </div>
      )}

      {showRolePrompt && user && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl max-w-md w-full p-10 text-center animate-in zoom-in-95 duration-500">
            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl transform rotate-12 ${
              user.role === UserRole.SUPER_ADMIN ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-500 shadow-amber-100 dark:shadow-none' :
              user.role === UserRole.ADMIN ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 shadow-indigo-100 dark:shadow-none' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 shadow-slate-100 dark:shadow-none'
            }`}>
              <i className={`fa-solid ${user.role === UserRole.SUPER_ADMIN ? 'fa-crown' : user.role === UserRole.ADMIN ? 'fa-user-shield' : 'fa-user'} text-3xl`}></i>
            </div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Access Level: {user.role.replace('_', ' ')}</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium leading-relaxed">
              {user.role === UserRole.SUPER_ADMIN ? 'Full system access including payments and administrative overrides.' :
               user.role === UserRole.ADMIN ? 'Manage business data and general company settings.' :
               'Operating as Staff. View and create documents with restricted deletion rights.'}
            </p>
            <button onClick={closePrompt} className={`w-full py-4 text-white rounded-2xl font-bold text-lg transition-all shadow-xl transform hover:-translate-y-1 ${
                user.role === UserRole.SUPER_ADMIN ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-200' :
                user.role === UserRole.ADMIN ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' : 'bg-slate-800 hover:bg-slate-900 shadow-slate-200'
              }`}>Continue to Dashboard</button>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/client" element={<Layout><Clients /></Layout>} />
        <Route path="/products" element={<Layout><Products /></Layout>} />
        <Route path="/quotations" element={<Layout><Quotations /></Layout>} />
        <Route path="/quotations/new" element={<Layout><QuotationEdit isNew /></Layout>} />
        <Route path="/quotations/:id" element={<Layout><QuotationDetail /></Layout>} />
        <Route path="/quotations/:id/edit" element={<Layout><QuotationEdit /></Layout>} />
        <Route path="/invoices" element={<Layout><Invoices /></Layout>} />
        <Route path="/invoices/:id" element={<Layout><InvoiceDetail /></Layout>} />
        <Route path="/settings" element={user?.role === UserRole.USER ? <Navigate to="/dashboard" replace /> : <Layout><Settings /></Layout>} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
