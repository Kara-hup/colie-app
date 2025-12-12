import React, { useState } from 'react';
import { Package } from '../types';
import { Package as Box, Calendar, Weight, MapPin, Phone, MessageCircle } from 'lucide-react';

interface PackageCardProps {
  pkg: Package;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow p-5 flex flex-col h-full">
      <div className="flex gap-4 mb-4">
        <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
          <img src={pkg.image} alt="Package" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-medium text-slate-900 line-clamp-1">{pkg.description}</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
               {pkg.reward.toLocaleString('fr-FR')} FCFA
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 space-y-1">
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              <span className="truncate">{pkg.origin} → {pkg.destination}</span>
            </div>
            <div className="flex items-center gap-1">
              <Weight size={12} />
              <span>{pkg.weight}kg</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>Avant le {new Date(pkg.deadline).toLocaleDateString('fr-FR')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto pt-3 border-t border-slate-50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <img src={pkg.userAvatar} alt={pkg.userName} className="w-6 h-6 rounded-full" />
            <span className="text-xs text-slate-600">{pkg.userName}</span>
          </div>
        </div>
        

        {!showContact ? (
          <button 
            onClick={() => setShowContact(true)}
            className="w-full text-xs font-medium text-blue-600 hover:text-blue-700 border border-blue-100 rounded-md py-1.5 hover:bg-blue-50 transition-colors"
          >
            Contacter l'expéditeur
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-2 animate-in fade-in zoom-in duration-200">
            <a 
              href={`tel:${pkg.userPhone}`}
              className="flex items-center justify-center gap-1 bg-slate-900 text-white py-1.5 rounded-md text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              <Phone size={12} />
              Appeler
            </a>
            <a 
              href={`https://wa.me/${pkg.userPhone?.replace(/\s+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1 bg-green-500 text-white py-1.5 rounded-md text-xs font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={12} />
              WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
};