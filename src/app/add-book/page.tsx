"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { UploadCloud } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

export default function AddBookPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [submitting, setSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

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

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!imageFile) {
      toast.error("Please select a book cover image.");
      return;
    }

    setSubmitting(true);
    const formData = new FormData(e.currentTarget);

    try {
      // 1. Upload image to ImgBB
      const imgData = new FormData();
      imgData.append("image", imageFile);

      const imgRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        { method: "POST", body: imgData }
      );
      const imgJson = await imgRes.json();

      if (!imgJson.success) {
        throw new Error("Image upload to ImgBB failed.");
      }

      // 2. Save book to MongoDB via Express API
      const newBook = {
        title: String(formData.get("title")),
        author: String(formData.get("author")),
        category: String(formData.get("category")),
        image: imgJson.data.display_url,
        description: String(formData.get("description")),
        userName: session.user.name,
        userEmail: session.user.email,
      };

      const headers = await getAuthHeaders();
      const res = await fetch(`${API_URL}/books`, {
        method: "POST",
        headers,
        body: JSON.stringify(newBook),
      });

      if (!res.ok) throw new Error("Failed to save book.");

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
      <div className="rounded-3xl border border-[#E5E4E0] bg-white p-6 sm:p-10 shadow-sm">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-[#1A1A1A]">
            Add a New Book
          </h1>
          <p className="mt-1.5 text-sm text-[#666666]">
            Share a book from your collection with the BookNook community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g., The Midnight Library"
                className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#7A203B] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                required
                placeholder="e.g., Matt Haig"
                className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#7A203B] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Category
            </label>
            <select
              name="category"
              required
              defaultValue="Fiction"
              className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#7A203B] focus:bg-white"
            >
              <option value="Fiction">Fiction</option>
              <option value="Science">Science</option>
              <option value="History">History</option>
              <option value="Kids">Kids</option>
              <option value="Others">Others</option>
            </select>
          </div>

          {/* Book Cover Upload */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Book Cover Image
            </label>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E5E4E0] bg-[#FAF9F6] p-6 cursor-pointer hover:border-[#7A203B] transition-colors">
              {preview ? (
                <img
                  src={preview}
                  alt="Cover Preview"
                  className="h-40 w-28 object-cover rounded-lg shadow"
                />
              ) : (
                <div className="text-center space-y-1">
                  <UploadCloud className="w-8 h-8 mx-auto text-[#7A203B]" />
                  <p className="text-sm font-medium text-[#1A1A1A]">
                    Click to upload book cover
                  </p>
                  <p className="text-xs text-[#666666]">PNG, JPG up to 5MB</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => handleFileChange(e.target.files?.[0])}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Short Description
            </label>
            <textarea
              name="description"
              rows={4}
              required
              placeholder="Write a brief summary of what this book is about..."
              className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-3 text-sm outline-none focus:border-[#7A203B] focus:bg-white"
            />
          </div>

          {/* Read-Only User Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#666666]">
                Added By (Name)
              </label>
              <input
                type="text"
                value={session.user.name || ""}
                readOnly
                className="w-full rounded-xl border border-[#E5E4E0] bg-gray-100 px-4 py-3 text-sm text-[#666666] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#666666]">
                Added By (Email)
              </label>
              <input
                type="email"
                value={session.user.email || ""}
                readOnly
                className="w-full rounded-xl border border-[#E5E4E0] bg-gray-100 px-4 py-3 text-sm text-[#666666] cursor-not-allowed"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold py-3"
          >
            {submitting ? "Uploading & Saving..." : "Add Book"}
          </button>
        </form>
      </div>
    </section>
  );
}