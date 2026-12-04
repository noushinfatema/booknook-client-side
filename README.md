Project Name :  📚 BookNook — Client

Live Site: [https://booknook-library.vercel.app](https://booknook-library.vercel.app) *

BookNook is a community-driven online library platform where readers can share books from their personal collections, explore titles across genres, and borrow or return copies effortlessly.

## ✨ Key Features

* Authentication & Server-Side Route Protection: Supports Email/Password and Google OAuth sign-in via BetterAuth, combined with Next.js `proxy.ts` route protection and JWT-authenticated API requests.
* Real-Time Copy Availability: Displays live `availableCopies` counts on book cards and details pages, automatically disabling borrowing when all copies are checked out.
* Personal Library & Borrow Management: Authenticated users can add books with live cover URL previews, edit or delete their shared titles in **My Books**, and track or return loans in **My Borrows**.
* Genre Filtering via URL Query Parameters: Browse the entire catalog or filter books by category (*Fiction*, *Science*, *History*, *Kids*, and *Others*) using clean URL search params.
* Adaptive Dark & Light Theme Support: Built with Tailwind CSS and DaisyUI semantic tokens for smooth switching between light and dark reading modes across desktop and mobile devices.
* User Profile Customization: Allows members to view their account details and update their display name and profile avatar URL from **My Profile**.

## 🛠️ Tech Stack

* **Framework:** Next.js 16 (App Router), React, TypeScript
* **Styling:** Tailwind CSS, DaisyUI, Lucide React
* **Auth & Notifications:** BetterAuth (`jwtClient` plugin), React Hot Toast

## 🚀 Local Setup

1. Install dependencies:
   ```bash
   npm install