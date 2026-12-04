"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { User, Mail, ImageIcon, CheckCircle2 } from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";

export default function MyProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    document.title = "BookNook | My Profile";
    if (!isPending && !session?.user) {
      router.replace("/login?callbackUrl=/my-profile");
      return;
    }

    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [isPending, session, router]);

  const handleUpdateProfile = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (updating) return;

    setUpdating(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || undefined,
      });

      if (error) {
        throw new Error(error.message || "Failed to update profile.");
      }

      toast.success("Profile updated!");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setUpdating(false);
    }
  };

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="rounded-3xl border border-base-300 bg-base-200 p-6 sm:p-10 shadow-sm space-y-8">
        {/* Profile Header Card */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-base-300 text-center sm:text-left">
          <img
            src={
              image ||
              "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(session.user.name || "Reader") +
                "&background=7A203B&color=fff"
            }
            alt={session.user.name || "User Avatar"}
            className="h-24 w-24 rounded-full object-cover border-4 border-[#7A203B]/20 shadow-sm"
          />
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A203B]/10 px-3 py-1 text-xs font-semibold text-[#7A203B]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              BookNook Member
            </span>
            <h1 className="font-serif text-3xl font-bold text-base-content">
              {session.user.name}
            </h1>
            <p className="flex items-center justify-center sm:justify-start gap-2 text-sm text-base-content/70">
              <Mail className="w-4 h-4 text-[#7A203B]" />
              {session.user.email}
            </p>
          </div>
        </div>

        {/* Update Profile Form */}
        <form onSubmit={handleUpdateProfile} className="space-y-5">
          <h2 className="font-serif text-xl font-bold text-base-content">
            Edit Profile Details
          </h2>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-base-content">
              <User className="w-4 h-4 text-[#7A203B]" />
              Display Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-base-content">
              <ImageIcon className="w-4 h-4 text-[#7A203B]" />
              Profile Photo URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://i.ibb.co/your-avatar.jpg"
              className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-base-content/70">
              Email Address (Read-only)
            </label>
            <input
              type="email"
              value={session.user.email || ""}
              readOnly
              className="w-full rounded-xl border border-base-300 bg-base-300/50 px-4 py-3 text-sm text-base-content/70 cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={updating}
            className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold py-3"
          >
            {updating ? "Updating Profile..." : "Save Profile Changes"}
          </button>
        </form>
      </div>
    </section>
  );
}