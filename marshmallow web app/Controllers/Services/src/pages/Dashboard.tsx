import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Calendar, Users, MapPin, Download } from 'lucide-react';
import { ConsultantCard } from '../components/ConsultantCard';
import { ItineraryDay } from '../components/ItineraryDay';
import { BookingStatus } from '../components/BookingStatus';
import { PaymentOverview } from '../components/PaymentOverview';
import { api } from '../utils/api';
import { TripDetail } from '../types';

export function Dashboard() {
  const { data: tripData, isLoading } = useQuery<TripDetail>({
    queryKey: ['trip'],
    queryFn: () => api.getTrip()
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your trip details...</p>
        </div>
      </div>
    );
  }

  if (!tripData) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-serif font-semibold text-gray-900">
          No trip found
        </h2>
        <p className="mt-2 text-gray-600">
          Please contact your travel consultant for assistance.
        </p>
      </div>
    );
  }

  const { trip, consultant, bookings } = tripData;
  const duration = Math.ceil(
    (new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) / 
    (1000 * 3600 * 24)
  ) + 1;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
        <h1 className="text-4xl font-serif font-semibold text-foreground">
          Welcome back
        </h1>
        <p className="text-gray-600 mt-2">
          Your {trip.title} adventure begins {new Date(trip.start_date).toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
          })}
        </p>
      </div>

      {/* Consultant Card */}
      {consultant && <ConsultantCard consultant={consultant} />}

      {/* Trip Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-muted">
          <Calendar className="w-8 h-8 text-primary mb-3" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Duration</h3>
          <p className="text-2xl font-semibold mt-2">{duration} days</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-muted">
          <Users className="w-8 h-8 text-secondary mb-3" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Travelers</h3>
          <p className="text-2xl font-semibold mt-2">{trip.travelers_count}</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-muted">
          <MapPin className="w-8 h-8 text-accent mb-3" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Status</h3>
          <p className="text-2xl font-semibold mt-2 capitalize">{trip.status}</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-muted">
          <Download className="w-8 h-8 text-gray-600 mb-3" />
          <h3 className="font-serif text-lg font-semibold text-foreground">Documents</h3>
          <p className="text-2xl font-semibold mt-2">Ready</p>
        </div>
      </div>

      {/* Why This Works Section */}
      {trip.why_this_works && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">
            Why This Itinerary Works for You
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {trip.why_this_works}
          </p>
        </div>
      )}

      {/* Itinerary Preview */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif font-semibold text-foreground">
            Your Itinerary
          </h2>
          <button className="text-primary hover:text-primary/80 font-medium">
            View Full Itinerary →
          </button>
        </div>
        <div className="space-y-4">
          {/* Sample days - in production, map through itinerary data */}
          <ItineraryDay 
            day={{
              id: '1',
              day_number: 1,
              date: trip.start_date,
              title: 'Arrival in Nairobi',
              location: 'Nairobi, Kenya',
              description: 'Arrive at Jomo Kenyatta International Airport...',
              accommodation: 'Nairobi Serena Hotel',
              meal_plan: 'Dinner included',
              highlights: ['Airport meet & greet', 'Hotel transfer', 'Briefing session']
            }}
            isToday={true}
          />
        </div>
      </div>

      {/* Booking Status */}
      <BookingStatus bookings={bookings} />

      {/* Payments Overview */}
      <PaymentOverview tripId={trip.id} />
    </div>
  );
}