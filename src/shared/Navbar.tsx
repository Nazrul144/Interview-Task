"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  logoutUser,
  uploadProfilePicture,
} from "@/lib/auth";
import { User } from "../../types/api";

export default function Navbar() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [user, setUser] = useState<User | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    router.push("/login");
  };

  const handleProfilePicture = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setUploading(true);

      const updatedUser = await uploadProfilePicture(file);

      setUser(updatedUser);
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to upload profile picture"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <nav className="flex items-center justify-between border-b bg-white px-8 py-4">
      <Link href="/" className="text-xl font-bold">
        AirTicket
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/">Home</Link>

        <Link href="/flights">Flights</Link>

        {user ? (
          <>
            <Link
              href={
                user.role === "admin"
                  ? "/admin/dashboard"
                  : "/user/dashboard"
              }
            >
              Dashboard
            </Link>

            {/* Profile */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="relative h-10 w-10 overflow-hidden rounded-full bg-gray-200"
              >
                {user.profile_picture ? (
                  <img
                    src={user.profile_picture}
                    alt={user.full_name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-sm font-semibold text-gray-600">
                    {user.full_name.charAt(0).toUpperCase()}
                  </span>
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfilePicture}
                className="hidden"
              />

              <span className="text-sm text-gray-600">
                {uploading ? "Uploading..." : user.full_name}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-white"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>

            <Link
              href="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}