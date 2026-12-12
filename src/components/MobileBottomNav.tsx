import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-6 sm:right-7.5 bg-white/95 backdrop-blur-md text-[#777777] border-t border-neutral-200 z-40 sm:hidden">
      <div className="grid grid-cols-2 items-center h-14">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center h-full relative transition ${
            location.pathname === '/' ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </Link>

        {/* Collections */}
        <Link
          to="/watches"
          className={`flex flex-col items-center justify-center h-full relative transition ${
            location.pathname.startsWith('/watches') || location.pathname.startsWith('/products') ? 'text-[#111111] font-semibold' : 'text-[#777777] hover:text-[#111111]'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span className="text-[10px] mt-1 font-medium">Watches</span>
        </Link>
      </div>
    </nav>
  );
};
