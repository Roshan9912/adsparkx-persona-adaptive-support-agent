"use client";

import { useState } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import { Plus, AlertCircle } from "lucide-react";

interface Props {
  tripId: string;
  dayNumber: number;
  onSuccess: () => void;
}

export default function AddActivityForm({
  tripId,
  dayNumber,
  onSuccess,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState(0);
  const [timeOfDay, setTimeOfDay] = useState("Afternoon");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Activity title is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (cost < 0) {
      newErrors.cost = "Cost cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await api.patch(`/trips/${tripId}/add-activity`, {
        dayNumber,
        activity: {
          title: title.trim(),
          description: description.trim(),
          estimatedCostUSD: cost,
          timeOfDay,
        },
      });

      toast.success("Activity added successfully!");
      setTitle("");
      setDescription("");
      setCost(0);
      setTimeOfDay("Afternoon");
      setShowForm(false);
      onSuccess();
    } catch (error: any) {
      console.error(error);
      const errorMessage =
        error.response?.data?.message || "Failed to add activity. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!showForm) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2 transition"
      >
        <Plus size={18} /> Add Activity
      </button>
    );
  }

  return (
    <form onSubmit={handleAdd} className="border rounded p-4 mt-4 bg-green-50">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-semibold text-lg">Add New Activity</h4>
        <button
          type="button"
          onClick={() => setShowForm(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <div className="space-y-3">
        {/* Title */}
        <div>
          <input
            placeholder="Activity Title"
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
              errors.title
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white"
            }`}
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) {
                setErrors({ ...errors, title: "" });
              }
            }}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} /> {errors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <textarea
            placeholder="Description"
            className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
              errors.description
                ? "border-red-500 bg-red-50"
                : "border-gray-300 bg-white"
            }`}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) {
                setErrors({ ...errors, description: "" });
              }
            }}
            rows={3}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle size={14} /> {errors.description}
            </p>
          )}
        </div>

        {/* Cost and Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <input
              type="number"
              placeholder="Cost (USD)"
              className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500 transition ${
                errors.cost
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-white"
              }`}
              value={cost}
              onChange={(e) => {
                setCost(Math.max(0, Number(e.target.value)));
                if (errors.cost) {
                  setErrors({ ...errors, cost: "" });
                }
              }}
              min="0"
            />
            {errors.cost && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} /> {errors.cost}
              </p>
            )}
          </div>

          <select
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 transition bg-white"
            value={timeOfDay}
            onChange={(e) => setTimeOfDay(e.target.value)}
          >
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold px-4 py-2 rounded transition"
        >
          {loading ? "Adding..." : "Add Activity"}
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