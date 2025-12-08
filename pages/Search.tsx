import React, { useState } from 'react';
import { Search as SearchIcon, MapPin, Filter } from 'lucide-react';
import { MOCK_TRIPS, MOCK_PACKAGES } from '../constants';
import { TripCard } from '../components/TripCard';
import { PackageCard } from '../components/PackageCard';

export const Search: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'trips' | 'packages'>('trips');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  // Simple client-side filtering
  const filteredTrips = MOCK_TRIPS.filter(trip => 
    trip.origin.toLowerCase().includes(origin.toLowerCase()) &&
    trip.destination.toLowerCase().includes(destination.toLowerCase())
  );

  const filteredPackages = MOCK_PACKAGES.filter(pkg => 
    pkg.origin.toLowerCase().includes(origin.toLowerCase()) &&
    pkg.destination.toLowerCase().includes(destination.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex gap-4 mb-6 border-b border-slate-100 pb-4">
            <button 
              onClick={() => setActiveTab('trips')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'trips' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Trouver Voyageurs
            </button>
            <button 
              onClick={() => setActiveTab('packages')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'packages' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              Trouver Colis
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="De (ex: Paris)"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
              />
            </div>
            
            <div className="md:col-span-5 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Vers (ex: Casablanca)"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <button className="md:col-span-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
              <SearchIcon size={18} />
              Rechercher
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            {activeTab === 'trips' ? `${filteredTrips.length} Voyageurs trouvés` : `${filteredPackages.length} Colis trouvés`}
          </h2>
          <button className="flex items-center gap-2 text-slate-600 font-medium bg-white px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">
            <Filter size={16} /> Filtres
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'trips' ? (
            filteredTrips.length > 0 ? (
              filteredTrips.map(trip => <TripCard key={trip.id} trip={trip} />)
            ) : (
              <div className="col-span-full text-center py-12 text-slate-500">
                Aucun trajet trouvé pour cet itinéraire.
              </div>
            )
          ) : (
             filteredPackages.length > 0 ? (
              filteredPackages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)
            ) : (
              <div className="col-span-full text-center py-12 text-slate-500">
                Aucun colis trouvé pour cet itinéraire.
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
};