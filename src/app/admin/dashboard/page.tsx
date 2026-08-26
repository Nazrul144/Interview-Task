"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    getCurrentUserFromAPI,
    getAllUsers,
    logoutUser,
    deactivateUser,
} from "@/lib/auth";
import { User } from "../../../../types/api";
import Link from "next/link";


export default function AdminDashboard() {
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const currentUser = await getCurrentUserFromAPI();

                if (currentUser.role !== "admin") {
                    router.push("/user/dashboard");
                    return;
                }

                setUser(currentUser);

                const allUsers = await getAllUsers();
                setUsers(allUsers);
            } catch {
                router.push("/login");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, [router]);


    //User deactivated:
    const handleDeactivate = async (userId: number) => {
        try {
            await deactivateUser(userId);

            setUsers((prev) =>
                prev.map((item) =>
                    item.id === userId
                        ? { ...item, is_active: false }
                        : item
                )
            );
        } catch (err) {
            alert(
                err instanceof Error
                    ? err.message
                    : "Failed to deactivate user"
            );
        }
    };


    const handleLogout = () => {
        logoutUser();
        router.push("/login");
    };

    if (loading || !user) {
        return <div className="p-8">Loading...</div>;
    }



    return (
        <div className="min-h-screen bg-gray-100">
            <header className="flex items-center justify-between bg-white px-8 py-5 shadow">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>

                    <p className="text-sm text-gray-500">
                        Airplane Ticketing System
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
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Welcome, {user.full_name} 👋
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Manage your airplane ticketing system from here.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Total Flights</p>
                        <h3 className="mt-2 text-3xl font-bold">0</h3>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Total Users</p>
                        <h3 className="mt-2 text-3xl font-bold">{users.length}</h3>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Total Bookings</p>
                        <h3 className="mt-2 text-3xl font-bold">0</h3>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow">
                        <p className="text-sm text-gray-500">Revenue</p>
                        <h3 className="mt-2 text-3xl font-bold">$0</h3>
                    </div>
                </div>

                {/* Users */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow">
                    <h3 className="mb-5 text-xl font-bold text-gray-800">
                        All Users
                    </h3>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-gray-500">
                                    <th className="px-4 py-3">ID</th>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3">Role</th>
                                    <th className="px-4 py-3">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0">
                                        <td className="px-4 py-3">{item.id}</td>

                                        <td className="px-4 py-3 font-medium">
                                            {item.full_name}
                                        </td>

                                        <td className="px-4 py-3">
                                            {item.email}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                                                {item.role}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            {item.is_active ? (
                                                <div className="flex items-center gap-3">
                                                    <span className="text-green-600">Active</span>

                                                    {item.id !== user.id && (
                                                        <button
                                                            onClick={() => handleDeactivate(item.id)}
                                                            className="rounded-lg bg-red-500 px-3 py-1 text-xs text-white hover:bg-red-600"
                                                        >
                                                            Deactivate
                                                        </button>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-red-600">Inactive</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Admin Information */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow">
                    <h3 className="text-xl font-bold text-gray-800">
                        Admin Information
                    </h3>

                    <div className="mt-4 space-y-2 text-gray-600">
                        <p>
                            <strong>Name:</strong> {user.full_name}
                        </p>

                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>

                        <p>
                            <strong>Role:</strong> {user.role}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {user.is_active ? "Active" : "Inactive"}
                        </p>
                        <Link
                            href="/admin/trips/creates"
                            className="inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            Add Trips
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}