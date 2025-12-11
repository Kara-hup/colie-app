import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = (role: UserRole) => {
    // Simulate login
    const mockUser: User = {
      id: role === UserRole.TRAVELER ? 'u2' : 'u5',
      name: role === UserRole.TRAVELER ? 'Sarah Miller' : 'Ahmed Kamal',
      email: 'test@example.com',
      phoneNumber: role === UserRole.TRAVELER ? '+33 6 12 34 56 78' : '+212 6 12 34 56 78',
      role: role,
      avatar: role === UserRole.TRAVELER ? 'https://picsum.photos/seed/sarah/100/100' : 'https://picsum.photos/seed/ahmed/100/100'
    };
    onLogin(mockUser);
    navigate('/dashboard');
  };

  const handleSocialLogin = (provider: 'google' | 'facebook') => {
    // Simulate social login
    const mockUser: User = {
      id: `u-${provider}-${Date.now()}`,
      name: provider === 'google' ? 'Utilisateur Google' : 'Utilisateur Facebook',
      email: `user@${provider}.com`,
      phoneNumber: '+33 6 00 00 00 00',
      role: UserRole.TRAVELER, // Default role for login simulation
      avatar: `https://ui-avatars.com/api/?name=${provider === 'google' ? 'G' : 'F'}&background=random&color=fff`
    };
    onLogin(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Connectez-vous à votre compte
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Ou <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-500">créer un nouveau compte</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <div className="text-center text-sm text-slate-500 mb-4">
              Sélectionnez un profil pour simuler la connexion :
            </div>
            
            <button
              onClick={() => handleLogin(UserRole.TRAVELER)}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Connexion Voyageur (Sarah)
            </button>

            <button
              onClick={() => handleLogin(UserRole.SHIPPER)}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Connexion Expéditeur (Ahmed)
            </button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou continuer avec</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleSocialLogin('google')}
                className="w-full inline-flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <svg className="h-5 w-5 mr-2" aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M12.0003 20.45c4.652 0 8.086-3.235 8.086-8.237 0-.769-.08-1.428-.204-2.006H12.0003v3.746h4.634c-.212 1.348-.962 2.496-2.126 3.25v2.548h3.315c1.996-1.837 3.145-4.542 3.145-7.794 0-.825-.098-1.554-.233-2.222h-8.736v4.444h4.74c-.39 2.375-2.227 4.056-4.74 4.056-2.83 0-5.188-2.16-5.856-4.966h-3.41v2.656c1.696 3.36 5.16 5.672 9.07 5.672z" fill="#4285F4"/>
                  <path d="M5.8553 14.414c-.332-.996-.522-2.066-.522-3.174 0-1.108.19-2.178.522-3.174V5.41h-3.41C1.0453 8.16 0.2503 11.232 0.2503 14.414c0 3.18 0.795 6.254 2.195 9.004l3.41-2.654z" fill="#FBBC05"/>
                  <path d="M12.0003 4.75c2.373 0 4.252.923 5.626 2.09l3.238-3.238C18.8823 1.638 15.6803 0.25 12.0003 0.25 8.0903 0.25 4.6263 2.562 2.9303 5.922l3.41 2.656c.668-2.806 3.026-4.966 5.856-4.966z" fill="#EA4335"/>
                </svg>
                Google
              </button>
              
              <button 
                onClick={() => handleSocialLogin('facebook')}
                className="w-full inline-flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <svg className="h-5 w-5 mr-2 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};