import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { useNavigate } from 'react-router-dom';
import { Plane, Package, Calendar, Weight, DollarSign, ArrowRight, Banknote } from 'lucide-react';

interface CreateListingProps {
  user: User;
}

export const CreateListing: React.FC<CreateListingProps> = ({ user }) => {
  const navigate = useNavigate();
  // Nous pouvons définir le type par défaut en fonction du rôle de l'utilisateur, tout en autorisant la modification.
  const [type, setType] = useState<'trip' | 'package'>(user.role === UserRole.TRAVELER ? 'trip' : 'package');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // La logique à sauvegarder se trouverait ici.
    alert("Annonce créée avec succès ! (Simulation)");
    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">Créer une nouvelle annonce</h1>
          <p className="text-slate-500 mt-1">Partagez vos plans de voyage ou expédiez un objet</p>
        </div>

        <div className="p-8">
          {/* Type Basculer */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setType('trip')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                type === 'trip' 
                ? 'border-blue-600 bg-blue-50 text-blue-700' 
                : 'border-slate-200 hover:border-slate-300 text-slate-600'
              }`}
            >
              <Plane className="mb-2" size={24} />
              <span className="font-bold">Je Voyage</span>
              <span className="text-xs mt-1 opacity-75">J'ai de l'espace libre</span>
            </button>

            <button
              onClick={() => setType('package')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                type === 'package' 
                ? 'border-orange-500 bg-orange-50 text-orange-700' 
                : 'border-slate-200 hover:border-slate-300 text-slate-600'
              }`}
            >
              <Package className="mb-2" size={24} />
              <span className="font-bold">J'expédie</span>
              <span className="text-xs mt-1 opacity-75">Je veux envoyer un objet</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ville de départ</label>
                <input required type="text" placeholder="ex: Paris" className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ville d'arrivée</label>
                <input required type="text" placeholder="ex: Londres" className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                  <Calendar size={14} /> Date
                </label>
                <input required type="date" className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                  <Weight size={14} /> Poids (kg)
                </label>
                <input required type="number" min="0.1" step="0.1" placeholder="5.0" className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                  <Banknote size={14} /> {type === 'trip' ? 'Prix/Kg (FCFA)' : 'Récompense (FCFA)'}
                </label>
                <input required type="number" min="1" placeholder={type === 'trip' ? '10' : '50'} className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description / Notes</label>
              <textarea 
                rows={4} 
                className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                placeholder={type === 'trip' ? "Je suis flexible sur les dates. Je peux transporter de l'électronique." : "Carton contenant des livres et vêtements. Fragile."}
              ></textarea>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full flex justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-[1.01]">
                {type === 'trip' ? 'Publier le Trajet' : 'Publier l\'Annonce'}
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};