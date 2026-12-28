
export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Have questions? Feel free to contact us!
        </p>

        <div className="space-y-5">

          <div>
            <h2 className="font-bold text-gray-800">Name</h2>
            <p className="text-gray-600">Dhruvil Bhaliya</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Email</h2>
            <p className="text-gray-600">dhruvil@example.com</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">Phone Number</h2>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

          <div>
            <h2 className="font-bold text-gray-800">City</h2>
            <p className="text-gray-600">Auckland , New Zealand</p>
          </div>

        </div>

      </div>

    </div>
  );
}
