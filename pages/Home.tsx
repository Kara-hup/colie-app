import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, DollarSign, ShieldCheck, ArrowRight } from 'lucide-react';
import { MOCK_TRIPS, MOCK_PACKAGES } from '../constants';
import { TripCard } from '../components/TripCard';
import { PackageCard } from '../components/PackageCard';

export const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Cargo plane" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Rentabilisez vos valises. <br/>
              Expédiez moins cher.
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl">
              Connectez-vous avec des voyageurs pour envoyer des colis à l'international plus rapidement et à moindre coût. 
              Gagnez de l'argent en louant votre espace bagage inutilisé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-slate-900 bg-white hover:bg-slate-50 md:text-lg md:px-10 transition-all">
                Commencer
              </Link>
              <Link to="/search" className="inline-flex items-center justify-center px-8 py-3 border border-slate-500 text-base font-medium rounded-lg text-white hover:bg-slate-800 md:text-lg md:px-10 backdrop-blur-sm transition-all">
                Trouver un Voyageur
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
                <DollarSign size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Économisez</h3>
              <p className="text-slate-600">Expédiez à une fraction du coût des transporteurs traditionnels. Les voyageurs gagnent de l'argent pour financer leurs voyages.</p>
            </div>
            <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white mb-4">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Portée Mondiale</h3>
              <p className="text-slate-600">Accédez à des destinations difficiles pour les courriers classiques. Livraison directe entre particuliers.</p>
            </div>
            <div className="p-6 rounded-2xl bg-green-50 border border-green-100">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Sécurisé & Fiable</h3>
              <p className="text-slate-600">Profils vérifiés, paiements sécurisés et bloqués jusqu'à la confirmation de livraison.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Listings */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Prochains Départs</h2>
              <p className="text-slate-600 mt-1">Voyageurs partant bientôt avec de l'espace</p>
            </div>
            <Link to="/search" className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {MOCK_TRIPS.slice(0, 3).map(trip => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>

          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Colis Récents</h2>
              <p className="text-slate-600 mt-1">Objets en attente d'expédition</p>
            </div>
            <Link to="/search" className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PACKAGES.slice(0, 3).map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};