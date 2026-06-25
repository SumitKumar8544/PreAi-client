function AiAvatar({
  name = "AI Interviewer",
  role = "Senior HR Manager",
  speaking = false,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
      
      {/* Avatar */}
      <div
        className={`w-36 h-36 rounded-full flex items-center justify-center text-6xl bg-indigo-600 text-white
        ${speaking ? "animate-pulse" : ""}`}
      >
        🤖
      </div>

      {/* Info */}
      <h2 className="text-2xl font-bold mt-4">
        {name}
      </h2>

      <p className="text-gray-500">
        {role}
      </p>

      {/* Status */}
      <div className="mt-4">
        {speaking ? (
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
            🎙 Speaking...
          </span>
        ) : (
          <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full">
            ⏸ Waiting
          </span>
        )}
      </div>
    </div>
  );
}

export default AiAvatar;