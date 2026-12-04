"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { API_URL } from "@/lib/api";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  totalCopies?: number;
  availableCopies?: number;
}

const categoryFilters = ["All", "Fiction", "Science", "History", "Kids", "Others"];

function AllBooksContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title =
      activeCategory === "All"
        ? "BookNook | All Books"
        : `BookNook | ${activeCategory} Books`;

    let isMounted = true;

    (async () => {
      try {
        const res = await fetch(`${API_URL}/books`);
        if (!res.ok) throw new Error("Failed to fetch books.");
        const data = await res.json();
        if (isMounted) {
          setBooks(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          toast.error("Could not load library books.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [activeCategory]);

  const filteredBooks =
    activeCategory.toLowerCase() === "all"
      ? books
      : books.filter(
          (b) => b.category?.toLowerCase() === activeCategory.toLowerCase()
        );

  const handleCategorySelect = (cat: string) => {
    if (cat === "All") {
      router.push("/books");
    } else {
      router.push(`/books?category=${encodeURIComponent(cat)}`);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#7A203B]" />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
          {activeCategory === "All"
            ? "All Library Books"
            : `${activeCategory} Books`}
        </h1>
        <p className="text-sm text-base-content/70 leading-relaxed">
          Browse every title shared by our community. Click any book to view
          full details or borrow it.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {categoryFilters.map((cat) => {
          const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
          return (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#7A203B] text-white shadow-sm"
                  : "bg-base-200 border border-base-300 text-base-content hover:border-[#7A203B]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="text-center py-16 bg-base-200 rounded-3xl border border-base-300 space-y-3">
          <p className="text-base-content/70">
            No books found in{" "}
            <span className="font-semibold">{activeCategory}</span> yet.
          </p>
          {activeCategory !== "All" && (
            <button
              onClick={() => handleCategorySelect("All")}
              className="btn btn-sm rounded-full border-none bg-[#7A203B] text-white px-6"
            >
              Show All Books
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.map((book) => {
            const copiesLeft = book.availableCopies ?? book.totalCopies ?? 0;
            return (
              <div
                key={book._id}
                className="card bg-base-200 border border-base-300 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full rounded-2xl overflow-hidden"
              >
                <figure className="h-64 w-full overflow-hidden bg-base-300">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </figure>

                <div className="card-body flex flex-col justify-between flex-grow p-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-[#7A203B]/10 px-3 py-1 text-xs font-semibold text-[#7A203B]">
                        {book.category}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          copiesLeft > 0 ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {copiesLeft > 0
                          ? `${copiesLeft} available`
                          : "Out of stock"}
                      </span>
                    </div>

                    <h2 className="font-serif text-xl font-bold text-base-content line-clamp-1">
                      {book.title}
                    </h2>
                    <p className="text-sm text-base-content/70">
                      by{" "}
                      <span className="font-medium text-base-content">
                        {book.author}
                      </span>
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
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function AllBooksPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <span className="loading loading-spinner loading-lg text-[#7A203B]" />
        </div>
      }
    >
      <AllBooksContent />
    </Suspense>
  );
}