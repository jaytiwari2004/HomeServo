
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    getMyNotifications,
    getUnreadCount,
    markNotificationAsRead
} from "../services/notificationApi";

const Navbar = () => {
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [notifications, setNotifications] = useState([]);
const [unreadCount, setUnreadCount] = useState(0);
const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Unable to read saved user:", error);
                localStorage.removeItem("user");
            }
        }
    }, []);


    useEffect(() => {
    if (!user) return;

    const fetchNotifications = async () => {
        try {
            const data = await getMyNotifications();
            setNotifications(data);
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        }

        try {
            const data = await getUnreadCount();
            setUnreadCount(data.unreadCount);
        } catch (error) {
            console.error("Failed to fetch unread count:", error);
        }
    };

    fetchNotifications();
}, [user]);

    // Check whether logged-in user is a Provider
    const isProvider = user?.role === "PROVIDER";

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-zinc-100 bg-white/70 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

                {/* Logo */}
                <Link
                    href="/"
                    className="text-2xl font-black tracking-tighter text-[#4e73df]"
                >
                    HomeServo
                </Link>

                {/* Navigation */}
                <div className="hidden items-center gap-8 lg:flex">

                    {/* Role Based Navigation */}
                   {user && (
    <>
        <Link
            href={isProvider ? "/providers/listings" : "/bookings"}
            className="text-[14px] font-semibold text-[#4e73df] transition-colors hover:text-[#3f5fc4]"
        >
            {isProvider ? "My Services" : "My Bookings"}
        </Link>

        {isProvider && (
            <Link
                href="/providers/bookings"
                className="text-[14px] font-semibold text-[#4e73df] transition-colors hover:text-[#3f5fc4]"
            >
                Booking Management
            </Link>
        )}
    </>
)}

                    <Link
                        href="/blog"
                        className="text-[14px] font-medium text-zinc-600 transition-colors hover:text-black"
                    >
                        Blog
                    </Link>

                    <Link
                        href="/support"
                        className="text-[14px] font-medium text-zinc-600 transition-colors hover:text-black"
                    >
                        Support
                    </Link>

                    <Link
                        href="/faq"
                        className="text-[14px] font-medium text-zinc-600 transition-colors hover:text-black"
                    >
                        FAQ
                    </Link>
                </div>


{/* Notification Bell */}
{user && (
    <div className="relative">
        <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg p-2 text-xl hover:bg-zinc-100"
        >
            🔔

            {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                    {unreadCount}
                </span>
            )}
        </button>
{showNotifications && (
    <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-zinc-200 bg-white p-3 shadow-xl">

        <h3 className="mb-3 border-b pb-2 font-bold text-zinc-800">
            Notifications
        </h3>

        {notifications.length === 0 ? (
            <p className="py-5 text-center text-sm text-zinc-500">
                No notifications yet
            </p>
        ) : (
            <div className="max-h-80 space-y-2 overflow-y-auto">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`rounded-lg p-3 text-sm ${
                            notification.read
                                ? "bg-white"
                                : "bg-blue-50"
                        }`}
                    >
                        <p className="text-zinc-800">
                            {notification.message}
                        </p>

                        <p className="mt-1 text-xs text-zinc-400">
                            {new Date(notification.createdAt).toLocaleString()}
                        </p>

                        {!notification.read && (
                            <button
                                onClick={async () => {
                                    try {
                                        await markNotificationAsRead(notification.id);

                                        setNotifications((prev) =>
                                            prev.map((item) =>
                                                item.id === notification.id
                                                    ? { ...item, read: true }
                                                    : item
                                            )
                                        );

                                        setUnreadCount((prev) =>
                                            Math.max(0, prev - 1)
                                        );
                                    } catch (error) {
                                        console.error("Failed to mark notification as read:", error);
                                    }
                                }}
                                className="mt-2 text-xs font-semibold text-blue-600 hover:underline"
                            >
                                Mark as read
                            </button>
                        )}
                    </div>
                ))}
            </div>
        )}
    </div>
)}

    </div>
)}

                {/* Auth Buttons */}
                <div className="flex items-center gap-3">

                    {user ? (
                        <>
                            <span className="text-sm font-semibold text-zinc-700">
                                Hi, {user.name}
                            </span>

                            <button
                                onClick={() => {
                                    localStorage.removeItem("user");
                                    setUser(null);
                                    router.push("/login");
                                }}
                                className="w-24 rounded-lg border border-zinc-100 py-2 text-[14px] font-semibold text-zinc-900 shadow-sm transition-all hover:border-[#4e73df] hover:text-[#4e73df]"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => router.push("/login")}
                                className="w-24 rounded-lg border border-zinc-100 py-2 text-[14px] font-semibold text-zinc-900 shadow-sm transition-all hover:border-[#4e73df] hover:text-[#4e73df]"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => router.push("/register")}
                                className="w-24 rounded-lg border border-zinc-100 py-2 text-[14px] font-semibold text-zinc-900 shadow-sm transition-all hover:border-[#4e73df] hover:text-[#4e73df]"
                            >
                                Sign Up
                            </button>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
