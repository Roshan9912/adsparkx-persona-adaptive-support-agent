"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Plane, MapPin, DollarSign, Sparkles, Hotel } from "lucide-react";

export default function Home() {
  const { token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <Plane size={28} />
            AI Travel Planner
          </div>
          <div className="space-x-4">
            <Link
              href="/login"
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-900">
          Your AI-Powered <span className="text-blue-600">Travel Companion</span>
        </h1>
        <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
          Plan your perfect trip with AI-generated itineraries, smart budget estimates, hotel recommendations, and personalized activity suggestions.
        </p>
        <div className="space-x-4">
          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition inline-block"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg text-lg font-semibold transition inline-block"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose AI Travel Planner?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 shadow-md hover:shadow-lg transition">
              <Sparkles size={40} className="text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">AI Itinerary Generation</h3>
              <p className="text-gray-700">
                Get personalized day-by-day itineraries powered by advanced LLM technology, tailored to your interests and preferences.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100 shadow-md hover:shadow-lg transition">
              <DollarSign size={40} className="text-green-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Smart Budget Estimation</h3>
              <p className="text-gray-700">
                Get detailed cost breakdowns for flights, accommodations, food, and activities based on your destination and preferences.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 shadow-md hover:shadow-lg transition">
              <Hotel size={40} className="text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Hotel Recommendations</h3>
              <p className="text-gray-700">
                Discover curated hotel suggestions across budget, mid-range, and luxury categories with ratings and pricing.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 shadow-md hover:shadow-lg transition">
              <MapPin size={40} className="text-orange-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Editable Itineraries</h3>
              <p className="text-gray-700">
                Add, remove, or regenerate activities. Customize each day to match your travel style and preferences.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-pink-50 to-pink-100 shadow-md hover:shadow-lg transition">
              <Plane size={40} className="text-pink-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Multiple Destinations</h3>
              <p className="text-gray-700">
                Plan as many trips as you want. Save all your travel plans in one secure, personalized dashboard.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-teal-50 to-teal-100 shadow-md hover:shadow-lg transition">
              <Sparkles size={40} className="text-teal-600 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Packing List Generator</h3>
              <p className="text-gray-700">
                Get AI-generated packing lists based on your destination, duration, and activities to ensure you're fully prepared.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Register", desc: "Create your account" },
              { step: 2, title: "Provide Details", desc: "Share your travel preferences" },
              { step: 3, title: "AI Generates", desc: "Get instant itinerary & budget" },
              { step: 4, title: "Customize", desc: "Edit and finalize your trip" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Plan Your Next Adventure?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of travelers using AI Travel Planner to create unforgettable journeys.
          </p>
          <Link
            href="/register"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Start Planning Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 AI Travel Planner. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
