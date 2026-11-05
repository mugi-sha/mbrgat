import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <h1 className="text-9xl font-bold text-slate-300">404</h1>
      <h2 className="mt-2 text-3xl font-semibold text-slate-900">
        Page Not Found
      </h2>
      <p className="mt-3 text-slate-600 max-w-md">
        Sorry, the page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-white transition duration-300 hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}