
import Link from "next/link";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
};

export default async function UserDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (!response.ok) {
    return <h1 className="text-center text-2xl mt-10">User not found</h1>;
  }

  const user: User = await response.json();

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
          User Details
        </h1>

        <div className="space-y-5">

          <div>
            <h2 className="font-bold text-gray-800">Name</h2>
            <p className="text-gray-600">{user.name}</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Email</h2>
            <p className="text-gray-600">{user.email}</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Phone</h2>
            <p className="text-gray-600">{user.phone}</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Website</h2>
            <p className="text-gray-600">{user.website}</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Company</h2>
            <p className="text-gray-600">{user.company.name}</p>
          </div>

        </div>

        <div className="mt-8 text-center">

          <Link
            href="/users"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            ← Back to Users
          </Link>

        </div>

      </div>

    </div>
  );
}
