import React, { useState } from 'react';
import { Trip } from '../types';
import { Plane, Calendar, Weight, Phone, MessageCircle } from 'lucide-react';

interface TripCardProps {
  trip: Trip;
}

export const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow p-5 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <img src={trip.userAvatar} alt={trip.userName} className="w-10 h-10 rounded-full bg-slate-100" />
          <div>
            <h4 className="font-semibold text-slate-900 text-sm">{trip.userName}</h4>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Voyageur Vérifié
            </span>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-lg font-bold text-blue-600">{trip.pricePerKg.toLocaleString('fr-FR')} FCFA<span className="text-xs font-normal text-slate-400">/kg</span></span>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between text-slate-800 font-medium mb-4 relative">
          <div className="flex-1">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">De</div>
            <div>{trip.origin}</div>
          </div>
          <div className="px-4 flex flex-col items-center justify-center">
            <Plane size={16} className="text-slate-300 transform rotate-90" />
            <div className="w-12 h-px bg-slate-200 my-1"></div>
          </div>
          <div className="flex-1 text-right">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">À</div>
            <div>{trip.destination}</div>
          </div>
        </div>

        <div className="flex gap-4 mt-4 pt-4 border-t border-slate-50">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Calendar size={14} className="text-slate-400" />
            <span>{new Date(trip.date).toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Weight size={14} className="text-slate-400" />
            <span>{trip.availableWeight}kg dispo</span>
          </div>
        </div>
      </div>
      
      {!showContact ? (
        <button 
          onClick={() => setShowContact(true)}
          className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-blue-600 font-medium py-2 rounded-lg text-sm transition-colors border border-slate-200 hover:border-blue-200"
        >
          Contacter
        </button>
      ) : (
        <div className="w-full mt-4 grid grid-cols-2 gap-2 animate-in fade-in zoom-in duration-200">
          <a 
            href={`tel:${trip.userPhone}`}
            className="flex items-center justify-center gap-2 bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            <Phone size={14} />
            Appeler
          </a>
          <a 
            href={`https://wa.me/${trip.userPhone?.replace(/\s+/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};