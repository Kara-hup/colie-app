import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Trip, Package, UserRole } from '../types';
import { MOCK_TRIPS, MOCK_PACKAGES } from '../constants';
import { PlusCircle, Package as PackageIcon, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TripCard } from '../components/TripCard';
import { PackageCard } from '../components/PackageCard';

interface DashboardProps {
  user: User;
}

const data = [
  { name: 'Jan', saved: 40 },
  { name: 'Fév', saved: 30 },
  { name: 'Mar', saved: 20 },
  { name: 'Avr', saved: 27 },
  { name: 'Mai', saved: 18 },
  { name: 'Juin', saved: 23 },
  { name: 'Juil', saved: 34 },
];

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  // Filter mock data for the current user view
  // In a real app, this would be an API call based on user ID
  const myTrips = MOCK_TRIPS; 
  const myPackages = MOCK_PACKAGES;

  const roleText = user.role === UserRole.TRAVELER ? 'voyageur' : 'expéditeur';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bon retour, {user.name}</h1>
          <p className="text-slate-500">Gérez vos activités de {roleText}</p>
        </div>
        <Link 
          to="/create" 
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          <PlusCircle size={18} />
          {user.role === UserRole.TRAVELER ? 'Ajouter un Trajet' : 'Créer une Annonce'}
        </Link>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Aperçu des Gains</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} prefix="€" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="saved" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium opacity-90">Gains Totaux</h3>
              <span className="bg-white/20 p-2 rounded-lg"><PackageIcon size={20} /></span>
            </div>
            <div className="text-3xl font-bold mb-1">1 240,00 €</div>
            <div className="text-sm opacity-80">+12% depuis le mois dernier</div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-slate-600">Annonces Actives</h3>
              <span className="bg-orange-100 text-orange-600 p-2 rounded-lg"><Plane size={20} /></span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">3</div>
            <div className="text-sm text-slate-500">2 Trajets, 1 Colis</div>
          </div>
        </div>
      </div>

      {/* Active Listings */}
      <div>
        <div className="border-b border-slate-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button className="border-blue-500 text-blue-600 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
              {user.role === UserRole.TRAVELER ? 'Mes Trajets Actifs' : 'Mes Colis Actifs'}
            </button>
            <button className="border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
              Historique
            </button>
          </nav>
        </div>

        {user.role === UserRole.TRAVELER ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myTrips.map(trip => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myPackages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};