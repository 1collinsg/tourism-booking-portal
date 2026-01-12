import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Clock, Utensils, Shield } from 'lucide-react';
import { ItineraryDay as ItineraryDayType } from '../types';

interface ItineraryDayProps {
  day: ItineraryDayType;
  isToday?: boolean;
}

export function ItineraryDay({ day, isToday = false }: ItineraryDayProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`border rounded-2xl overflow-hidden ${isToday ? 'border-accent ring-1 ring-accent' : 'border-muted'}`}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl font-semibold text-primary">
                Day {day.day_number}
              </span>
              {isToday && (
                <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                  Today
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(day.date).toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
        
        <h4 className="text-xl font-serif font-semibold mt-4 text-foreground">
          {day.title}
        </h4>
        <p className="text-gray-600 mt-2">{day.location}</p>
        
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{day.accommodation}</span>
          </div>
          {day.drive_time && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{day.drive_time} drive</span>
            </div>
          )}
        </div>
      </button>
      
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-muted animate-slide-up">
          <div className="pt-6">
            <p className="text-gray-700 leading-relaxed">{day.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {day.meal_plan && (
                <div className="bg-white p-4 rounded-lg border border-muted">
                  <div className="flex items-center gap-2 mb-2">
                    <Utensils className="w-4 h-4 text-secondary" />
                    <h5 className="font-medium text-foreground">Meal Plan</h5>
                  </div>
                  <p className="text-gray-600">{day.meal_plan}</p>
                </div>
              )}
              
              {day.responsible_party && (
                <div className="bg-white p-4 rounded-lg border border-muted">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <h5 className="font-medium text-foreground">Responsible Party</h5>
                  </div>
                  <p className="text-gray-600">{day.responsible_party}</p>
                </div>
              )}
            </div>
            
            {day.highlights && day.highlights.length > 0 && (
              <div className="mt-6">
                <h5 className="font-medium text-foreground mb-3">Today's Highlights</h5>
                <ul className="space-y-2">
                  {day.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 mt-2 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {day.contingency_notes && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                <h5 className="font-medium text-blue-800 mb-2">Contingency Notes</h5>
                <p className="text-blue-700 text-sm">{day.contingency_notes}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}