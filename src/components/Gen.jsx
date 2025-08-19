import React, { useCallback, useEffect, useState,useRef } from "react";

export default function Gen() {
  const [length, setLength] = useState(8);
  const [numallowed, setnum] = useState(false);
  const [symbolalowed, setsymbol] = useState(false);
  const [password, setpassword] = useState("");
  const [copied, setcopied] = useState(false);
  const passRef = useRef(null);
  const generatePassword = useCallback(() => {
    let characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "~!@#$%&*(){}|[]: ?;/`^,<>.|";

    let possibleval = characters;
    if (numallowed) possibleval += numbers;
    if (symbolalowed) possibleval += symbols;

    let generated = "";
    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * possibleval.length);
      generated += possibleval[index];
    }
    setpassword(generated);
    setcopied(false);
  }, [length, numallowed, symbolalowed]);

  useEffect(() => {
    generatePassword();
  }, [length, numallowed, symbolalowed]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password).then(() => {
      passRef.current?.select()
      setcopied(true);
      setTimeout(() => setcopied(false), 1500);
    });
  };

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
      <p className="text-white text-center my-3 text-xl font-semibold">
        Password Generator
      </p>
      <div className="flex shadow rounded-lg overflow-hidden">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3"
          placeholder="Password"
          readOnly
          ref={passRef}
        />
        <button
          onClick={copyToClipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="flex flex-col gap-y-3 mt-4">
        <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={8}
            max={32}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(parseInt(e.target.value))}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={numallowed}
            onChange={() => setnum((prev) => !prev)}
          />
          <label>Include Numbers</label>

          <input
            type="checkbox"
            checked={symbolalowed}
            onChange={() => setsymbol((prev) => !prev)}
          />
          <label>Include Symbols</label>
        </div>
      </div>
    </div>
  );
}
