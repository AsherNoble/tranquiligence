import { Brain, BarChart3, BookOpen, Home } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'sessions', label: 'Sessions', icon: Brain },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  return (
    <header className="border-b border-[#414868]" style={{ backgroundColor: '#16161e' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <div className="text-[#7aa2f7] text-lg">▲</div>
            <div>
              <h1 className="text-base font-semibold text-[#7dcfff]">
                $ tranquiligence
              </h1>
              <p className="text-xs text-[#565f89]">// mindfulness.for(cynical_nerds)</p>
            </div>
          </div>
          
          <nav className="flex gap-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={currentView === id ? 'default' : 'ghost'}
                onClick={() => onNavigate(id)}
                className="gap-2 text-xs font-mono"
              >
                <Icon className="size-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}