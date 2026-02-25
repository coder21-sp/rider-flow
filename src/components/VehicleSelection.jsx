import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { vehicleTypes } from "../data/mockData";
import { ArrowLeft, Users, Clock, Zap } from "lucide-react";

const VehicleSelection = () => {
  const navigate = useNavigate();
  const { bookingData, selectVehicle } = useBooking();
  const [selectedId, setSelectedId] = useState(null);

  if (!bookingData.pickup || !bookingData.dropoff) {
    navigate("/");
    return null;
  }

  const handleVehicleSelect = (vehicle) => {
    setSelectedId(vehicle.id);
    selectVehicle(vehicle);
  };

  const handleContinue = () => {
    if (!selectedId) {
      alert("Please select a vehicle");
      return;
    }
    navigate("/confirmation");
  };

  return (
    <div className="min-h-screen bg-gradient-slate flex flex-col">
      {/* Header */}
      <div className="header-bar sticky top-0 z-40">
        <button
          onClick={() => navigate("/")}
          className="back-button"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Choose Your Ride</h1>
          <p className="text-sm text-slate-600 font-semibold">
            {bookingData.distance.toFixed(1)} km away
          </p>
        </div>
      </div>

      {/* Content - Centered with max width */}
      <div className="flex-1 flex justify-center overflow-y-auto pb-40">
        <div className="w-full max-w-2xl p-5">
          {/* Trip Summary Card */}
          <div className="clean-card mb-6 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-2 mt-1">
                <div className="location-dot location-dot-pickup"></div>
                <div className="route-line h-12"></div>
                <div className="location-dot location-dot-dropoff"></div>
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Pickup
                  </p>
                  <p className="text-slate-900 font-medium">
                    {bookingData.pickup}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Dropoff
                  </p>
                  <p className="text-slate-900 font-medium">
                    {bookingData.dropoff}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Options */}
          <div>
            <h2 className="text-xl font-black text-slate-900 mb-5 tracking-tight">
              Available Rides
            </h2>
            <div className="space-y-4">
              {vehicleTypes.map((vehicle, index) => {
                const isSelected = selectedId === vehicle.id;
                const estimatedFare = bookingData.distance
                  ? vehicle.baseFare + bookingData.distance * vehicle.perKmRate
                  : 0;
                const eta = 3 + (index % 4);

                return (
                  <button
                    key={vehicle.id}
                    onClick={() => handleVehicleSelect(vehicle)}
                    className={`vehicle-card-uber w-full text-left animate-slide-in ${
                      isSelected ? "vehicle-card-uber-selected" : ""
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Vehicle Icon */}
                    <div className="text-4xl shrink-0">{vehicle.icon}</div>

                    {/* Vehicle Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {vehicle.name}
                        </h3>
                        <div className="text-right">
                          <p className="price-large">
                            ₹{Math.round(estimatedFare)}
                          </p>
                          <p className="text-xs text-slate-500 font-medium">
                            Estimated
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-slate-400" />
                          {vehicle.capacity} passengers
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {eta} min
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 mb-3">
                        {vehicle.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2">
                        {vehicle.features.map((feature, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 text-xs bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full border border-primary-200 font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t-2 border-slate-200 flex justify-center shadow-2xl">
        <div className="w-full max-w-2xl p-5 flex gap-4">
          <button
            onClick={() => navigate("/")}
            className="px-8 py-4 rounded-2xl border-3 border-slate-300 text-slate-700 font-bold hover:bg-slate-100 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
            aria-label="Change location"
          >
            Change
          </button>
          <button
            onClick={handleContinue}
            disabled={!selectedId}
            className="btn-uber flex-1 flex items-center justify-center gap-3"
          >
            {selectedId
              ? `Confirm ${vehicleTypes.find((v) => v.id === selectedId)?.name}`
              : "Select a ride"}
            <Zap className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleSelection;
