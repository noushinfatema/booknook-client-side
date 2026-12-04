"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
}

export default function AllBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "BookNook | All Books";
    fetch(`${API_URL}/books`)
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1A1A1A]">
          All Library Books
        </h1>
        <p className="text-sm text-[#666666] leading-relaxed">
          Browse every title shared by our community. Click any book to view
          full details or borrow it.
        </p>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#E5E4E0]">
          <p className="text-[#666666]">No books found in the library yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book) => (
            <div
              key={book._id}
              className="card bg-white border border-[#E5E4E0] shadow-sm hover:shadow-md transition-shadow flex flex-col h-full rounded-2xl overflow-hidden"
            >
              <figure className="h-64 w-full overflow-hidden bg-gray-100">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </figure>

              <div className="card-body flex flex-col justify-between flex-grow p-6">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#7A203B]/10 px-3 py-1 text-xs font-semibold text-[#7A203B]">
                    {book.category}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#1A1A1A] line-clamp-1">
                    {book.title}
                  </h2>
                  <p className="text-sm text-[#666666]">
                    by <span className="font-medium text-[#1A1A1A]">{book.author}</span>
                  </p>
                </div>

                <div className="pt-4 mt-auto">
                  <Link
                    href={`/books/${book._id}`}
                    className="btn w-full rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white font-semibold"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}