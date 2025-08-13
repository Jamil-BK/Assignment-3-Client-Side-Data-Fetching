import Image from "next/image";
import Link from "next/link";

// Home page for Assignment 3.
// This page displays the assignment title, header image, and a link to the client data page.
export default function Home() {
  return (

    // Main section with black background and centered content.
    <main className="min-h-screen flex flex-col items-center bg-black text-white px-2 pt-4">


      {/* Header image at the top, 85% width, centered on the page */}
      <div className="w-full flex justify-center mb-2">
        <Image
          src="/img1.png"
          alt="Header"
          width={1200}
          height={250}
          className="rounded-2xl shadow-lg"
          style={{ width: "85%", height: "auto", marginTop: 0, maxWidth: 1200, minWidth: 220 }}
          priority
        />
      </div>


      {/* Assignment title, large and bold, under the image */}
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-yellow-400 text-center mb-10 mt-4 drop-shadow-xl tracking-tight max-w-[85%]">
        Assignment 3: Client-Side Data Fetching (App Router)
      </h1>


      {/* Main content box with a hover effect for visual interest */}
      <div
        className="
          w-[85%] max-w-4xl min-h-[350px]
          bg-[#121826] hover:bg-green-900
          rounded-2xl shadow-xl border-2 border-orange-400
          flex flex-col justify-center items-center
          transition-colors duration-300
        "
        style={{ margin: "0 auto" }}
      >
        {/* This box holds all content */}
        <div className="flex flex-col items-center justify-center w-full h-full">


          {/* Subtitle welcoming the user */}
          <h2 className="text-3xl font-extrabold mb-4 text-orange-400 text-center drop-shadow">
            Welcome to the Demo!
          </h2>


          {/* Instructional message for the user */}
          <p className="text-md mb-7 text-yellow-200 text-center">
            Click the button below to go to the Client Data Page.
          </p>

          {/* Navigation button to the client data page, with hover effect */}
          <Link
            href="/client-data"
            className="bg-orange-500 hover:bg-yellow-400 hover:text-black text-white font-bold px-8 py-3 rounded-xl shadow-lg text-lg transition duration-200"
          >
            Go to Client Data Page
          </Link>
        </div>
      </div>
    </main>
  );
}
