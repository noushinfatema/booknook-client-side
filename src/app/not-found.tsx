import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center space-y-5">
      <span className="rounded-full bg-[#7A203B]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#7A203B]">
        404 Error
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A]">
        Page Not Found
      </h1>
      <p className="max-w-md text-sm text-[#666666] leading-relaxed">
        Looks like this chapter hasn&apos;t been written yet, or the page you
        are looking for was moved to another shelf.
      </p>
      <Link
        href="/"
        className="btn rounded-full border-none bg-[#7A203B] hover:bg-[#5E172C] text-white px-8"
      >
        Back to Home
      </Link>
    </div>
  );
}