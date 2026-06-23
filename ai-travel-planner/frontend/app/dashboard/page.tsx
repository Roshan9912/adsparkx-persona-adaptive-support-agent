"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import CreateTripForm from "@/components/CreateTripForm";
import AddActivityForm from "@/components/AddActivityForm";
import RegenerateDay from "@/components/RegenerateDay";
import { Trash2, MapPin, Calendar, DollarSign, Zap } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function Dashboard() {
  const router = useRouter();
  const [trips, setTrips] = useState<any[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchTrips = async () => {
    try {
      const res = await api.get("/trips");
      setTrips(res.data.trips || []);
      if (res.data.trips && res.data.trips.length > 0 && !selectedTrip) {
        setSelectedTrip(res.data.trips[0]);
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to fetch trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchTrips();
  }, [router]);

  const refreshSelectedTrip = async (tripId: string) => {
    try {
      const res = await api.get(`/trips/${tripId}`);
      setSelectedTrip(res.data.trip);
      fetchTrips();
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to refresh trip");
    }
  };

  const removeActivity = async (dayNumber: number, activityId: string) => {
    try {
      await api.patch(`/trips/${selectedTrip._id}/remove-activity`, {
        dayNumber,
        activityId,
      });
      toast.success("Activity removed successfully!");
      refreshSelectedTrip(selectedTrip._id);
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to remove activity");
    }
  };

  const deleteTrip = async (tripId: string) => {
    if (!confirm("Are you sure you want to delete this trip? This action cannot be undone.")) {
      return;
    }

    setDeletingId(tripId);
    try {
      await api.delete(`/trips/${tripId}`);
      toast.success("Trip deleted successfully!");
      if (selectedTrip?._id === tripId) {
        setSelectedTrip(null);
      }
      fetchTrips();
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to delete trip");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your trips...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold">✈️ AI Travel Planner</h1>
            <p className="text-blue-100 mt-1">Plan your perfect trip with AI-powered intelligence</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              router.push("/");
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN - Trip Management */}
          <div className="lg:col-span-1 space-y-6">
            {/* Create Trip Form */}
            <CreateTripForm onTripCreated={fetchTrips} />

            {/* Trips List */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={24} className="text-blue-600" />
                <h2 className="text-2xl font-bold">My Trips</h2>
              </div>

              {trips.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-2">No trips yet</p>
                  <p className="text-sm text-gray-400">Create your first trip to get started!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {trips.map((trip) => (
                    <div
                      key={trip._id}
                      onClick={() => setSelectedTrip(trip)}
                      className={`p-4 rounded-lg cursor-pointer border-2 transition transform hover:scale-105 ${
                        selectedTrip?._id === trip._id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-white hover:border-blue-300"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-bold text-lg text-gray-900">{trip.destination}</p>
                          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                            <Calendar size={14} /> {trip.durationDays} days
                          </p>
                          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                            <DollarSign size={14} />
                            {trip.budgetTier}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTrip(trip._id);
                          }}
                          disabled={deletingId === trip._id}
                          className="text-red-600 hover:text-red-700 disabled:text-gray-400 transition ml-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN - Trip Details */}
          <div className="lg:col-span-2">
            {!selectedTrip ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Zap size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-xl text-gray-600">Select a trip to view details</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Trip Header */}
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedTrip.destination}</h2>
                  <p className="text-gray-600 flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={18} /> {selectedTrip.durationDays} days
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap size={18} /> {selectedTrip.budgetTier} Budget
                    </span>
                  </p>
                </div>

                {/* Budget Breakdown */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <DollarSign className="text-green-600" /> Budget Estimation
                  </h3>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {[
                      { label: "Transport", value: selectedTrip.estimatedBudget?.transport || 0 },
                      { label: "Accommodation", value: selectedTrip.estimatedBudget?.accommodation || 0 },
                      { label: "Food", value: selectedTrip.estimatedBudget?.food || 0 },
                      { label: "Activities", value: selectedTrip.estimatedBudget?.activities || 0 },
                    ].map((item) => (
                      <div key={item.label} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded">
                        <p className="text-sm text-gray-600">{item.label}</p>
                        <p className="text-xl font-bold text-gray-900">${item.value.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t-2 border-gray-200">
                    <p className="text-xl font-bold text-center">
                      Total: <span className="text-green-600">${selectedTrip.estimatedBudget?.total?.toFixed(2) || "0.00"}</span>
                    </p>
                  </div>
                </div>

                {/* Hotels */}
                {selectedTrip.hotels && selectedTrip.hotels.length > 0 && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-2xl font-bold mb-4">Recommended Hotels</h3>
                    <div className="space-y-3">
                      {selectedTrip.hotels.map((hotel: any, idx: number) => (
                        <div key={idx} className="border border-gray-200 rounded p-4 hover:shadow-md transition">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-lg text-gray-900">{hotel.name}</p>
                              <p className="text-sm text-gray-600">{hotel.tier} - ⭐ {hotel.rating}</p>
                            </div>
                            <p className="text-lg font-bold text-green-600">${hotel.estimatedCostNightUSD}/night</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Weather Info */}
                {selectedTrip.weatherInfo && (
                  <div className="bg-white rounded-lg shadow-md p-6 bg-gradient-to-r from-cyan-50 to-blue-50">
                    <h3 className="text-2xl font-bold mb-4">🌍 Weather & Climate</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Climate</p>
                        <p className="text-lg font-semibold text-gray-900">{selectedTrip.weatherInfo.climate}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Season</p>
                        <p className="text-lg font-semibold text-gray-900">{selectedTrip.weatherInfo.season}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Weather-Aware Packing List */}
                {selectedTrip.packingList && selectedTrip.packingList.length > 0 && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-2xl font-bold mb-4">🎒 Weather-Aware Packing List</h3>
                    <div className="space-y-6">
                      {selectedTrip.packingList.map((category: any, categoryIdx: number) => (
                        <div key={categoryIdx} className="border-l-4 border-blue-600 pl-4">
                          <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                            {category.category === "Travel Documents" && "📄"}
                            {category.category === "Activity-Specific Equipment" && "⛽"}
                            {category.category === "Climate Wear" && "👕"}
                            {category.category}
                          </h4>
                          <div className="space-y-2 ml-4">
                            {category.items?.map((item: any, itemIdx: number) => (
                              <div key={itemIdx} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded">
                                <input
                                  type="checkbox"
                                  checked={item.isPacked || false}
                                  onChange={async (e) => {
                                    try {
                                      await api.patch(`/trips/${selectedTrip._id}/update-packing-item`, {
                                        categoryIndex: categoryIdx,
                                        itemIndex: itemIdx,
                                        isPacked: e.target.checked,
                                      });
                                      refreshSelectedTrip(selectedTrip._id);
                                    } catch (error) {
                                      toast.error("Failed to update packing item");
                                    }
                                  }}
                                  className="w-5 h-5 mt-1 cursor-pointer"
                                />
                                <div className="flex-1">
                                  <p className={`text-sm font-medium ${item.isPacked ? "line-through text-gray-500" : "text-gray-900"}`}>
                                    {item.item}
                                  </p>
                                  <p className="text-xs text-gray-600">{item.reason}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Itinerary */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-2xl font-bold mb-6">Day-by-Day Itinerary</h3>
                  <div className="space-y-6">
                    {selectedTrip.itinerary?.map((day: any) => (
                      <div key={day.dayNumber} className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50">
                        <h4 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                          <Calendar size={20} /> Day {day.dayNumber}
                        </h4>

                        {day.activities && day.activities.length > 0 ? (
                          <div className="space-y-3 mb-4">
                            {day.activities.map((activity: any, idx: number) => (
                              <div key={idx} className="bg-white border border-gray-200 rounded p-4 flex justify-between items-start">
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-900">{activity.title}</p>
                                  <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                                  <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                    <span className="bg-orange-100 px-2 py-1 rounded">{activity.timeOfDay}</span>
                                    <span className="bg-green-100 px-2 py-1 rounded">${activity.estimatedCostUSD}</span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => removeActivity(day.dayNumber, activity._id)}
                                  className="text-red-600 hover:text-red-700 transition ml-4"
                                  title="Delete activity"
                                >
                                  <Trash2 size={20} />
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 italic mb-4">No activities planned for this day</p>
                        )}

                        {/* Add and Regenerate Actions */}
                        <div className="space-y-3">
                          <AddActivityForm
                            tripId={selectedTrip._id}
                            dayNumber={day.dayNumber}
                            onSuccess={() => refreshSelectedTrip(selectedTrip._id)}
                          />
                          <RegenerateDay
                            tripId={selectedTrip._id}
                            dayNumber={day.dayNumber}
                            onSuccess={() => refreshSelectedTrip(selectedTrip._id)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
