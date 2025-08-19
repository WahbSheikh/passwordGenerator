import React from 'react'
import Slider from "@mui/material/Slider";
import { useState, useEffect } from "react";

export default function Generator() {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeCharacters, setIncludeCharacters] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false); // 👈 for copy popup

  const generatePassword = () => {
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+";
    let possibleCharacters = characters;

    if (includeNumbers) {
      possibleCharacters += numbers;
    }
    if (includeCharacters) {
      possibleCharacters += symbols;
    }

    let generated = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * possibleCharacters.length);
      generated += possibleCharacters[randomIndex];
    }

    setPassword(generated);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true); // 👈 Show popup

    setTimeout(() => {
      setCopied(false); // 👈 Hide popup after 2s
    }, 2000);
  };

  useEffect(() => {
    generatePassword();
  }, [length, includeNumbers, includeCharacters]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      {/* 👇 Copy popup */}
      {copied && (
        <div className="absolute top-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce transition-opacity duration-300 z-50">
          ✅ Copied to clipboard!
        </div>
      )}

      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-lg space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-400">
          🔐 Password Generator
        </h1>

        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={password}
              readOnly
              className="flex-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 outline-none"
              placeholder="Your password"
            />
            <button
              onClick={copyToClipboard}
              className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg font-semibold"
            >
              Copy
            </button>
          </div>

          <div className="space-y-2">
            <label className="block font-medium text-gray-300">
              Password Length: {length}
            </label>
            <Slider
              value={length}
              onChange={(e, newValue) => setLength(newValue)}
              valueLabelDisplay="auto"
              step={1}
              min={4}
              max={32}
              sx={{ color: "#6366f1" }}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:gap-6 gap-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-indigo-500"
                checked={includeNumbers}
                onChange={() => setIncludeNumbers(!includeNumbers)}
              />
              Include Numbers
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-indigo-500"
                checked={includeCharacters}
                onChange={() => setIncludeCharacters(!includeCharacters)}
              />
              Include Symbols
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
