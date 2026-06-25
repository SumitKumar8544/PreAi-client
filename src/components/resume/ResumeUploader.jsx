import { useState } from "react";
import { Upload, FileText, CheckCircle } from "lucide-react";

function ResumeUploader() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-bold mb-2">
        📄 Upload Resume
      </h2>

      <p className="text-gray-500 mb-6">
        Upload your resume to get ATS analysis and
        interview recommendations.
      </p>

      {/* Upload Box */}
      <label
        htmlFor="resume-upload"
        className="border-2 border-dashed border-indigo-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-50 transition"
      >
        <Upload
          size={50}
          className="text-indigo-600 mb-3"
        />

        <h3 className="font-semibold text-lg">
          Click to Upload Resume
        </h3>

        <p className="text-gray-500 text-sm mt-1">
          PDF, DOC, DOCX (Max 5 MB)
        </p>

        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {/* Uploaded File */}
      {file && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="text-green-600" />

            <div>
              <p className="font-medium">
                {file.name}
              </p>

              <p className="text-sm text-gray-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>

          <CheckCircle className="text-green-600" />
        </div>
      )}

      {/* Upload Button */}
      <button
        disabled={!file}
        className={`w-full mt-6 py-3 rounded-lg font-semibold ${
          file
            ? "bg-indigo-600 text-white hover:bg-indigo-700"
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        }`}
      >
        Analyze Resume
      </button>
    </div>
  );
}

export default ResumeUploader;