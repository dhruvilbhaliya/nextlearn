
type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition">

      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>

    </div>
  );
}
