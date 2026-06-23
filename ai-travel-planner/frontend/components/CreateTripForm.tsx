"use client";

import { useState } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import { AlertCircle, Plane } from "lucide-react";

export default function CreateTripForm({
  onTripCreated,
}: {
  onTripCreated: () => void;
}) {
  const [destination, setDestination] = useState("");
  const [durationDays, setDurationDays] = useState(3);
  const [budgetTier, setBudgetTier] = useState("Medium");
  const [interests, setInterests] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!destination.trim()) {
      newErrors.destination = "Destination is required";
    }

    if (durationDays < 1 || durationDays > 90) {
      newErrors.durationDays = "Duration must be between 1 and 90 days";
    }

    if (!budgetTier) {
      newErrors.budgetTier = "Budget tier is required";
    }

    if (!interests.trim()) {
      newErrors.interests = "Please add at least one interest";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors below");
      return;
    }

    setLoading(true);

    try {
      await api.post("/trips", {
        destination: destination.trim(),
        durationDays: parseInt(String(durationDays)),
        budgetTier,
        interests: interests
          .split(",")
          .map((i) => i.trim())
          .filter((i) => i),
      });

      toast.success("Trip created successfully!");
      onTripCreated();
      setDestination("");
      setInterests("");
      setDurationDays(3);
      setBudgetTier("Medium");
      setErrors({});
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message || "Failed to create trip. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Plane size={24} className="text-blue-600" />
        <h2 className="text-2xl font-bold">Create New Trip</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Destination */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination
          </label>
          <input
            type="text"
            placeholder="e.g., Tokyo, Paris, New York"
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.destination
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white"
            }`}
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              if (errors.destination) {
                setErrors({ ...errors, destination: "" });
              }
            }}
          />
          {errors.destination && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} /> {errors.destination}
            </p>
          )}
        </div>

        {/* Duration and Budget in 2 columns */}
        <div className="grid grid-cols-2 gap-3">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Days
            </label>
            <input
              type="number"
              min="1"
              max="90"
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.durationDays
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-white"
              }`}
              value={durationDays}
              onChange={(e) => {
                setDurationDays(parseInt(e.target.value) || 1);
                if (errors.durationDays) {
                  setErrors({ ...errors, durationDays: "" });
                }
              }}
            />
            {errors.durationDays && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} /> {errors.durationDays}
              </p>
            )}
          </div>

          {/* Budget Tier */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Budget Type
            </label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
              value={budgetTier}
              onChange={(e) => setBudgetTier(e.target.value)}
            >
              <option value="Low">Budget</option>
              <option value="Medium">Standard</option>
              <option value="High">Premium</option>
            </select>
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Interests (comma separated)
          </label>
          <textarea
            placeholder="e.g., Food, Culture, Adventure, Shopping, Nature"
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.interests
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white"
            }`}
            value={interests}
            onChange={(e) => {
              setInterests(e.target.value);
              if (errors.interests) {
                setErrors({ ...errors, interests: "" });
              }
            }}
            rows={2}
          />
          {errors.interests && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} /> {errors.interests}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Food • Culture • Adventure • Shopping • Nature • Nightlife • History • Art
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded transition"
        >
          {loading ? "Generating Trip..." : "Generate Trip"}
        </button>
      </form>
    </div>
  );
}
