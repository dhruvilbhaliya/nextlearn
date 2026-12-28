
import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          About NextLearn
        </h1>

        <Image
          src="/avenger.png"
          alt="Superhero overlooking the city"
          width={600}
          height={400}
          className="rounded-xl mx-auto mb-6"
        />

        <h2 className="text-2xl font-bold text-center mb-3">
          Learning Like a Superhero!
        </h2>

        <p className="text-gray-600 text-center">
          Welcome to NextLearn! We are learning Next.js
          step by step. Every new page gives us another
          superpower in web development!
        </p>

      </div>

    </div>
  );
}
