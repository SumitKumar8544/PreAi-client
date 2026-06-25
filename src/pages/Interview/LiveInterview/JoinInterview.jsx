import { useState } from "react";

function JoinInterview() {
  const [meetingId, setMeetingId] = useState("");

  const handleJoin = () => {
    if (!meetingId) {
      alert("Please enter Meeting ID");
      return;
    }

    alert(`Joining Interview Room: ${meetingId}`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h1 className="text-3xl font-bold">
          🎥 Join Interview
        </h1>

        <p className="text-gray-600 mt-2">
          Enter your meeting details and join the live HR interview.
        </p>
      </div>

      {/* Interview Details */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          Scheduled Interview
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500">Role</p>
            <p className="font-semibold">
              Frontend Developer
            </p>
          </div>

          <div>
            <p className="text-gray-500">HR Interviewer</p>
            <p className="font-semibold">
              Sarah Johnson
            </p>
          </div>

          <div>
            <p className="text-gray-500">Date</p>
            <p className="font-semibold">
              10 June 2026
            </p>
          </div>

          <div>
            <p className="text-gray-500">Time</p>
            <p className="font-semibold">
              03:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* Join Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          Join Meeting
        </h2>

        <input
          type="text"
          placeholder="Enter Meeting ID"
          value={meetingId}
          onChange={(e) => setMeetingId(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <button
          onClick={handleJoin}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Join Interview
        </button>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Before Joining
        </h2>

        <ul className="space-y-3">
          <li>✅ Stable internet connection</li>
          <li>✅ Camera and microphone working</li>
          <li>✅ Quiet environment</li>
          <li>✅ Resume ready</li>
          <li>✅ Notebook for notes</li>
        </ul>
      </div>
    </div>
  );
}

export default JoinInterview;