"use client";

import { useState } from "react";
import { createTrip } from "@/lib/trips";

export default function TripsPage() {
  const [form, setForm] = useState({
    route_id: "",
    flight_number: "",
    aircraft_name: "",
    departure_time: "",
    arrival_time: "",
    total_seats: "",
    base_price: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const result = await createTrip({
        route_id: Number(form.route_id),
        flight_number: form.flight_number,
        aircraft_name: form.aircraft_name,
        departure_time: form.departure_time,
        arrival_time: form.arrival_time,
        total_seats: Number(form.total_seats),
        base_price: Number(form.base_price),
      });

      console.log(result);
      alert("Trip created successfully!");

      setForm({
        route_id: "",
        flight_number: "",
        aircraft_name: "",
        departure_time: "",
        arrival_time: "",
        total_seats: "",
        base_price: "",
      });
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold">Create Trip</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="route_id"
            type="number"
            placeholder="Route ID"
            value={form.route_id}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="flight_number"
            placeholder="Flight Number"
            value={form.flight_number}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="aircraft_name"
            placeholder="Aircraft Name"
            value={form.aircraft_name}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="departure_time"
            type="datetime-local"
            value={form.departure_time}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="arrival_time"
            type="datetime-local"
            value={form.arrival_time}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="total_seats"
            type="number"
            placeholder="Total Seats"
            value={form.total_seats}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <input
            name="base_price"
            type="number"
            placeholder="Base Price"
            value={form.base_price}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Trip"}
          </button>
        </form>
      </div>
    </div>
  );
}