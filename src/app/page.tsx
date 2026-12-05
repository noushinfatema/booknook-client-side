import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import LatestBooks from "@/components/LatestBooks";
import {
  BookOpen,
  UserCheck,
  Repeat,
  Sparkles,
  Atom,
  Landmark,
  Baby,
  Layers,
} from "lucide-react";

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
            Freshly added titles from our community members. Grab one before
            someone else does!
          </p>
        </div>

        <LatestBooks />

        <div className="text-center mt-12">
          <Link
            href="/books"
            className="btn btn-primary px-8 rounded-full font-semibold shadow-sm"
          >
            See All Books
          </Link>
        </div>
      </section>

      <section className="bg-base-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-base-content">
              How Borrowing Works
            </h2>
            <p className="text-base-content/70 leading-relaxed">
              Getting started with BookNook takes less than a minute. Follow
              three simple steps to borrow or share.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <UserCheck className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">
                1. Create an Account
              </h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Sign up with your email or Google account to unlock borrowing
                privileges and list your own books.
              </p>
            </div>

            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">
                2. Pick &amp; Borrow
              </h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Browse our catalog, open any book&apos;s details page, and
                confirm your borrow request in one click.
              </p>
            </div>

            <div className="card bg-base-100 p-8 border border-base-300 shadow-sm text-center items-center h-full">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Repeat className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">
                3. Read &amp; Return
              </h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                Track all your active reads under &ldquo;My Borrows&rdquo; and
                return them when you&apos;re finished.
              </p>
            </div>
          </div>
        </div>
      </section>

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
                href={`/books?category=${encodeURIComponent(cat.name)}`}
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