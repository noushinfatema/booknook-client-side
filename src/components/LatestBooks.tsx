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

export default function LatestBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetch(`${API_URL}/books`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (isMounted) {
          setBooks(Array.isArray(data) ? data.slice(0, 6) : []);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch latest books:", err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className="skeleton h-96 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12 bg-base-200 rounded-2xl">
        <p className="text-base-content/70">
          No books available right now. Check back soon!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {books.map((book) => (
        <div
          key={book._id}
          className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
        >
          <figure className="h-64 w-full overflow-hidden bg-base-200">
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </figure>

          <div className="card-body flex flex-col justify-between flex-grow p-6">
            <div className="space-y-2">
              <span className="badge badge-secondary badge-outline text-xs font-medium">
                {book.category}
              </span>
              <h3 className="card-title font-serif text-xl font-bold line-clamp-1">
                {book.title}
              </h3>
              <p className="text-sm text-base-content/70">
                by{" "}
                <span className="font-medium text-base-content">
                  {book.author}
                </span>
              </p>
            </div>

            <div className="card-actions pt-4 mt-auto">
              <Link
                href={`/books/${book._id}`}
                className="btn btn-primary w-full rounded-full font-semibold"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}