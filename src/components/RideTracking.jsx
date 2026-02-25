import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import {
  Car,
  MapPin,
  Phone,
  X,
  Navigation2,
  Clock,
  Star,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const TRACKING_STATES = {
  SEARCHING: "Finding a driver nearby...",
  ASSIGNED: "Driver assigned",
  EN_ROUTE: "Driver is on the way",
  ARRIVING: "Almost here",
  ARRIVED: "Driver has arrived!",
};

const RideTracking = () => {
  const navigate = useNavigate();
  const { bookingData, resetBooking } = useBooking();
  const [trackingState, setTrackingState] = useState("SEARCHING");
  const [eta, setEta] = useState(5);
  const [progress, setProgress] = useState(0);

  const { selectedVehicle, pickup, dropoff, fare } = bookingData;

  // Simulate driver progress
  useEffect(() => {
    const states = ["SEARCHING", "ASSIGNED", "EN_ROUTE", "ARRIVING", "ARRIVED"];
    let currentIndex = 0;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 100);

    const stateInterval = setInterval(() => {
      if (currentIndex < states.length - 1) {
        currentIndex++;
        setTrackingState(states[currentIndex]);

        // Update ETA as driver gets closer
        if (currentIndex === 1) setEta(4); // Assigned
        if (currentIndex === 2) setEta(3); // En route
        if (currentIndex === 3) setEta(1); // Arriving
        if (currentIndex === 4) setEta(0); // Arrived
      }
    }, 4000); // Change state every 4 seconds

    return () => {
      clearInterval(progressInterval);
      clearInterval(stateInterval);
    };
  }, []);

  // Redirect if no booking (after hooks)
  if (!selectedVehicle) {
    navigate("/");
    return null;
  }

  const handleCancelRide = () => {
    if (confirm("Are you sure you want to cancel this ride?")) {
      resetBooking();
      navigate("/");
    }
  };

  const handleCallDriver = () => {
    alert("📞 Calling driver...");
  };

  // Mock driver data
  const driver = {
    name: "Rajesh Kumar",
    rating: 4.8,
    vehicle: `${selectedVehicle.name} - White`,
    plate: "DL 07 AB 1234",
    phone: "+91 98765 43210",
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Map Area (Simulated) */}
      <div className="flex-1 map-background relative overflow-hidden">
        {/* Close Button */}
        <div className="absolute top-4 left-4 z-20">
          <button
            onClick={() => navigate("/")}
            className="back-button bg-white shadow-md"
            aria-label="Close tracking"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Map Icon with Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            {/* Vehicle Icon with pulse animation */}
            <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-primary rounded-3xl mb-7 shadow-2xl animate-bounce">
              <Car className="w-14 h-14 text-white" />
            </div>

            {/* ETA Badge - Modern & Dynamic */}
            {trackingState !== "ARRIVED" && (
              <div className="inline-block bg-white px-10 py-5 rounded-2xl shadow-2xl border-2 border-slate-200 animate-slide-up">
                <div className="flex items-center gap-3 mb-1">
                  <Clock className="w-6 h-6 text-primary-600" />
                  <span className="font-black text-slate-900 text-2xl tracking-tight">
                    {eta} min
                  </span>
                </div>
                <p className="text-sm text-slate-600 font-semibold">Driver arriving</p>
              </div>
            )}

            {/* Arrived Badge - Celebratory */}
            {trackingState === "ARRIVED" && (
              <div className="inline-block bg-gradient-accent px-10 py-5 rounded-2xl shadow-2xl text-white animate-bounce">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="font-black text-xl">Driver has arrived!</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar - Modern Linear */}
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-200">
          <div
            className="h-full bg-gradient-primary transition-all duration-300 rounded-r-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Bottom Sheet with Driver Info & Booking Details */}
      <div className="bottom-sheet">
        {/* Status Message */}
        <div className="mb-6 pb-5 border-b-2 border-slate-100">
          <p className="text-sm font-black text-primary-600 uppercase tracking-wider mb-2">
            Status
          </p>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {TRACKING_STATES[trackingState]}
          </h2>
        </div>

        {/* Driver Card - Modern with Avatar */}
        {trackingState !== "SEARCHING" && (
          <div className="clean-card mb-6 animate-fade-in">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-5">
                {/* Driver Avatar */}
                <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg">
                  {driver.name.charAt(0)}
                </div>

                {/* Driver Info */}
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">
                    {driver.name}
                  </h3>
                  <div className="flex items-center gap-2.5 mt-1.5 text-base">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <span className="font-black text-slate-900">
                      {driver.rating}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-700 font-semibold">{driver.vehicle}</span>
                  </div>
                  <p className="text-sm font-mono text-slate-600 mt-2 bg-slate-100 px-3 py-1.5 rounded-lg font-bold">
                    📍 {driver.plate}
                  </p>
                </div>
              </div>

              {/* Call Button */}
              <button
                onClick={handleCallDriver}
                className="w-14 h-14 rounded-full bg-accent-50 hover:bg-accent-100 flex items-center justify-center transition-all duration-300 shadow-md hover:shadow-xl border-2 border-accent-200 transform hover:scale-110 active:scale-95"
                aria-label="Call driver"
              >
                <Phone className="w-7 h-7 text-accent-600" />
              </button>
            </div>
          </div>
        )}

        {/* Trip Details Card */}
        <div
          className="clean-card mb-6 animate-fade-in"
          style={{ animationDelay: "50ms" }}
        >
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">
            Trip Details
          </h3>

          <div className="flex items-start gap-4 mb-4">
            <div className="flex flex-col items-center gap-2 mt-1">
              <div className="location-dot location-dot-pickup"></div>
              <div className="route-line h-12"></div>
              <div className="location-dot location-dot-dropoff"></div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                  Pickup
                </p>
                <p className="text-slate-900 font-medium">{pickup}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                  Dropoff
                </p>
                <p className="text-slate-900 font-medium">{dropoff}</p>
              </div>
            </div>
          </div>

          <div className="divider"></div>

          {/* Fare Display */}
          <div className="flex items-center justify-between mt-4">
            <span className="font-semibold text-slate-700">Total Fare</span>
            <span className="price-large">₹{Math.round(fare * 1.12)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {trackingState !== "ARRIVED" && (
            <button
              onClick={handleCancelRide}
              className="w-full py-3 text-slate-700 font-semibold hover:bg-red-50 hover:text-red-700 rounded-lg transition-all duration-300 border border-slate-200 hover:border-red-200"
            >
              Cancel Ride
            </button>
          )}

          {trackingState === "ARRIVED" && (
            <div className="space-y-3 p-4 bg-gradient-to-br from-accent-50 to-green-50 border border-accent-200 rounded-xl animate-slide-up">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-900">Your ride is here!</p>
                  <p className="text-sm text-slate-700 mt-1">
                    Please proceed to the pickup location and have a great ride!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RideTracking;
