import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-8">
        Landing Page Working 🚀
      </h1>

      <div className="flex gap-4">
        <Link
          to="/dashboard"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Go to Dashboard
        </Link>

        <Link
          to="/interview"
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Interview Roadmap
        </Link>
      </div>
    </div>
  );
}

export default Landing;