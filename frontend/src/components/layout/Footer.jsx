"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center text-sm text-gray-600 py-4 mt-auto">
      <div className="max-w-7xl mx-auto">
        © {new Date().getFullYear()} Jatin Prajapati. All rights reserved.
      </div>
    </footer>
  );
}
