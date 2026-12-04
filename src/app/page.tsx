import Link from "next/link";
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

// Fetch latest 6 books from Express Backend
async function getLatestBooks(): Promise<Book[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, {
      cache: "no-store", // Always fetch fresh arrivals
    });

    if (!res.ok) return [];

    const books: Book[] = await res.json();
    // Ensure newest first (fallback sort if backend returns all books) and limit to 6
    return books.slice(0, 6);
  } catch (error) {
    console.error("Failed to fetch latest books:", error);
    return [];
  }
}

const categories = [
  { name: "Fiction", count: "Novels & Stories", icon: Sparkles },
  { name: "Science", count: "Discovery & Tech", icon: Atom },
  { name: "History", count: "Past & Civilizations", icon: Landmark },
  { name: "Kids", count: "Illustrated & Young Readers", icon: Baby },
  { name: "Others", count: "Biographies, Art & More", icon: Layers },
];

export default async function HomePage() {
  const latestBooks = await getLatestBooks();

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Banner / Slider */}
      <HeroSlider />

      {/* 2. New Arrivals (Dynamic - Latest 6 Books) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
            New Arrivals
          </h2>
          <p className="text-base-content/70 leading-relaxed">
            Freshly added titles from our community members. Grab one before someone else does!
          </p>
        </div>

        {latestBooks.length === 0 ? (
          <div className="text-center py-12 bg-base-200 rounded-2xl">
            <p className="text-base-content/70">No books available right now. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestBooks.map((book) => (
              <div
                key={book._id}
                className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                {/* Uniform Image Container */}
                <figure className="h-64 w-full overflow-hidden bg-base-200">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </figure>

                {/* Equal Height Card Body */}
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
        )}

        {/* See All Books Button */}
        <div className="text-center mt-12">
          <Link
            href="/books"
            className="btn btn-primary px-8 rounded-full font-semibold shadow-sm"
          >
            See All Books
          </Link>
        </div>
      </section>

      {/* 3. Extra Section 1: How Borrowing Works */}
      <section className="bg-base-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
              How Borrowing Works
            </h2>
            <p className="text-base-content/70 leading-relaxed">
              Getting started with BookNook takes less than a minute. Follow three simple steps to borrow or share.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <UserCheck className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">1. Create an Account</h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Sign up with your email or Google account to unlock borrowing privileges and list your own books.
              </p>
            </div>

            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">2. Pick & Borrow</h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Browse our catalog, open any book&apos;s details page, and confirm your borrow request in one click.
              </p>
            </div>

            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Repeat className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">3. Read & Return</h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Track all your active reads under &ldquo;My Borrows&rdquo; and return them when you&apos;re finished.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Extra Section 2: Top Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
            Explore by Category
          </h2>
          <p className="text-base-content/70 leading-relaxed">
            Jump straight into the genres that spark your curiosity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.name}
                href="/books"
                className="card bg-base-100 border border-base-300 p-6 text-center items-center hover:border-primary hover:shadow-md transition-all h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-3">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold">{cat.name}</h3>
                <p className="text-xs text-base-content/60 mt-1">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}