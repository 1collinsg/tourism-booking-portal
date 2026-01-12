using Supabase;
using MarshmallowTours.Server.Models;

namespace MarshmallowTours.Server.Services;

public interface ITripService
{
    Task<List<TripOverview>> GetClientTripsAsync(string clientId);
    Task<TripDetail> GetTripDetailsAsync(string tripId, string clientId);
    Task<List<ItineraryDay>> GetTripItineraryAsync(string tripId, string clientId);
    Task<List<Payment>> GetTripPaymentsAsync(string tripId, string clientId);
}

public class TripService : ITripService
{
    private readonly Client _supabase;

    public TripService(Client supabase)
    {
        _supabase = supabase;
    }

    public async Task<List<TripOverview>> GetClientTripsAsync(string clientId)
    {
        var response = await _supabase
            .From<Trip>()
            .Select("id, title, start_date, end_date, travelers_count, status")
            .Where(t => t.ClientId == Guid.Parse(clientId))
            .Get();

        return response.Models.Select(t => new TripOverview
        {
            Id = t.Id,
            Title = t.Title,
            StartDate = t.StartDate,
            EndDate = t.EndDate,
            TravelersCount = t.TravelersCount,
            Status = t.Status,
            Duration = (t.EndDate - t.StartDate).Days + 1
        }).ToList();
    }

    public async Task<TripDetail> GetTripDetailsAsync(string tripId, string clientId)
    {
        var tripResponse = await _supabase
            .From<Trip>()
            .Select("*, consultants(*)")
            .Where(t => t.Id == Guid.Parse(tripId) && t.ClientId == Guid.Parse(clientId))
            .Single();

        if (tripResponse == null)
            return null;

        var bookingsResponse = await _supabase
            .From<Booking>()
            .Select("*")
            .Where(b => b.TripId == Guid.Parse(tripId))
            .Get();

        return new TripDetail
        {
            Trip = tripResponse,
            Bookings = bookingsResponse.Models,
            Consultant = tripResponse.Consultant
        };
    }

    // Additional methods for itinerary, payments, etc.
}