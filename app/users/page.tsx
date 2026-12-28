
import Link from "next/link";

type User = {
  id: number;
  name: string;
  email: string;
};

export default async function Users() {

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users: User[] = await response.json();

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
          Users List
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Click on any user to see their details.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {users.map((user) => (

            <Link
              href={`/users/${user.id}`}
              key={user.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg border hover:border-blue-500 transition"
            >

              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {user.name}
              </h2>

              <p className="text-gray-600">
                {user.email}
              </p>

              <p className="text-blue-600 font-semibold mt-4">
                View Details →
              </p>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}
