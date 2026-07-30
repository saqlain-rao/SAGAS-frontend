'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Building2, LayoutDashboard, ClipboardList, FolderKanban, User, DollarSign, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { ThemeProvider } from 'next-themes';

const menuItems = [
  { href: '/architect', label: 'Overview', icon: LayoutDashboard },
  { href: '/architect/requests', label: 'Requests', icon: ClipboardList },
  { href: '/architect/projects', label: 'Projects', icon: FolderKanban },
  { href: '/architect/profile', label: 'Profile', icon: User },
  { href: '/architect/earnings', label: 'Earnings', icon: DollarSign },
];

export default function ArchitectLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login');
      } else if (user.role !== 'architect') {
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'architect') {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-secondary" />
            <div>
              <span className="text-xl font-bold text-primary dark:text-white">BuildNest</span>
              <span className="ml-1 text-xs text-accent font-medium">Architect</span>
            </div>
          </Link>
        </div>

        <div className="p-6 flex-1 space-y-2 overflow-y-auto">
          {menuItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium',
                  isActive 
                    ? 'bg-secondary/10 text-secondary' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-secondary" : "")} />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="p-6 border-t border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate w-32">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={logout} 
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 transition-colors font-medium"
          >
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <Link href="/" className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-secondary" />
            <span className="font-bold">Architect Panel</span>
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-background/50">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
