"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, BookOpen } from "lucide-react";
import { authClient } from "@/lib/auth-client";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Redirect back to the route the user originally tried to access, or Home "/"
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const justRegistered = searchParams.get("registered") === "true";

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [googleLoading, setGoogleLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [infoMessage, setInfoMessage] = useState<string>(
    justRegistered ? "Account created successfully! Please log in." : "",
  );

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        const msg = error.message || "Invalid email or password.";
        setErrorMessage(msg);
        toast.error(msg);
        return;
      }

      toast.success("Welcome back to BookNook!");
      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl,
      });
    } catch (error) {
      setErrorMessage("Google login failed. Please try again.");
      toast.error("Google login failed. Please try again.");
      console.error(error);
      setGoogleLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#FAF9F6] px-4 py-12">
      <div className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E5E4E0] bg-white shadow-xl md:grid-cols-2">
        {/* Left Editorial Panel */}
        <div className="hidden flex-col justify-between bg-[#161616] p-12 text-white md:flex">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-gray-300">
              <BookOpen className="h-3.5 w-3.5 text-[#7A203B]" />
              <span>Welcome Back</span>
            </div>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-tight">
              Your Next Chapter Awaits.
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-gray-300">
              Sign in to manage your borrowed books, add new titles to the
              community shelf, and pick up right where you left off.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 h-1 w-10 rounded-full bg-[#7A203B]" />
            <p className="font-serif text-lg italic text-white">
              “So many books, so little time.”
            </p>
            <p className="mt-2 text-xs uppercase tracking-wider text-gray-400">
              Frank Zappa
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10 md:p-12">
          <div className="mb-7">
            <Link
              href="/"
              className="text-sm font-medium text-[#7A203B] hover:underline"
            >
              ← Back to Home
            </Link>

            <h2 className="mt-4 font-serif text-3xl font-bold text-[#1A1A1A]">
              Login to BookNook
            </h2>

            <p className="mt-1.5 text-sm text-[#666666]">
              Enter your credentials to access your library account.
            </p>
          </div>

          {infoMessage && (
            <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="reader@example.com"
                required
                className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#7A203B] focus:bg-white focus:ring-2 focus:ring-[#7A203B]/15"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-sm font-medium text-[#1A1A1A]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setInfoMessage(
                      "Password reset is disabled for demo evaluation.",
                    )
                  }
                  className="text-xs font-medium text-[#7A203B] hover:underline cursor-pointer"
                >
                  Forget Password?
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 pr-12 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#7A203B] focus:bg-white focus:ring-2 focus:ring-[#7A203B]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#7A203B]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn w-full rounded-full border-none bg-[#7A203B] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5E172C] disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E5E4E0]" />
            <span className="text-xs font-medium uppercase text-[#666666]">
              Or continue with
            </span>
            <div className="h-px flex-1 bg-[#E5E4E0]" />
          </div>

          {/* Google Social Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="flex w-full items-center justify-center gap-3 rounded-full border border-[#E5E4E0] bg-white py-3 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#FAF9F6] disabled:opacity-60 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.2 7.24 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.02 14.03c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.17H1.01C.37 7.45 0 8.89 0 10.42s.37 2.97 1.01 4.25l4.01-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.83l4.01 3.14c.98-2.95 3.73-5.22 6.98-5.22Z"
              />
            </svg>
            <span>
              {googleLoading
                ? "Connecting to Google..."
                : "Continue with Google"}
            </span>
          </button>

          {/* Register Link */}
          <p className="mt-6 text-center text-sm text-[#666666]">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#7A203B] hover:underline"
            >
              Register now
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6]">
          <span className="loading loading-spinner loading-lg text-[#7A203B]" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
