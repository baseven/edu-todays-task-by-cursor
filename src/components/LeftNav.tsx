import { Home, CalendarCheck, User } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'plan', label: 'Plan', icon: CalendarCheck },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function LeftNav() {
  return (
    <nav className="hidden h-screen w-16 flex-col items-center justify-between border-r border-slate-200 bg-white py-4 lg:flex">
      <div className="flex flex-col items-center gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className="flex h-12 w-12 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              aria-label={item.label}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-700">
        K
      </div>
    </nav>
  );
}

