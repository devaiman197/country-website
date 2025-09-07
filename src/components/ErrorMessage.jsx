// src/components/ErrorMessage.jsx
import React from "react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white/10 p-6 rounded-2xl shadow text-center">
        <p className="text-lg text-red-200 mb-4">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 rounded-md bg-red-500 hover:bg-red-400"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
