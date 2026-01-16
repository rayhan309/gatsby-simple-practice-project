// src/pages/404.js
import React from "react";
import { Link } from "gatsby";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-8">Oops! The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Go back home
      </Link>
    </div>
  );
}


export const Head = () => (
  <>
    <title>Not Found</title>
    <meta
      name="description"
      content="The page you are looking for does not exist. Return to the homepage to continue browsing."
    />
  </>
)
