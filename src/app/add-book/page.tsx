"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

export default function AddBookPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [submitting, setSubmitting] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>("");

  useEffect(() => {
    document.title = "BookNook | Add Book";
    if (!isPending && !session?.user) {
      router.replace("/login?callbackUrl=/add-book");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      const newBook = {
        title: String(formData.get("title") ?? "").trim(),
        author: String(formData.get("author") ?? "").trim(),
        category: String(formData.get("category") ?? "Fiction"),
        totalCopies: Number(formData.get("totalCopies") ?? 1),
        image: imageUrl.trim(),
        description: String(formData.get("description") ?? "").trim(),
        userName: session.user.name,
        userEmail: session.user.email,
      };

      const headers = await getAuthHeaders();
      const res = await fetch(`${API_URL}/books`, {
        method: "POST",
        headers,
        body: JSON.stringify(newBook),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to add book.");
      }

      toast.success("Book added to BookNook!");
      router.push("/my-books");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="rounded-3xl border border-base-300 bg-base-200 p-6 sm:p-10 shadow-sm">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-base-content">
            Add a New Book
          </h1>
          <p className="mt-1.5 text-sm text-base-content/70">
            Share a book from your collection with the BookNook community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Book Title & Author */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g., The Midnight Library"
                className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                required
                placeholder="e.g., Matt Haig"
                className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
              />
            </div>
          </div>

          {/* Category & Total Copies */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content">
                Category
              </label>
              <select
                name="category"
                required
                defaultValue="Fiction"
                className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
              >
                <option value="Fiction">Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Kids">Kids</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content">
                Total Copies
              </label>
              <input
                type="number"
                name="totalCopies"
                min={1}
                defaultValue={1}
                required
                placeholder="e.g., 5"
                className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
              />
            </div>
          </div>

          {/* Book Cover Image URL */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-base-content">
              Book Image URL
            </label>
            <input
              type="url"
              name="image"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://i.ibb.co/your-book-cover.jpg"
              className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
            />
            <p className="mt-1.5 text-xs text-base-content/60">
              Upload your cover to ImgBB or Postimages and paste the direct image URL here.
            </p>

            {/* Live Cover Preview */}
            {imageUrl && (
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-3">
                <img
                  src={imageUrl}
                  alt="Book Cover Preview"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-24 w-16 rounded-lg border border-base-300 object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-base-content">
                    Cover Preview
                  </p>
                  <p className="text-xs text-base-content/60">
                    This image will appear on the book card and details page.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Short Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-base-content">
              Short Description
            </label>
            <textarea
              name="description"
              rows={4}
              required
              placeholder="Write a brief summary of what this book is about..."
              className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
            />
          </div>

          {/* Read-Only User Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content/70">
                Added By (Name)
              </label>
              <input
                type="text"
                value={session.user.name || ""}
                readOnly
                className="w-full rounded-xl border border-base-300 bg-base-300/50 px-4 py-3 text-sm text-base-content/70 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-base-content/70">
                Added By (Email)
              </label>
              <input
                type="email"
                value={session.user.email || ""}
                readOnly
                className="w-full rounded-xl border border-base-300 bg-base-300/50 px-4 py-3 text-sm text-base-content/70 cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold py-3"
          >
            {submitting ? "Adding Book..." : "Add Book"}
          </button>
        </form>
      </div>
    </section>
  );
}