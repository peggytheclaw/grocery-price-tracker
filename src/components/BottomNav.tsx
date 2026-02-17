import { NavLink } from 'react-router-dom';
import { Home, Search, Camera, History, ShoppingCart } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/scan', label: 'Scan', icon: Camera, featured: true },
  { to: '/history', label: 'History', icon: History },
  { to: '/list', label: 'Lists', icon: ShoppingCart },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 bottom-nav-safe max-w-md mx-auto">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ to, label, icon: Icon, featured }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              featured
                ? `flex flex-col items-center justify-center w-14 h-14 rounded-full -mt-6
                   ${isActive
                     ? 'bg-primary-700 shadow-lg shadow-primary-200'
                     : 'bg-primary-600 shadow-md shadow-primary-200'
                   } text-white transition-all duration-150 active:scale-95`
                : `flex flex-col items-center gap-0.5 px-3 py-1 min-w-[44px] min-h-[44px] justify-center
                   ${isActive ? 'text-primary-600' : 'text-gray-400'} transition-colors duration-150`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={featured ? 22 : 20}
                  strokeWidth={featured ? 2.5 : isActive ? 2.5 : 2}
                />
                {!featured && (
                  <span className={`text-[10px] font-medium ${isActive ? 'text-primary-600' : 'text-gray-400'}`}>
                    {label}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
