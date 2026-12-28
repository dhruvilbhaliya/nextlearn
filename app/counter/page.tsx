
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-2xl mx-auto space-y-8">

        {/* Counter Section */}
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">

          <h1 className="text-3xl font-bold text-gray-900 mb-5">
            Counter App
          </h1>

          <h2 className="text-5xl font-bold text-blue-700 mb-8">
            {count}
          </h2>

          <div className="flex flex-wrap justify-center gap-4">

            <button
              onClick={() => setCount((prev) => prev + 1)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-3 rounded-lg"
            >
              Increase (+)
            </button>

            <button
              onClick={() => setCount((prev) => prev - 1)}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-lg"
            >
              Decrease (-)
            </button>

            <button
              onClick={() => setCount(0)}
              className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-5 py-3 rounded-lg"
            >
              Reset
            </button>

          </div>
        </div>

        {/* Live Input Section */}
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">

          <h1 className="text-2xl font-bold text-gray-900 mb-5">
            Live Name Input
          </h1>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full bg-white text-gray-900 text-base border-2 border-gray-300 placeholder-gray-400 p-4 rounded-lg focus:outline-none focus:border-blue-600"
          />

          <h2 className="text-2xl font-bold text-blue-700 mt-6 break-all">
            Hello, {name || "Guest"}!
          </h2>

        </div>

      </div>
    </div>
  );
}
