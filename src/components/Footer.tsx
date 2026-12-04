import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#161616] text-white mt-24">
      {/* Deep Wavy Torn-Paper Top Edge */}
      <div className="w-full overflow-hidden leading-none bg-[#FAF9F6] -mb-px">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-24 sm:h-32 md:h-40 block"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Heavy Torn-Paper Fiber Displacement Filter */}
            <filter id="heavy-paper-tear" x="-10%" y="-25%" width="120%" height="150%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.025"
                numOctaves="6"
                seed="8"
                result="coarseNoise"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.09"
                numOctaves="4"
                seed="21"
                result="fineFiber"
              />
              <feComposite
                in="coarseNoise"
                in2="fineFiber"
                operator="arithmetic"
                k1="0"
                k2="0.75"
                k3="0.25"
                k4="0"
                result="combinedNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="combinedNoise"
                scale="42"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>

          {/* Back Torn Paper Pulp Layer (Light Gray Fiber) */}
          <path
            filter="url(#heavy-paper-tear)"
            d="M-40 110 C120 155, 250 130, 390 85 C530 40, 650 95, 790 45 C930 -5, 1060 125, 1190 135 C1310 145, 1390 60, 1480 85 L1480 230 L-40 230 Z"
            fill="#DCD9D2"
          />

          {/* Middle Inner Paper Tear Shadow */}
          <path
            filter="url(#heavy-paper-tear)"
            d="M-40 128 C120 172, 250 145, 390 100 C530 55, 650 112, 790 62 C930 12, 1060 142, 1190 152 C1310 162, 1390 78, 1480 102 L1480 230 L-40 230 Z"
            fill="#B8B4AC"
          />

          {/* Foreground Charcoal Footer Tear */}
          <path
            filter="url(#heavy-paper-tear)"
            d="M-40 142 C120 185, 250 158, 390 112 C530 68, 650 125, 790 75 C930 25, 1060 155, 1190 165 C1310 175, 1390 92, 1480 115 L1480 230 L-40 230 Z"
            fill="#161616"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
          {/* Column 1: Logo & Short Description */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <svg
                width="30"
                height="30"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="40" height="40" rx="10" fill="#FFFFFF" />
                <path
                  d="M10 13.5C10 12.67 10.67 12 11.5 12H18.5C19.33 12 20 12.67 20 13.5V28C20 27.17 19.33 26.5 18.5 26.5H11.5C10.67 26.5 10 25.83 10 25V13.5Z"
                  stroke="#161616"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M30 13.5C30 12.67 29.33 12 28.5 12H21.5C20.67 12 20 12.67 20 13.5V28C20 27.17 20.67 26.5 21.5 26.5H28.5C29.33 26.5 30 25.83 30 25V13.5Z"
                  stroke="#161616"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M23.5 12V20L25.5 18.2L27.5 20V12H23.5Z"
                  fill="#7A203B"
                />
              </svg>
              <span className="font-serif text-2xl font-bold text-white">
                Book<span className="text-[#7A203B]">Nook</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              A cozy community-driven online library where readers discover,
              share, and borrow books effortlessly.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-3 text-sm text-gray-300">
            <h4 className="font-serif font-bold text-white text-lg">
              Contact Us
            </h4>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#7A203B] shrink-0" />
              <span>hello@booknook.library</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#7A203B] shrink-0" />
              <span>+880 1700-000000</span>
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#7A203B] shrink-0" />
              <span>42 Reading Lane, Booktown</span>
            </p>
          </div>

          {/* Column 3: Social Links (with New X Logo) */}
          <div className="space-y-3 md:text-right">
            <h4 className="font-serif font-bold text-white text-lg">
              Follow BookNook
            </h4>
            <p className="text-sm text-gray-400">
              Stay updated with newly added reads from our community.
            </p>
            <div className="flex items-center md:justify-end gap-3 pt-1">
              {/* New X Logo */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BookNook on X"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#7A203B] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BookNook on Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#7A203B] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BookNook on Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#7A203B] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Line */}
        <div className="pt-6 border-t border-white/10 text-center text-xs sm:text-sm text-gray-400">
          <p>© {new Date().getFullYear()} BookNook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}