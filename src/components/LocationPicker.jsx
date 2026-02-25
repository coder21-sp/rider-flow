import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { mockLocations } from "../data/mockData";
import { MapPin, Navigation2, ChevronRight } from "lucide-react";
import React from "react";

const LocationPicker = () => {
  const navigate = useNavigate();
  const { setLocations } = useBooking();

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropoffSuggestions, setShowDropoffSuggestions] = useState(false);

  const pickupSuggestions = useMemo(() => {
    if (!pickup) return [];
    return mockLocations.filter((loc) =>
      loc.toLowerCase().includes(pickup.toLowerCase()),
    );
  }, [pickup]);

  const dropoffSuggestions = useMemo(() => {
    if (!dropoff) return [];
    return mockLocations.filter((loc) =>
      loc.toLowerCase().includes(dropoff.toLowerCase()),
    );
  }, [dropoff]);

  const handleSwapLocations = () => {
    const temp = pickup;
    setPickup(dropoff);
    setDropoff(temp);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!pickup || !dropoff) {
      alert("Please enter both pickup and dropoff locations");
      return;
    }

    if (pickup === dropoff) {
      alert("Pickup and dropoff locations must be different");
      return;
    }

    setLocations(pickup, dropoff);
    navigate("/vehicles");
  };

  return (
    <div className="min-h-screen map-background flex flex-col">
      {/* Header with Branding */}
      <div className="px-6 py-6 flex items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">RiderFlow</h1>
          <p className="text-sm text-slate-600 mt-1 font-semibold">Plan your journey</p>
        </div>
      </div>

      {/* Map Area (Simulated) with Premium Icon */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-primary rounded-3xl mb-7 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <Navigation2 className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Where to?</h2>
          <p className="text-slate-600 text-lg font-semibold">Tell us your destination</p>
        </div>
      </div>

      {/* Bottom Sheet - Location Input Form */}
      <div className="w-full flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bottom-sheet animate-slide-up w-full max-w-2xl mx-4"
        >
          {/* Pickup Location Input */}
          <div className="mb-5 relative">
            <div className="flex items-center gap-3">
              <div className="location-dot location-dot-pickup"></div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  onFocus={() => setShowPickupSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowPickupSuggestions(false), 200)
                  }
                  placeholder="Where are you?"
                  className="input-uber"
                  required
                  aria-label="Pickup location"
                />

                {/* Pickup Suggestions */}
                {showPickupSuggestions && pickupSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full suggestions-dropdown">
                    {pickupSuggestions.map((location, index) => (
                      <div
                        key={index}
                        onMouseDown={() => {
                          setPickup(location);
                          setShowPickupSuggestions(false);
                        }}
                        className="suggestion-item w-full text-left flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                          <span className="text-sm text-slate-700">
                            {location}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Swap Button - Centered */}
          <div className="flex justify-center my-5">
            <button
              type="button"
              onClick={handleSwapLocations}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 hover:from-primary-50 hover:to-primary-100 border-2 border-slate-300 hover:border-primary-400 flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-110 active:scale-95"
              title="Swap pickup and dropoff"
              aria-label="Swap locations"
            >
              <Navigation2 className="w-6 h-6 text-primary-600" />
            </button>
          </div>

          {/* Dropoff Location Input */}
          <div className="mb-6 relative">
            <div className="flex items-center gap-3">
              <div className="location-dot location-dot-dropoff"></div>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  onFocus={() => setShowDropoffSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowDropoffSuggestions(false), 200)
                  }
                  placeholder="Where to?"
                  className="input-uber"
                  required
                  aria-label="Dropoff location"
                />

                {/* Dropoff Suggestions */}
                {showDropoffSuggestions && dropoffSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full suggestions-dropdown">
                    {dropoffSuggestions.map((location, index) => (
                      <div
                        key={index}
                        onMouseDown={() => {
                          setDropoff(location);
                          setShowDropoffSuggestions(false);
                        }}
                        className="suggestion-item w-full text-left flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                          <span className="text-sm text-slate-700">
                            {location}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button - Premium Style */}
          <button
            type="submit"
            className="btn-uber flex items-center justify-center gap-2"
          >
            Find Rides
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Help Text */}
          <p className="text-sm text-slate-600 text-center mt-5 font-semibold">
            🚀 All rides are instantly confirmed
          </p>
        </form>
      </div>
    </div>
  );
};

export default LocationPicker;
