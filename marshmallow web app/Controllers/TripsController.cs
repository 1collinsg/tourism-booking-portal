using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MarshmallowTours.Server.Models;
using MarshmallowTours.Server.Services;

namespace MarshmallowTours.Server.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class TripsController : ControllerBase
{
    private readonly ITripService _tripService;

    public TripsController(ITripService tripService)
    {
        _tripService = tripService;
    }

    [HttpGet]
    public async Task<ActionResult<List<TripOverview>>> GetTrips()
    {
        var clientId = User.FindFirst("sub")?.Value;
        if (string.IsNullOrEmpty(clientId))
            return Unauthorized();

        return await _tripService.GetClientTripsAsync(clientId);
    }

    [HttpGet("{tripId}")]
    public async Task<ActionResult<TripDetail>> GetTripDetails(string tripId)
    {
        var clientId = User.FindFirst("sub")?.Value;
        if (string.IsNullOrEmpty(clientId))
            return Unauthorized();

        return await _tripService.GetTripDetailsAsync(tripId, clientId);
    }

    [HttpGet("{tripId}/itinerary")]
    public async Task<ActionResult<List<ItineraryDay>>> GetItinerary(string tripId)
    {
        var clientId = User.FindFirst("sub")?.Value;
        if (string.IsNullOrEmpty(clientId))
            return Unauthorized();

        return await _tripService.GetTripItineraryAsync(tripId, clientId);
    }

    [HttpGet("{tripId}/payments")]
    public async Task<ActionResult<List<Payment>>> GetPayments(string tripId)
    {
        var clientId = User.FindFirst("sub")?.Value;
        if (string.IsNullOrEmpty(clientId))
            return Unauthorized();

        return await _tripService.GetTripPaymentsAsync(tripId, clientId);
    }
}