"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Menu } from "lucide-react";
import toast from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleLogout = async () => {
  await signOut({
    fetchOptions: {
      onSuccess: () => {
        toast.success("Logged out successfully!");
        router.push("/login");
        router.refresh();
      },
      onError: () => {
        toast.error("Failed to log out. Please try again.");
      },
    },
  });
};

  // Public routes shown to everyone
  const publicLinks = [
    { name: "Home", href: "/" },
    { name: "All Books", href: "/books" },
  ];

  // Private routes shown only when logged in
  const privateLinks = [
    { name: "Add Book", href: "/add-book" },
    { name: "My Books", href: "/my-books" },
    { name: "My Borrows", href: "/my-borrows" },
  ];

  const navLinks = session?.user
    ? [...publicLinks, ...privateLinks]
    : publicLinks;

  const renderLinks = () =>
    navLinks.map((link) => {
      const isActive = pathname === link.href;
      return (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`font-medium transition-colors ${
              isActive
                ? "text-primary font-semibold bg-primary/10"
                : "text-base-content hover:text-primary"
            }`}
          >
            {link.name}
          </Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-50 bg-base-100/95 backdrop-blur border-b border-base-300">
      <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="navbar-start">
          {/* Mobile Dropdown */}
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open menu"
              className="btn btn-ghost btn-circle mr-1"
            >
              <Menu className="w-6 h-6" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 border border-base-300 rounded-box w-56 space-y-1"
            >
              {renderLinks()}
            </ul>
          </div>

          {/* Website Logo & Name (Consistent with Footer) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-2xl font-serif font-bold text-base-content hover:opacity-90 transition-opacity"
          >
            <span className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center shadow-sm">
              <BookOpen className="w-5 h-5" />
            </span>
            <span>BookNook</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">{renderLinks()}</ul>
        </div>

        {/* Right: Auth Buttons or User Avatar Dropdown */}
        <div className="navbar-end gap-2">
          {isPending ? (
            <span className="loading loading-spinner loading-sm text-primary" />
          ) : session?.user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar border border-base-300"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt={session.user.name || "User Avatar"}
                    src={
                      session.user.image ||
                      "https://ui-avatars.com/api/?name=" +
                        encodeURIComponent(session.user.name || "Reader")
                    }
                  />
                </div>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 border border-base-300 rounded-box w-56 space-y-1"
              >
                <li className="px-3 py-2 border-b border-base-200 pointer-events-none">
                  <span className="font-semibold text-base-content block truncate">
                    {session.user.name}
                  </span>
                  <span className="text-xs text-base-content/60 block truncate">
                    {session.user.email}
                  </span>
                </li>
                <li>
                  <Link href="/my-profile" className="py-2 font-medium">
                    My Profile
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="py-2 font-medium text-error hover:bg-error/10"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="btn btn-ghost btn-sm sm:btn-md rounded-full font-semibold"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn btn-primary btn-sm sm:btn-md rounded-full font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}