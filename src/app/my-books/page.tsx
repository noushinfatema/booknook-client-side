"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Pencil, Trash2, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  totalCopies?: number;
  availableCopies?: number;
  userEmail: string;
}

export default function MyBooksPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [myBooks, setMyBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    document.title = "BookNook | My Books";
    if (!isPending && !session?.user) {
      router.replace("/login?callbackUrl=/my-books");
      return;
    }

    if (!session?.user?.email) return;

    let isMounted = true;

    (async () => {
      try {
        const res = await fetch(`${API_URL}/books`);
        if (!res.ok) throw new Error("Failed to fetch books.");
        const allBooks: Book[] = await res.json();
        if (isMounted && Array.isArray(allBooks)) {
          setMyBooks(
            allBooks.filter((b) => b.userEmail === session.user.email)
          );
        }
      } catch (err) {
        console.error(err);
        if (isMounted) toast.error("Failed to load your books.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [isPending, session, router]);

  const handleUpdateBook = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingBook || actionLoading) return;

    setActionLoading(true);
    const formData = new FormData(e.currentTarget);

    const newTotalCopies = Math.max(
      1,
      Number(formData.get("totalCopies") ?? editingBook.totalCopies ?? 1)
    );
    const oldTotal = editingBook.totalCopies ?? newTotalCopies;
    const oldAvailable = editingBook.availableCopies ?? oldTotal;
    const diff = newTotalCopies - oldTotal;
    const newAvailableCopies = Math.max(0, oldAvailable + diff);

    const updatedData = {
      title: String(formData.get("title") ?? "").trim(),
      author: String(formData.get("author") ?? "").trim(),
      category: String(formData.get("category") ?? "Fiction"),
      image: String(formData.get("image") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
      totalCopies: newTotalCopies,
      availableCopies: newAvailableCopies,
    };

    try {
      const headers = await getAuthHeaders();
      if (!("Authorization" in headers)) {
        throw new Error("Session expired. Please log in again.");
      }

      const res = await fetch(`${API_URL}/books/${editingBook._id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(updatedData),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.msg || "Failed to update book.");
      }

      setMyBooks((prev) =>
        prev.map((b) =>
          b._id === editingBook._id ? { ...b, ...updatedData } : b
        )
      );
      toast.success("Book updated successfully!");
      setEditingBook(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook || actionLoading) return;
    setActionLoading(true);

    try {
      const headers = await getAuthHeaders();
      if (!("Authorization" in headers)) {
        throw new Error("Session expired. Please log in again.");
      }

      const res = await fetch(`${API_URL}/books/${deletingBook._id}`, {
        method: "DELETE",
        headers,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.msg || "Failed to delete book.");
      }

      setMyBooks((prev) => prev.filter((b) => b._id !== deletingBook._id));
      toast.success("Book deleted.");
      setDeletingBook(null);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setActionLoading(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold text-base-content">
          My Added Books
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Manage, update, or remove the books you have shared with BookNook.
        </p>
      </div>

      {myBooks.length === 0 ? (
        <div className="rounded-3xl border border-base-300 bg-base-200 p-12 text-center">
          <p className="text-base-content/70">
            You haven&apos;t added any books yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-base-300 bg-base-200 shadow-sm">
          <table className="table">
            <thead className="bg-base-300/40 text-base-content">
              <tr>
                <th>Cover</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Copies</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {myBooks.map((book) => {
                const available = book.availableCopies ?? book.totalCopies ?? 1;
                const total = book.totalCopies ?? available;
                return (
                  <tr key={book._id} className="hover:bg-base-100/60">
                    <td>
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-14 w-11 rounded-lg object-cover border border-base-300"
                      />
                    </td>
                    <td className="font-serif font-bold text-base-content">
                      {book.title}
                    </td>
                    <td className="text-base-content/70">{book.author}</td>
                    <td>
                      <span className="rounded-full bg-[#7A203B]/10 px-3 py-1 text-xs font-semibold text-[#7A203B]">
                        {book.category}
                      </span>
                    </td>
                    <td className="text-xs font-semibold text-base-content/80">
                      {available} / {total}
                    </td>
                    <td className="text-right space-x-2">
                      <button
                        onClick={() => setEditingBook(book)}
                        className="btn btn-sm rounded-full border border-base-300 bg-base-100 text-base-content hover:border-[#7A203B] hover:text-[#7A203B]"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => setDeletingBook(book)}
                        className="btn btn-sm rounded-full border-none bg-red-600 hover:bg-red-700 text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Book Modal */}
      {editingBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg rounded-3xl bg-base-200 p-6 sm:p-8 shadow-2xl border border-base-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl font-bold text-base-content">
                Edit Book
              </h2>
              <button
                onClick={() => setEditingBook(null)}
                className="btn btn-ghost btn-sm btn-circle"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateBook} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={editingBook.title}
                  required
                  className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-base-content">
                    Author
                  </label>
                  <input
                    type="text"
                    name="author"
                    defaultValue={editingBook.author}
                    required
                    className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-base-content">
                    Category
                  </label>
                  <select
                    name="category"
                    defaultValue={editingBook.category}
                    className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                  >
                    <option value="Fiction">Fiction</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Kids">Kids</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-base-content">
                    Total Copies
                  </label>
                  <input
                    type="number"
                    name="totalCopies"
                    min={1}
                    defaultValue={editingBook.totalCopies ?? 1}
                    required
                    className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content">
                  Image URL
                </label>
                <input
                  type="url"
                  name="image"
                  defaultValue={editingBook.image}
                  required
                  className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editingBook.description}
                  required
                  className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBook(null)}
                  className="btn flex-1 rounded-full border border-base-300 bg-base-100 text-base-content"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="btn flex-1 rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white"
                >
                  {actionLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Confirm Delete Modal */}
      {deletingBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-3xl bg-base-200 p-6 sm:p-8 shadow-2xl border border-base-300 text-center space-y-4">
            <h3 className="font-serif text-2xl font-bold text-base-content">
              Delete this book?
            </h3>
            <p className="text-sm text-base-content/70">
              Are you sure you want to permanently delete{" "}
              <strong className="text-base-content">{deletingBook.title}</strong>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeletingBook(null)}
                className="btn flex-1 rounded-full border border-base-300 bg-base-100 text-base-content"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={actionLoading}
                className="btn flex-1 rounded-full border-none bg-red-600 hover:bg-red-700 text-white"
              >
                {actionLoading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}