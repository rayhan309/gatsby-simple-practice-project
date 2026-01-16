// src/pages/index.js
import * as React from "react"
import Navber from "../components/Navber"

export default function HomePage() {
  return (
    <>
    {/* <Navber />  */}
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4 text-center">
        Welcome to My Gatsby Site!
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-xl">
        This is a simple homepage built with Gatsby and Tailwind CSS. Edit 
        <code className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded mx-1">src/pages/index.js</code> 
        to customize this page.
      </p>

      <button className="btn btn-outline btn-primary">by</button>
    </main> 

    </>
  )
}

export const Head = () => (
  <>
    <title>Home Page</title>
    <meta
      name="description"
      content="This is a simple homepage built with Gatsby and Tailwind CSS. Welcome to my site!"
    />
  </>
)
