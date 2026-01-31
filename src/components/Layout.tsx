import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { LayoutDashboard, PlusCircle } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <nav className="border-b bg-card text-card-foreground">
        <div className="container mx-auto max-w-4xl px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
             <i className="fi fi-sr-auto-sync text-primary text-2xl"></i>
             <span className="text-primary">InternSync</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                location.pathname === "/" ? "text-primary" : "text-muted-foreground"
              )}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link
              to="/add"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                location.pathname === "/add" ? "text-primary" : "text-muted-foreground"
              )}
            >
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Add Entry</span>
            </Link>
          </div>
        </div>
      </nav>
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
