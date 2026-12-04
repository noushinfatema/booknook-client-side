"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { API_URL, getAuthHeaders } from "@/lib/api";

interface BorrowItem {
  _id: string;
  bookId: string;
  bookTitle: string;
  bookImage: string;
  userEmail: string;
  borrowDate: string;
  returnDate: string;
}

export default function MyBorrowsPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [borrows, setBorrows] = useState<BorrowItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState<string | null>(null);

  useEffect(() => {
    document.title = "BookNook | My Borrows";
    if (!isPending && !session?.user) {
      router.replace("/login?callbackUrl=/my-borrows");
      return;
    }

    if (!session?.user) return;

    let isMounted = true;

    (async () => {
      try {
        const headers = await getAuthHeaders();
        if (!("Authorization" in headers)) {
          throw new Error("Session expired. Please log in again.");
        }

        const res = await fetch(`${API_URL}/borrows`, { headers });
        const data = await res.json().catch(() => []);
        if (!res.ok) {
          throw new Error(data.message || data.msg || "Failed to load borrows.");
        }

        if (isMounted) {
          setBorrows(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          toast.error(
            err instanceof Error ? err.message : "Could not load borrowed books."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [isPending, session, router]);

  const handleReturnBook = async (borrowId: string, title: string) => {
    if (returningId) return;
    setReturningId(borrowId);

    try {
      const headers = await getAuthHeaders();
      if (!("Authorization" in headers)) {
        throw new Error("Session expired. Please log in again.");
      }

      const res = await fetch(`${API_URL}/borrows/${borrowId}`, {
        method: "DELETE",
        headers,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.msg || "Failed to return book.");
      }

      setBorrows((prev) => prev.filter((item) => item._id !== borrowId));
      toast.success(`Returned "${title}"!`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Return failed.");
    } finally {
      setReturningId(null);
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
          My Borrowed Books
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Track your active borrowed books and return them once you finish
          reading.
        </p>
      </div>

      {borrows.length === 0 ? (
        <div className="rounded-3xl border border-base-300 bg-base-200 p-12 text-center">
          <p className="text-base-content/70">
            You don&apos;t have any borrowed books right now.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-base-300 bg-base-200 shadow-sm">
          <table className="table">
            <thead className="bg-base-300/40 text-base-content">
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Borrow Date</th>
                <th>Return Date</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {borrows.map((item) => (
                <tr key={item._id} className="hover:bg-base-100/60">
                  <td>
                    <img
                      src={item.bookImage}
                      alt={item.bookTitle}
                      className="h-14 w-11 rounded-lg object-cover border border-base-300"
                    />
                  </td>
                  <td className="font-serif font-bold text-base-content">
                    {item.bookTitle}
                  </td>
                  <td className="text-sm text-base-content/70">
                    {item.borrowDate}
                  </td>
                  <td className="text-sm text-base-content/70">
                    {item.returnDate}
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => handleReturnBook(item._id, item.bookTitle)}
                      disabled={returningId === item._id}
                      className="btn btn-sm rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white px-5"
                    >
                      {returningId === item._id ? "Returning..." : "Return Book"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}