import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-[#4A403A]/10 backdrop-blur-md border-b border-[#4A403A]/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-[#4A403A] tracking-wider">
            UNLABELED
          </Link>
          
          <div className="flex gap-8">
            <Link 
              to="/" 
              className={`text-[#4A403A]/80 hover:text-[#4A403A] transition-colors ${
                isActive('/') ? 'text-[#4A403A]' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/moods" 
              className={`text-[#4A403A]/80 hover:text-[#4A403A] transition-colors ${
                isActive('/moods') ? 'text-[#4A403A]' : ''
              }`}
            >
              Moods
            </Link>
            <Link 
              to="/why-mood" 
              className={`text-[#4A403A]/80 hover:text-[#4A403A] transition-colors ${
                isActive('/why-mood') ? 'text-[#4A403A]' : ''
              }`}
            >
              Why Mood
            </Link>
            <Link 
              to="/about" 
              className={`text-[#4A403A]/80 hover:text-[#4A403A] transition-colors ${
                isActive('/about') ? 'text-[#4A403A]' : ''
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}