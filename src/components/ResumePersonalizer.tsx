"use client";

import React, { useState } from "react";
import { FileUpload } from "./ui/file-upload";
import { Link, Loader2, Download, AlertCircle } from "lucide-react";

export function ResumePersonalizer() {
  const [file, setFile] = useState<File | null>(null);
  const [jobUrl, setJobUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePersonalize = async () => {
    if (!file || !jobUrl) return;

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobUrl", jobUrl);

    try {
      const response = await fetch("http://localhost:3000/api/resume/personalize", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errMessage = "Failed to personalize resume";
        try {
          const errData = await response.json();
          errMessage = errData.error || errMessage;
        } catch {
           // fallback to default
        }
        throw new Error(errMessage);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "optimized_resume.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Upload Master Resume</h2>
        <p className="text-sm text-gray-500 mb-4">Upload your current resume in PDF or DOCX format.</p>
        <FileUpload 
          onFileSelect={setFile} 
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
        />
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Provide Job Posting</h2>
        <p className="text-sm text-gray-500 mb-4">Paste the URL of the job you want to apply for.</p>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Link className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="url"
            value={jobUrl}
            onChange={(e) => setJobUrl(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black focus:border-black sm:text-sm transition-shadow"
            placeholder="https://linkedin.com/jobs/view/..."
          />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="pt-4 border-t border-gray-100">
        <button
          onClick={handlePersonalize}
          disabled={!file || !jobUrl || isLoading}
          className="w-full flex items-center justify-center space-x-2 py-4 px-6 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-black hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing & Personalizing...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>Generate ATS Resume</span>
            </>
          )}
        </button>
        <p className="text-center text-xs text-gray-400 mt-4">
          This process may take up to a minute depending on the complexity of the job post.
        </p>
      </div>
    </div>
  );
}
