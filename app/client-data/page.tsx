"use client"; // This file runs on the client side because it uses hooks

import { useEffect, useState } from "react";
import Link from "next/link";

// This type defines the structure for each post (id, title, body)
type Post = {
  id: number;
  title: string;
  body: string;
};

export default function ClientDataPage() {
  // State for the list of posts
  const [posts, setPosts] = useState<Post[]>([]);

  // State for tracking if data is loading
  const [isLoading, setIsLoading] = useState(false);

  // State for tracking any error that occurs during fetching
  const [error, setError] = useState<string | null>(null);

  // useEffect runs only once when the component loads
  useEffect(() => {
    
    // This function fetches posts from the public API
    async function fetchPosts() {
      setIsLoading(true);   // Set loading true before starting fetch
      setError(null);       // Clear any previous error

      try {
        // Fetch data from the JSONPlaceholder posts API
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
       
        // If the response is not OK, throw an error
        if (!response.ok) throw new Error("Failed to fetch posts.");
       
        // Parse the response as JSON
        const data = await response.json();
        
        // Save the data into state
        setPosts(data);
      } catch {
        
        // If an error occurs, set the error message
        setError("Error fetching posts.");
      } finally {
        
        // Always set loading to false when done
        setIsLoading(false);
      }
    }
    // Call the fetch function when the page loads
    fetchPosts();
  }, []);

  return (
    // Main content area with background and centered layout
    <main className="min-h-screen flex flex-col items-center bg-[#121826] text-white py-8 px-2">

      {/* Assignment Title at the top of the page */}
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-yellow-400 text-center mb-2 drop-shadow-xl tracking-tight max-w-[85%]">
        Assignment 3: Client-Side Data Fetching (App Router)
      </h1>

      {/* Page heading to show which page is open */}
      <div className="text-3xl md:text-4xl font-extrabold text-blue-300 text-center mb-7 drop-shadow">
        Client Data Page
      </div>

      {/* Back to Home button */}
      <div className="mb-6 flex justify-center">
        <Link
          href="/"
          className="bg-blue-200 hover:bg-pink-200 text-blue-900 hover:text-red-500 px-5 py-2 rounded-xl font-semibold shadow transition-colors duration-200 border-2 border-blue-900"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Show loading message if posts are still being fetched */}

      {isLoading && <p className="text-yellow-300 text-lg font-semibold">Loading...</p>}

      {/* Show error message if there was an error fetching */}
      {error && <p className="text-red-400 text-lg font-semibold">{error}</p>}

      {/* Show the list of posts only if not loading and there is no error */}
      {!isLoading && !error && (
        <ul className="w-full max-w-5xl flex flex-col gap-6">
          {posts.map((post) => (
            <li
              key={post.id}
              className="rounded-2xl border border-gray-700 shadow-lg p-0 bg-gray-900/90 transition 
                hover:scale-[1.02] hover:shadow-2xl hover:border-blue-400 duration-200"
            >
              
              <div className="rounded-t-2xl bg-gray-200 px-6 py-3">
                <span className="text-red-600 font-bold text-lg">{post.title}</span>
              </div>

              {/* Post description/body section */}
              <div className="rounded-b-2xl bg-blue-950 text-gray-100 px-6 py-4 text-md">
                {post.body}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
