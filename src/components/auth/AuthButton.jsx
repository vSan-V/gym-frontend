export default function AuthButton({
  children,
  loading = false,
  type = "submit",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={loading}
      className="w-full rounded-lg bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
