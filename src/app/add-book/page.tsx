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
  const [previewError, setPreviewError] = useState<boolean>(false);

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
    if (submitting) return;

    setSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const headers = await getAuthHeaders();
      if (!("Authorization" in headers)) {
        throw new Error("Session expired. Please log in again.");
      }

      const newBook = {
        title: String(formData.get("title") ?? "").trim(),
        author: String(formData.get("author") ?? "").trim(),
        category: String(formData.get("category") ?? "Fiction"),
        totalCopies: Math.max(1, Number(formData.get("totalCopies") ?? 1)),
        image: imageUrl.trim(),
        description: String(formData.get("description") ?? "").trim(),
        userName: session.user.name,
        userEmail: session.user.email,
      };

      const res = await fetch(`${API_URL}/books`, {
        method: "POST",
        headers,
        body: JSON.stringify(newBook),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.msg || "Failed to add book.");
      }

      toast.success("Book added to BookNook!");
      form.reset();
      setImageUrl("");
      router.push("/my-books");
      router.refresh();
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

         
          <div>
            <label className="mb-1.5 block text-sm font-medium text-base-content">
              Book Image URL
            </label>
            <input
              type="url"
              name="image"
              required
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setPreviewError(false);
              }}
              placeholder="https://i.ibb.co/your-book-cover.jpg"
              className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-3 text-sm text-base-content outline-none focus:border-[#7A203B]"
            />
            <p className="mt-1.5 text-xs text-base-content/60">
              Paste the image URL here.
            </p>

         
            {imageUrl && (
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-3">
                {!previewError ? (
                  <img
                    src={imageUrl}
                    alt="Book Cover Preview"
                    onError={() => setPreviewError(true)}
                    className="h-24 w-16 rounded-lg border border-base-300 object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-16 items-center justify-center rounded-lg border border-dashed border-red-300 bg-red-50 text-center text-[10px] text-red-600 px-1">
                    Invalid URL
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-base-content">
                    {previewError ? "Could not load image" : "Cover Preview"}
                  </p>
                  <p className="text-xs text-base-content/60">
                    {previewError
                      ? "Make sure you copied the direct image link (ending in .jpg or .png)."
                      : "This image will appear on the book card and details page."}
                  </p>
                </div>
              </div>
            )}
          </div>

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