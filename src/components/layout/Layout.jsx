import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="w-full border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} InsLingo — State Farm Track (GDSC). All rights reserved.
      </footer>
    </div>
  );
}
