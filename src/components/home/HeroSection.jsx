import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-6">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Welcome to HEALFIT
        </p>

        <h1 className="text-5xl font-bold leading-tight text-gray-900">
          Your Fitness Journey Starts Here
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Join HEALFIT and train with certified coaches, world-class equipment,
          flexible membership plans, and access to our branches across the city.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/signup"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Join HEALFIT
          </Link>

          <a
            href="#plans"
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
          >
            View Plans
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
