import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, UserRole } from '../types';
import { Plane, Package, Phone } from 'lucide-react';

interface SignupProps {
  onLogin: (user: User) => void;
}

export const Signup: React.FC<SignupProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.TRAVELER);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulation de création d'utilisateur
    // Dans une vraie app, cela ferait un appel API
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: name || 'Nouvel Utilisateur',
      email: email,
      phoneNumber: phone,
      role: role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=random&color=fff`
    };
    
    onLogin(newUser);
    navigate('/dashboard');
  };

  const handleSocialSignup = (provider: 'google' | 'facebook') => {
    // Simulate social signup using selected role
    const newUser: User = {
      id: `u-${provider}-${Date.now()}`,
      name: provider === 'google' ? 'Nouvel Utilisateur Google' : 'Nouvel Utilisateur Facebook',
      email: `new@${provider}.com`,
      phoneNumber: '',
      role: role,
      avatar: `https://ui-avatars.com/api/?name=${provider === 'google' ? 'G' : 'F'}&background=random&color=fff`
    };
    onLogin(newUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          Créer un compte
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Déjà inscrit ? <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">Se connecter</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Sélection du Rôle */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Je souhaite principalement</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRole(UserRole.TRAVELER)}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                    role === UserRole.TRAVELER 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <Plane className="mb-2" size={20} />
                  <span className="font-semibold text-sm">Voyager</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole(UserRole.SHIPPER)}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                    role === UserRole.SHIPPER 
                    ? 'border-orange-500 bg-orange-50 text-orange-700' 
                    : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <Package className="mb-2" size={20} />
                  <span className="font-semibold text-sm">Expédier</span>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">Nom complet</label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Adresse email</label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Numéro de téléphone</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+33 6 12 34 56 78"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">Mot de passe</label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
              >
                Créer mon compte
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Ou s'inscrire avec</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleSocialSignup('google')}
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
                onClick={() => handleSocialSignup('facebook')}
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