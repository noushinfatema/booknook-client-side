"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { User, Calendar, Tag, BookOpen, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

interface BookDetail {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  totalCopies?: number;
  availableCopies?: number;
  userName: string;
  userEmail: string;
  createdAt?: string;
}

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>();
  const bookId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [borrowing, setBorrowing] = useState(false);
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split("T")[0];
  });

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(`/login?callbackUrl=/books/${bookId ?? ""}`);
      return;
    }

    if (!session?.user || !bookId) return;

    let isMounted = true;

    (async () => {
      try {
        const headers = await getAuthHeaders();
        if (!("Authorization" in headers)) {
          throw new Error("Session expired. Please log in again.");
        }

        const res = await fetch(`${API_URL}/books/${bookId}`, { headers });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.message || data.msg || "Book not found.");
        }

        if (isMounted) {
          setBook(data);
          document.title = `BookNook | ${data.title}`;
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          toast.error(
            err instanceof Error ? err.message : "Unable to load book details."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [isPending, session, bookId, router]);

  const copiesLeft = book ? (book.availableCopies ?? book.totalCopies ?? 0) : 0;

  const handleConfirmBorrow = async (e: FormEvent) => {
    e.preventDefault();
    if (!book || !session?.user || borrowing) return;

    setBorrowing(true);
    try {
      const headers = await getAuthHeaders();
      if (!("Authorization" in headers)) {
        throw new Error("Session expired. Please log in again.");
      }

      const borrowPayload = {
        bookId: book._id,
        bookTitle: book.title,
        bookImage: book.image,
        userEmail: session.user.email,
        borrowDate: new Date().toISOString().split("T")[0],
        returnDate,
      };

      const res = await fetch(`${API_URL}/borrows`, {
        method: "POST",
        headers,
        body: JSON.stringify(borrowPayload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.msg || "Failed to borrow book.");
      }

      // Decrement local available copies immediately in UI
      setBook((prev) =>
        prev
          ? {
              ...prev,
              availableCopies: Math.max(
                0,
                (prev.availableCopies ?? prev.totalCopies ?? 1) - 1
              ),
            }
          : prev
      );

      toast.success(`You borrowed "${book.title}"!`);
      setIsModalOpen(false);
      router.push("/my-borrows");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Borrow failed.");
    } finally {
      setBorrowing(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-20">
        <p className="text-base-content/70">Book not found.</p>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 rounded-3xl border border-base-300 bg-base-200 p-6 sm:p-10 shadow-sm">
        {/* Book Cover */}
        <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 h-[420px]">
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Book Info */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A203B]/10 px-3.5 py-1 text-xs font-semibold text-[#7A203B]">
                <Tag className="w-3.5 h-3.5" />
                {book.category}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${
                  copiesLeft > 0
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                {copiesLeft > 0
                  ? `${copiesLeft} ${copiesLeft === 1 ? "Copy" : "Copies"} Available`
                  : "0 Copies Available"}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-base-content">
              {book.title}
            </h1>

            <p className="text-base text-base-content/70">
              Written by{" "}
              <span className="font-semibold text-base-content">
                {book.author}
              </span>
            </p>

            <p className="text-sm text-base-content/80 leading-relaxed pt-3 border-t border-base-300">
              {book.description}
            </p>

            <div className="rounded-2xl bg-base-100 border border-base-300 p-4 space-y-1.5 text-xs text-base-content/70">
              <p className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#7A203B]" />
                <span>
                  Shared by{" "}
                  <strong className="text-base-content">{book.userName}</strong>{" "}
                  ({book.userEmail})
                </span>
              </p>
              {book.createdAt && (
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#7A203B]" />
                  <span>
                    Added on {new Date(book.createdAt).toLocaleDateString()}
                  </span>
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            disabled={copiesLeft <= 0}
            className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold py-3 disabled:bg-base-300 disabled:text-base-content/40 disabled:cursor-not-allowed"
          >
            {copiesLeft <= 0 ? "Not Available" : "Borrow This Book"}
          </button>
        </div>
      </div>

      {/* Borrow Modal */}
      {isModalOpen && session?.user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-3xl bg-base-200 p-6 sm:p-8 shadow-2xl border border-base-300">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl font-bold text-base-content">
                Borrow Book
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="btn btn-ghost btn-sm btn-circle"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBorrow} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content/70">
                  Borrower Name
                </label>
                <input
                  type="text"
                  value={session.user.name || ""}
                  readOnly
                  className="w-full rounded-xl border border-base-300 bg-base-300/50 px-4 py-2.5 text-sm text-base-content/70 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content/70">
                  Borrower Email
                </label>
                <input
                  type="email"
                  value={session.user.email || ""}
                  readOnly
                  className="w-full rounded-xl border border-base-300 bg-base-300/50 px-4 py-2.5 text-sm text-base-content/70 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-base-content">
                  Return Date
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl border border-base-300 bg-base-100 px-4 py-2.5 text-sm text-base-content outline-none focus:border-[#7A203B]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn flex-1 rounded-full border border-base-300 bg-base-100 text-base-content"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={borrowing}
                  className="btn flex-1 rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white"
                >
                  {borrowing ? "Confirming..." : "Confirm Borrow"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}