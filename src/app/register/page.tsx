"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, BookOpen } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const RegisterPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [googleLoading, setGoogleLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const validatePassword = (password: string): string => {
    if (password.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter.";
    }
    return "";
  };

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setPasswordError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const image = String(formData.get("image") ?? "").trim();

    // Password validation toast
    const validationMsg = validatePassword(password);
    if (validationMsg) {
      setPasswordError(validationMsg);
      toast.error(validationMsg);
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
      });

      if (error) {
        const msg = error.message || "Registration failed. Please try again.";
        setErrorMessage(msg);
        toast.error(msg);
        return;
      }

      await authClient.signOut();
      toast.success("Account created! Please log in.");
      router.push("/login?registered=true");
      router.refresh();
    } catch (error: unknown) {
      setErrorMessage("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      setErrorMessage("Google sign-in failed. Please try again.");
      toast.error("Google sign-in failed. Please try again.");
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
              <span>BookNook Community</span>
            </div>

            <h1 className="mt-8 font-serif text-4xl font-bold leading-tight">
              Start Your Reading Journey With Us.
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-gray-300">
              Join our neighborhood digital library to borrow community-shared
              titles, track your reading list, and share books from your own
              shelf.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="mb-3 h-1 w-10 rounded-full bg-[#7A203B]" />
            <p className="font-serif text-lg italic text-white">
              “A room without books is like a body without a soul.”
            </p>
            <p className="mt-2 text-xs uppercase tracking-wider text-gray-400">
              Marcus Tullius Cicero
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
              Create Account
            </h2>

            <p className="mt-1.5 text-sm text-[#666666]">
              Fill in your details below to join BookNook.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#7A203B] focus:bg-white focus:ring-2 focus:ring-[#7A203B]/15"
              />
            </div>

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

            {/* Photo URL */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                Photo URL
              </label>
              <input
                type="url"
                name="image"
                placeholder="https://i.ibb.co/your-photo.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#7A203B] focus:bg-white focus:ring-2 focus:ring-[#7A203B]/15"
              />

              {imageUrl && (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] p-2.5">
                  <img
                    src={imageUrl}
                    alt="Profile Preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-12 w-12 rounded-full border-2 border-[#7A203B] object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#1A1A1A]">
                      Avatar Preview
                    </p>
                    <p className="text-xs text-[#666666]">
                      Displayed in your library profile
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#1A1A1A]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
                  required
                  onChange={() => {
                    if (passwordError) setPasswordError("");
                  }}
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

              {/* Password Validation Error */}
              {passwordError && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {passwordError}
                </p>
              )}
            </div>

            {/* General Form Error */}
            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn w-full rounded-full border-none bg-[#7A203B] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5E172C] disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register"}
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
            onClick={handleGoogleSignIn}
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

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-[#666666]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#7A203B] hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
