import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { Consultant } from '../types';

interface ConsultantCardProps {
  consultant: Consultant;
}

export function ConsultantCard({ consultant }: ConsultantCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-muted animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-muted">
            {consultant.photo_url ? (
              <img 
                src={consultant.photo_url} 
                alt={consultant.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-2xl font-serif">
                {consultant.name.charAt(0)}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-serif font-semibold text-foreground">
                {consultant.name}
              </h3>
              <p className="text-secondary font-medium mt-1">{consultant.title}</p>
            </div>
            <a
              href={`https://wa.me/${consultant.whatsapp}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
          
          <p className="text-gray-600 mt-3 leading-relaxed">{consultant.bio}</p>
          
          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-muted">
            <a 
              href={`tel:${consultant.phone}`}
              className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              {consultant.phone}
            </a>
            <a 
              href={`mailto:${consultant.email}`}
              className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              {consultant.email}
            </a>
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-muted">
        <p className="text-foreground font-serif italic">
          "Your trip is personally managed by {consultant.name}"
        </p>
      </div>
    </div>
  );
}