import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import {
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Circle,
  ClipboardList,
  CreditCard,
  LogOut,
  Package,
  ReceiptText,
  ShoppingBag,
  Users,
} from 'lucide-react';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: BarChart3 },
  { path: '/orders', label: 'Orders', icon: ClipboardList },
  { path: '/products', label: 'Products', icon: Package },
  { path: '/customers', label: 'Customers', icon: Users },
  { path: '/inventory', label: 'Inventory', icon: Boxes },
  { path: '/payments', label: 'Payments', icon: CreditCard },
  { path: '/invoices', label: 'Invoices', icon: ReceiptText },
  { path: '/analytics', label: 'Analytics', icon: ShoppingBag },
  { path: '/settings', label: 'Settings', icon: Circle },
];

function WaveLogo() {
  return (
    <div className="grid h-10 w-10 place-items-center rounded-full">
      <svg viewBox="0 0 36 36" className="h-9 w-9 text-black" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <path
            key={index}
            d={`M5 ${8 + index * 3.7} C11 ${3.8 + index * 3.7}, 17 ${12 + index * 3.7}, 23 ${7.8 + index * 3.7} S31 ${6.2 + index * 3.7}, 33 ${10.2 + index * 3.7}`}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}

export function DashboardLayout() {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7fbff] text-[#0c0d10]">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_82%_9%,rgba(28,87,255,0.95)_0,rgba(23,108,255,0.82)_17%,rgba(255,255,255,0)_44%),radial-gradient(circle_at_4%_77%,rgba(15,132,255,0.88)_0,rgba(0,96,255,0.76)_20%,rgba(255,255,255,0)_47%),linear-gradient(142deg,#ffffff_0%,#eef7ff_33%,#ffffff_72%)]" />

      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen p-6 transition-[width] duration-300 md:block ${
          sidebarCollapsed ? 'w-[116px]' : 'w-[280px]'
        }`}
      >
        <div
          className={`flex h-full flex-col rounded-[34px] bg-white/88 py-5 shadow-[0_28px_80px_rgba(37,99,235,0.22)] backdrop-blur-xl transition-all duration-300 ${
            sidebarCollapsed ? 'items-center px-0' : 'items-stretch px-4'
          }`}
        >
          <div className={`flex items-center ${sidebarCollapsed ? 'justify-center gap-1' : 'justify-between'}`}>
            <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Dashboard home">
              <WaveLogo />
              {!sidebarCollapsed && <span className="truncate text-lg font-semibold">Admin</span>}
            </Link>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((value) => !value)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-[14px] text-black hover:bg-[#f1f4f8]"
            >
              {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          </div>

          <nav className={`mt-12 flex flex-1 flex-col gap-3 ${sidebarCollapsed ? 'items-center' : 'items-stretch'}`}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-label={item.label}
                  title={item.label}
                  className={`flex h-11 items-center rounded-[16px] transition ${
                    isActive
                      ? 'bg-[#2f3032] text-white shadow-[0_12px_28px_rgba(13,15,20,0.22)]'
                      : 'text-[#17191d] hover:bg-[#f1f4f8]'
                  } ${sidebarCollapsed ? 'w-11 justify-center' : 'w-full justify-start gap-3 px-4'}`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {!sidebarCollapsed && <span className="truncate text-sm font-semibold">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          <button
            aria-label="Log out"
            title="Log out"
            className={`flex h-11 items-center rounded-[16px] text-[#17191d] hover:bg-[#f1f4f8] ${
              sidebarCollapsed ? 'w-11 justify-center' : 'w-full justify-start gap-3 px-4'
            }`}
          >
            <LogOut size={18} strokeWidth={1.8} />
            {!sidebarCollapsed && <span className="truncate text-sm font-semibold">Log out</span>}
          </button>
        </div>
      </aside>

      <main
        className={`min-h-screen w-full px-4 py-5 transition-[padding] duration-300 md:pr-8 md:py-7 ${
          sidebarCollapsed ? 'md:pl-[134px]' : 'md:pl-[298px]'
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}
