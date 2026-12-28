
"use client";

import { useState } from "react";

export default function Toggle() {

  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg text-center">

        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Show & Hide Message
        </h1>

        <button
          onClick={() => setShowMessage(!showMessage)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
        >
          {showMessage ? "Hide Message" : "Show Message"}
        </button>

        {showMessage && (
          <div className="mt-6 bg-blue-100 border border-blue-300 p-5 rounded-lg">

            <h2 className="text-xl font-bold text-blue-900 mb-2">
              Hello, Welcome to NextLearn
            </h2>

            <p className="text-gray-700">
              Innversion Technolab is the company 
              where i started my corporate life journey
            </p>

          </div>
        )}

      </div>

    </div>
  );
}
