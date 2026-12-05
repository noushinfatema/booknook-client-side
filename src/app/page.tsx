import { Suspense } from "react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import HeroSlider from "@/components/HeroSlider";
import { BookOpen, UserCheck, Repeat, Sparkles, Atom, Landmark, Baby, Layers } from "lucide-react";

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  createdAt?: string;
}

async function getLatestBooks(): Promise<Book[]> {
  try {
    const res = await fetch(`${process.env.API_URL}/books`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const books: Book[] = await res.json();
    return books.slice(0, 6);
  } catch (error) {
    unstable_rethrow(error); // Let Next.js handle prerender signals
    console.error("Failed to fetch latest books:", error);
    return [];
  }
}

async function LatestBooksGrid() {
  const latestBooks = await getLatestBooks();

  if (latestBooks.length === 0) {
    return (
      <div className="text-center py-12 bg-base-200 rounded-2xl">
        <p className="text-base-content/70">No books available right now. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {latestBooks.map((book) => (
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
                by <span className="font-medium text-base-content">{book.author}</span>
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

function BooksSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3].map((n) => (
        <div key={n} className="skeleton h-96 w-full rounded-2xl" />
      ))}
    </div>
  );
}

const categories = [
  { name: "Fiction", count: "Novels & Stories", icon: Sparkles },
  { name: "Science", count: "Discovery & Tech", icon: Atom },
  { name: "History", count: "Past & Civilizations", icon: Landmark },
  { name: "Kids", count: "Illustrated & Young Readers", icon: Baby },
  { name: "Others", count: "Biographies, Art & More", icon: Layers },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      <HeroSlider />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
            New Arrivals
          </h2>
          <p className="text-base-content/70 leading-relaxed">
            Freshly added titles from our community members. Grab one before someone else does!
          </p>
        </div>

        <Suspense fallback={<BooksSkeleton />}>
          <LatestBooksGrid />
        </Suspense>

        <div className="text-center mt-12">
          <Link
            href="/books"
            className="btn btn-primary px-8 rounded-full font-semibold shadow-sm"
          >
            See All Books
          </Link>
        </div>
      </section>

      {/* ... Keep "How Borrowing Works" and "Explore by Category" sections unchanged ... */}
    </div>
  );
}