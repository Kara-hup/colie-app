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
              <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                Google
              </button>
              <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};