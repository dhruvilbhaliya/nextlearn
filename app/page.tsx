import Card from './Components/Card';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Welcome to Next.js Learning Project
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Learn Next.js through practical examples and exercises.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <Card
            title="Next.js"
            description="Learn routing, layouts and server components."
          />

          <Card
            title="React"
            description="Understand components, props and state."
          />

          <Card
            title="TypeScript"
            description="Learn types and interfaces in React."
          />

          <Card
            title="Tailwind CSS"
            description="Build responsive and modern interfaces."
          />

        </div>

      </section>

    </main>
  );
}
