"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, logoutUser } from "@/lib/auth";
import { User } from "@/types/api";

export default function UserDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.push("/login");
      return;
    }

    if (currentUser.role === "admin") {
      router.push("/admin/dashboard");
      return;
    }

    setUser(currentUser);
  }, [router]);

  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex items-center justify-between bg-white px-8 py-5 shadow">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Airplane Ticketing System
          </h1>

          <p className="text-sm text-gray-500">
            User Dashboard
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
        >
          Logout
        </button>
      </header>

      <main className="p-8">
        <div className="rounded-xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, {user.full_name} 👋
          </h2>

          <p className="mt-2 text-gray-500">
            Search flights and manage your bookings.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-xl font-bold text-gray-800">
              Search Flights
            </h3>

            <p className="mt-2 text-gray-500">
              Find available flights for your journey.
            </p>

            <button
              onClick={() => router.push("/flights")}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Search Flights
            </button>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-xl font-bold text-gray-800">
              My Bookings
            </h3>

            <p className="mt-2 text-gray-500">
              View and manage your flight bookings.
            </p>

            <button
              onClick={() => router.push("/user/bookings")}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              My Bookings
            </button>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-xl font-bold text-gray-800">
              My Profile
            </h3>

            <p className="mt-2 text-gray-500">
              View and update your profile information.
            </p>

            <button
              onClick={() => router.push("/user/profile")}
              className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              View Profile
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}