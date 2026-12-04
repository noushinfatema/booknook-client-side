"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { User, Calendar, Tag, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

interface BookDetail {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  userName: string;
  userEmail: string;
  createdAt?: string;
}

export default function BookDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [borrowing, setBorrowing] = useState(false);
  const [returnDate, setReturnDate] = useState(() => {
    // Default return date: 14 days from today
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split("T")[0];
  });

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(`/login?callbackUrl=/books/${id}`);
      return;
    }

    if (session?.user && id) {
      (async () => {
        try {
          const headers = await getAuthHeaders();
          const res = await fetch(`${API_URL}/books/${id}`, { headers });
          if (!res.ok) throw new Error("Book not found");
          const data = await res.json();
          setBook(data);
          document.title = `BookNook | ${data.title}`;
        } catch (err) {
          console.error(err);
          toast.error("Unable to load book details.");
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [isPending, session, id, router]);

  const handleConfirmBorrow = async (e: FormEvent) => {
    e.preventDefault();
    if (!book || !session?.user) return;

    setBorrowing(true);
    try {
      const headers = await getAuthHeaders();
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

      if (!res.ok) throw new Error("Failed to borrow book.");

      toast.success(`You borrowed "${book.title}"!`);
      setIsModalOpen(false);
      router.push("/my-borrows");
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
        <p className="text-[#666666]">Book not found.</p>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 rounded-3xl border border-[#E5E4E0] bg-white p-6 sm:p-10 shadow-sm">
        {/* Book Cover */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E4E0] bg-[#FAF9F6] h-[420px]">
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Book Info */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A203B]/10 px-3.5 py-1 text-xs font-semibold text-[#7A203B]">
              <Tag className="w-3.5 h-3.5" />
              {book.category}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
              {book.title}
            </h1>

            <p className="text-base text-[#666666]">
              Written by{" "}
              <span className="font-semibold text-[#1A1A1A]">{book.author}</span>
            </p>

            <p className="text-sm text-[#1A1A1A]/80 leading-relaxed pt-2 border-t border-[#E5E4E0]">
              {book.description}
            </p>

            <div className="rounded-2xl bg-[#FAF9F6] border border-[#E5E4E0] p-4 space-y-1.5 text-xs text-[#666666]">
              <p className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#7A203B]" />
                <span>
                  Shared by <strong className="text-[#1A1A1A]">{book.userName}</strong> ({book.userEmail})
                </span>
              </p>
              {book.createdAt && (
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#7A203B]" />
                  <span>Added on {new Date(book.createdAt).toLocaleDateString()}</span>
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold py-3"
          >
            Borrow This Book
          </button>
        </div>
      </div>

      {/* Borrow Modal */}
      {isModalOpen && session?.user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E5E4E0]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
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
                <label className="mb-1 block text-xs font-semibold text-[#666666]">
                  Borrower Name
                </label>
                <input
                  type="text"
                  value={session.user.name || ""}
                  readOnly
                  className="w-full rounded-xl border border-[#E5E4E0] bg-gray-100 px-4 py-2.5 text-sm text-[#666666]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#666666]">
                  Borrower Email
                </label>
                <input
                  type="email"
                  value={session.user.email || ""}
                  readOnly
                  className="w-full rounded-xl border border-[#E5E4E0] bg-gray-100 px-4 py-2.5 text-sm text-[#666666]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1A1A1A]">
                  Return Date
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E4E0] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none focus:border-[#7A203B]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn flex-1 rounded-full border border-[#E5E4E0] bg-white text-[#1A1A1A]"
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