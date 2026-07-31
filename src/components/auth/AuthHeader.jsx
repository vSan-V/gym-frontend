export default function AuthHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-3xl font-bold text-blue-600">HEALFIT</h1>

      <h2 className="mt-6 text-2xl font-semibold">{title}</h2>

      <p className="text-gray-500 mt-2">{subtitle}</p>
    </div>
  );
}
