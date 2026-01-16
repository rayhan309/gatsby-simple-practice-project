// src/pages/about.js
import React from 'react';

const AboutPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-20">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6 text-center">
        About Us
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl text-center">
        This is the About page of your Gatsby site. You can use this page to 
        describe your project, team, or anything else you want visitors to know.
      </p>
    </main>
  );
};

export default AboutPage;

export const Head = () => (
  <>
    <title>About Page</title>
    <meta
      name="description"
      content="Learn more about this Gatsby site and the team behind it."
    />
  </>
);
