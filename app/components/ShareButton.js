"use client";

import React, { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy path: ", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
        copied
          ? "bg-brand-cyan/20 border-brand-cyan/40 text-brand-cyan shadow-sm"
          : "bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10"
      }`}
    >
      {copied ? (
        <>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          Copied Link!
        </>
      ) : (
        <>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 10.742l-1.922-.641A3.001 3.001 0 1110 8c0 .248-.03.486-.087.712l1.923.641a3.001 3.001 0 11-.087 2.628l-1.923-.641A3.001 3.001 0 116.762 12c0-.248.03-.486.087-.712l1.923-.641z"
            />
          </svg>
          Share Post
        </>
      )}
    </button>
  );
}
