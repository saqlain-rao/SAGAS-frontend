'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import {
  Building2, Menu, X, Sun, Moon, User, LogOut, Heart,
  Home, Hammer, Map, Palette, Users, ShoppingBag, BookOpen, Truck, Calculator, TrendingUp, PlusCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/properties', label: 'Properties', icon: Home },
  { href: '/construction', label: 'Construction', icon: Hammer },
  { href: '/machinery', label: 'Machinery', icon: Truck },
  { href: '/house-maps', label: 'House Maps', icon: Map },
  { href: '/interior-design', label: 'Interior', icon: Palette },
  { href: '/contractors', label: 'Contractors', icon: Users },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
  { href: '/market-trends', label: 'Trends', icon: TrendingUp },
  { href: '/blog', label: 'Blog', icon: BookOpen },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (pathname.startsWith('/architect')) return null;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 text-white shadow-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-amber-500 p-2 rounded-xl text-white shadow-lg group-hover:scale-105 transition-transform">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight text-white">SAGAS</span>
            <span className="ml-1 text-xs font-semibold text-amber-400 uppercase tracking-widest">services.pk</span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
                pathname.startsWith(href)
                  ? 'text-amber-400 bg-amber-500/15 border border-amber-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/sell-property" className="hidden sm:inline-flex">
            <Button variant="accent" className="font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-900/30 hover:shadow-amber-600/40 transition-all flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              <span>Sell Property</span>
            </Button>
          </Link>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-xl p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-300" />}
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/dashboard/wishlist">
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white hover:bg-slate-800/80"><Heart className="h-4 w-4" /></Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 border border-amber-500/20"><User className="h-4 w-4 mr-1" />{user.name.split(' ')[0]}</Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} className="text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"><LogOut className="h-4 w-4" /></Button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login"><Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">Login</Button></Link>
              <Link href="/register"><Button size="sm" className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700">Sign Up</Button></Link>
            </div>
          )}

          <button className="xl:hidden p-2 text-slate-300 hover:text-white" onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-slate-800 bg-slate-900 p-4 space-y-2">
          <Link href="/sell-property" onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 text-white font-bold shadow-md">
            <PlusCircle className="h-5 w-5" /> Sell Property
          </Link>
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 text-slate-200">
              <Icon className="h-5 w-5 text-amber-400" />{label}
            </Link>
          ))}
          {!user && (
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="flex-1"><Button variant="outline" className="w-full border-slate-700 text-slate-200">Login</Button></Link>
              <Link href="/register" className="flex-1"><Button variant="accent" className="w-full">Sign Up</Button></Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
