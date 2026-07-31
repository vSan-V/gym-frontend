export default function AuthInput({ label, error, ...props }) {
  return (
    <div className="mb-5">
      <label className="block mb-2 text-sm font-medium">{label}</label>

      <input
        {...props}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
