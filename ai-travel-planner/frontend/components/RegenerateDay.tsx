"use client";

import { useState } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import { RefreshCw, AlertCircle } from "lucide-react";

interface Props {
  tripId: string;
  dayNumber: number;
  onSuccess: () => void;
}

export default function RegenerateDay({
  tripId,
  dayNumber,
  onSuccess,
}: Props) {
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!instruction.trim()) {
      newErrors.instruction = "Please provide instructions for regenerating this day";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegenerate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await api.patch(`/trips/${tripId}/regenerate-day`, {
        dayNumber,
        instruction: instruction.trim(),
      });

      toast.success(`Day ${dayNumber} regenerated successfully!`);
      setInstruction("");
      setShowForm(false);
      onSuccess();
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to regenerate day. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!showForm) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="mt-4 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded flex items-center gap-2 transition"
      >
        <RefreshCw size={18} /> Regenerate Day
      </button>
    );
  }

  return (
    <form onSubmit={handleRegenerate} className="border rounded p-4 mt-4 bg-orange-50">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-semibold text-lg">Regenerate Day {dayNumber}</h4>
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <p className="text-gray-600 text-sm mb-3">
        Tell us how you'd like to modify this day. Example: "Add more outdoor activities" or "Focus on cultural experiences"
      </p>

      <div>
        <textarea
          placeholder="More outdoor activities, museums, restaurants..."
          className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500 transition ${errors.instruction ? "border-red-500 bg-red-50" : "border-gray-300 bg-white"}`}
          value={instruction}
          onChange={(e) => {
            setInstruction(e.target.value);
            if (errors.instruction) {
              setErrors({ ...errors, instruction: "" });
            }
          }}
          rows={3}
        />
        {errors.instruction && (
          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
            <AlertCircle size={14} /> {errors.instruction}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-semibold px-4 py-2 rounded transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw size={18} className="animate-spin" /> Regenerating...
            </>
          ) : (
            <>
              <RefreshCw size={18} /> Regenerate
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}