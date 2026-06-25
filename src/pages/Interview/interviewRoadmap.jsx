import { Link } from "react-router-dom";

function InterviewRoadmap() {
  const steps = [
    {
      id: 1,
      title: "AI Interview",
      description: "Practice with AI interviewer",
      status: "completed",
      path: "/interview/ai",
    },
    {
      id: 2,
      title: "Technical Practice",
      description: "Coding & DSA assessment",
      status: "completed",
      path: "/interview/technical",
    },
    {
      id: 3,
      title: "Resume review",
      description: "Resume-based questions",
      status: "current",
      path: "/interview/resume",
    },
    {
      id: 4,
      title: "Report",
      description: "Evaluate your preparation",
      status: "pending",
      path: "/interview/readiness",
    },
    {
      id: 5,
      title: "HR Interview",
      description: "Schedule a live interview",
      status: "pending",
      path: "/interview/book-hr",
    },
    {
      id: 6,
      title: "Live HR Interview",
      description: "Interview with HR expert",
      status: "locked",
      path: "/interview/live",
    },
    {
      id: 7,
      title: "Final Feedback",
      description: "Get detailed feedback",
      status: "locked",
      path: "/interview/final-feedback",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "current":
        return "bg-blue-500";
      case "pending":
        return "bg-yellow-500";
      default:
        return "bg-gray-400";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "✓ Completed";
      case "current":
        return "In Progress";
      case "pending":
        return "Pending";
      default:
        return "Locked";
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h1 className="text-3xl font-bold">
          Interview Journey Roadmap
        </h1>

        <p className="text-gray-600 mt-2">
          Complete each step to unlock your Live HR Interview.
        </p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="flex justify-between mb-2">
          <span className="font-semibold">
            Overall Progress
          </span>

          <span className="font-bold text-indigo-600">
            45%
          </span>
        </div>

        <div className="w-full bg-gray-200 h-4 rounded-full">
          <div
            className="bg-indigo-600 h-4 rounded-full"
            style={{ width: "45%" }}
          ></div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white rounded-xl shadow p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-5">
              <div
                className={`w-12 h-12 rounded-full text-white flex items-center justify-center font-bold ${getStatusColor(
                  step.status
                )}`}
              >
                {step.id}
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="text-gray-500">
                  {step.description}
                </p>

                <span
                  className={`inline-block mt-2 text-sm px-3 py-1 rounded-full ${
                    step.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : step.status === "current"
                      ? "bg-blue-100 text-blue-700"
                      : step.status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {getStatusText(step.status)}
                </span>
              </div>
            </div>

            {step.status !== "locked" ? (
              <Link
                to={step.path}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
              >
                Open
              </Link>
            ) : (
              <button
                disabled
                className="bg-gray-300 text-gray-600 px-5 py-2 rounded-lg cursor-not-allowed"
              >
                Locked
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InterviewRoadmap;