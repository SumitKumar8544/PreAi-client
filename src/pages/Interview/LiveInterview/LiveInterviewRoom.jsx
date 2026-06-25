import { useState } from "react";

function LiveInterviewRoom() {
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h1 className="text-3xl font-bold">
          🎥 Live Interview Room
        </h1>

        <p className="text-gray-600 mt-2">
          Interview session is currently active.
        </p>
      </div>

      {/* Video Section */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Candidate */}
        <div className="bg-black rounded-xl h-96 flex items-center justify-center text-white text-2xl font-bold">
          Your Camera
        </div>

        {/* Interviewer */}
        <div className="bg-gray-900 rounded-xl h-96 flex items-center justify-center text-white text-2xl font-bold">
          HR Interviewer
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setMicOn(!micOn)}
            className={`px-6 py-3 rounded-lg text-white ${
              micOn ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {micOn ? "🎤 Mic On" : "🔇 Mic Off"}
          </button>

          <button
            onClick={() => setCameraOn(!cameraOn)}
            className={`px-6 py-3 rounded-lg text-white ${
              cameraOn ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {cameraOn ? "📷 Camera On" : "🚫 Camera Off"}
          </button>

          <button className="px-6 py-3 rounded-lg bg-red-600 text-white">
            ❌ Leave Interview
          </button>
        </div>
      </div>

      {/* Interview Information */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold mb-2">
            Role
          </h3>
          <p>Frontend Developer</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold mb-2">
            Duration
          </h3>
          <p>45 Minutes</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold mb-2">
            Status
          </h3>
          <p className="text-green-600 font-bold">
            Live
          </p>
        </div>
      </div>

      {/* Notes Section */}
      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="text-2xl font-bold mb-4">
          Notes
        </h2>

        <textarea
          rows="6"
          placeholder="Write interview notes here..."
          className="w-full border rounded-lg p-4"
        />
      </div>
    </div>
  );
}

export default LiveInterviewRoom;