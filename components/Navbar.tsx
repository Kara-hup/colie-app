import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, Package, User as UserIcon, LogOut, PlusCircle } from 'lucide-react';
import { User, UserRole } from '../types';
import { APP_NAME } from '../constants';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50';

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Plane size={20} className="transform -rotate-45" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">{APP_NAME}</span>
            </Link>
            
            {user && (
              <div className="hidden sm:ml-6 sm:flex sm:space-x-4 items-center">
                <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/dashboard')}`}>
                  Tableau de bord
                </Link>
                <Link to="/search" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/search')}`}>
                  Rechercher
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link 
                  to="/create" 
                  className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md"
                >
                  <PlusCircle size={16} />
                  <span>{user.role === UserRole.TRAVELER ? 'Ajouter Trajet' : 'Envoyer Colis'}</span>
                </Link>
                
                <div className="flex items-center gap-3 ml-2 border-l pl-4 border-slate-200">
                  <span className="text-sm font-medium text-slate-700 hidden sm:block">{user.name}</span>
                  <img src={user.avatar} alt="Profil" className="h-8 w-8 rounded-full ring-2 ring-white shadow-sm" />
                  <button 
                    onClick={onLogout}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                    title="Se déconnecter"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium">
                  Connexion
                </Link>
                <Link to="/signup" className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};