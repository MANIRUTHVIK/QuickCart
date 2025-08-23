import Image from "next/image";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="flex-1 h-screen overflow-scroll  flex flex-col justify-center items-center   text-sm">
      <h2 className="text-lg font-medium">Not Found</h2>
      <p className="text-gray-500">
        The page you are looking for does not exist.
      </p>
      <button className="bg-white border-black border-solid px-5 py-2 rounded-full text-xs sm:text-sm">
        <Link href="/" className="text-orange-600 font-medium">
          Go to Home
        </Link>
      </button>
      <br />
      <Image
        src="https://res.cloudinary.com/dosz4fxdk/image/upload/v1755920891/Not_Found-removebg-preview_b3oklg.png"
        alt="not found"
        width={400}
        height={400}
      />
    </div>
  );
};

export default Page;

// app/not-found.tsx
// import Image from "next/image";
// import Link from "next/link";

// export default function NotFoundPage() {
//   return (
//     <div className="flex flex-col justify-center items-center h-screen text-center px-4">
//       <h2 className="text-lg font-medium text-gray-800">
//         404 - Page Not Found
//       </h2>

//       <Image
//         src="https://res.cloudinary.com/dosz4fxdk/image/upload/v1755920891/Not_Found-removebg-preview_b3oklg.png"
//         alt="Not Found Illustration"
//         width={400}
//         height={400}
//         className="my-6"
//       />

//       <p className="text-black text-2xl mb-4">
//         Whoops! That page doesn’t exist.
//       </p>

//       <Link
//         href="/"
//         className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full text-sm transition"
//       >
//         Go to Home
//       </Link>
//     </div>
//   );
// }
