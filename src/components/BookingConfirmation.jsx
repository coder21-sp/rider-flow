import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import {
  ArrowLeft,
  MapPin,
  Car,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertCircle,
  Shield,
} from "lucide-react";
import { formatDuration } from "../utils/fareCalculator.js";

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const { bookingData } = useBooking();

  if (
    !bookingData.pickup ||
    !bookingData.dropoff ||
    !bookingData.selectedVehicle
  ) {
    navigate("/");
    return null;
  }

  const { pickup, dropoff, selectedVehicle, distance, fare, duration } =
    bookingData;

  const handleConfirmBooking = () => {
    navigate("/tracking");
  };

  const baseFare = selectedVehicle.baseFare;
  const distanceFare = Math.round(distance * selectedVehicle.perKmRate);
  const platformFee = Math.round(fare * 0.05);
  const gst = Math.round((baseFare + distanceFare) * 0.05);
  const totalFare = baseFare + distanceFare + platformFee + gst;

  return (
    <div className="min-h-screen bg-gradient-slate flex flex-col">
      {/* HEADER */}
      <div className="sticky top-0 z-50 header-bar">
        <button
          onClick={() => navigate("/vehicles")}
          className="back-button"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Review Your Trip</h1>
          <p className="text-sm text-slate-600 mt-0.5 font-semibold">
            Please confirm before booking
          </p>
        </div>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
        {/* ROUTE SECTION */}
        <div className="clean-card animate-fade-in">
          <h3 className="text-base font-black text-slate-900 uppercase tracking-wide mb-5">
            Trip Details
          </h3>
          <div className="flex gap-5">
            {/* Route Indicator */}
            <div className="flex flex-col items-center mt-0.5">
              <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
              <div className="w-0.5 h-20 bg-gradient-to-b from-primary-500 to-accent-500 my-1"></div>
              <div className="w-3 h-3 bg-accent-500 rounded-full"></div>
            </div>

            <div className="flex-1 space-y-5">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Pickup Location
                </p>
                <p className="font-medium text-slate-900 mt-1">{pickup}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Dropoff Location
                </p>
                <p className="font-medium text-slate-900 mt-1">{dropoff}</p>
              </div>

              <div className="flex gap-6 text-sm rounded-lg bg-slate-50 p-3 border border-slate-200">
                <div>
                  <p className="text-slate-600 text-xs">Distance</p>
                  <p className="font-semibold text-slate-900">
                    {distance.toFixed(1)} km
                  </p>
                </div>
                <div>
                  <p className="text-slate-600 text-xs">Duration</p>
                  <p className="font-semibold text-slate-900">
                    {formatDuration(duration)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VEHICLE SECTION */}
        <div
          className="clean-card animate-fade-in"
          style={{ animationDelay: "50ms" }}
        >
          <h3 className="text-base font-black text-slate-900 uppercase tracking-wide mb-5">
            Your Vehicle
          </h3>
          <div className="flex gap-6 items-start">
            <div className="text-6xl">{selectedVehicle.icon}</div>

            <div className="flex-1">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                {selectedVehicle.name}
              </h3>
              <p className="text-base text-slate-600 mt-1 font-medium">
                {selectedVehicle.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mt-4">
                {selectedVehicle.features.map((f, i) => (
                  <span
                    key={i}
                    className="text-sm bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full border-2 border-primary-200 font-bold"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FARE BREAKDOWN */}
        <div
          className="clean-card animate-fade-in"
          style={{ animationDelay: "100ms" }}
        >
          <h3 className="text-base font-black text-slate-900 uppercase tracking-wide mb-5">
            Fare Breakdown
          </h3>
          <div className="space-y-3.5">
            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm">Base Fare</span>
              <span className="font-semibold text-slate-900">₹{baseFare}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm">
                Distance Charge ({distance.toFixed(1)} km × ₹
                {selectedVehicle.perKmRate}/km)
              </span>
              <span className="font-semibold text-slate-900">
                ₹{distanceFare}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm">Platform Fee (5%)</span>
              <span className="font-semibold text-slate-900">
                ₹{platformFee}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm">GST (5%)</span>
              <span className="font-semibold text-slate-900">₹{gst}</span>
            </div>

            <div className="border-t border-slate-200 pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900">Total Amount</span>
                <span className="price-large">₹{totalFare}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SAFETY SECTION */}
        <div
          className="bg-gradient-to-br from-accent-50 to-green-50 border border-accent-200 rounded-14px p-4 animate-fade-in"
          style={{ animationDelay: "150ms" }}
        >
          <div className="flex gap-3 items-start">
            <Shield className="w-5 h-5 text-accent-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-900 text-sm">
                Your Safety
              </p>
              <p className="text-xs text-slate-700 mt-1">
                All rides are insured. Share trip details with family & friends.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FIXED BOTTOM CTA */}
      <div className="sticky bottom-0 bg-white border-t border-slate-200 p-5 shadow-lg">
        <button onClick={handleConfirmBooking} className="btn-uber">
          <span className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Confirm & Request Ride
          </span>
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
