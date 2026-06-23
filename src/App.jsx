import { useState } from "react";

function App() {
  const [password, setPassword] = useState("");


  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  let N = 0;
  let types = [];

  if (hasLower) { N += 26; types.push("Lowercase"); }
  if (hasUpper) { N += 26; types.push("Uppercase"); }
  if (hasNumber) { N += 10; types.push("Number"); }
  if (hasSymbol) { N += 32; types.push("Symbol"); }

//Kombinatorika 

  const L = password.length;
  const kombinasi = (N > 0 && L > 0) ? Math.pow(N, L) : 0;

 
  // ENTROPY (TEORI BILANGAN)
  
  const entropy = L > 0 && N > 0 ? L * Math.log2(N) : 0;

  let status = "Weak";
  if (entropy >= 60) status = "Strong";
  else if (entropy >= 36) status = "Medium";


  // DECISION TREE

  let decision = "";
  if (L === 0) decision = "No input";
  else if (L < 8) decision = "Too short password";
  else if (!hasLower && !hasUpper) decision = "Weak letters";
  else if (!hasNumber) decision = "Add number";
  else if (!hasSymbol) decision = "Add symbol";
  else decision = "Secure password";

  // =========================
  // RECOMMENDATION
  // =========================
  let recommendations = [];

  if (L < 8) recommendations.push("Use at least 8 characters");
  if (!hasLower) recommendations.push("Add lowercase letters");
  if (!hasUpper) recommendations.push("Add uppercase letters");
  if (!hasNumber) recommendations.push("Add numbers");
  if (!hasSymbol) recommendations.push("Add symbols");

  if (recommendations.length === 0) {
    recommendations.push("Strong password — consider increasing length");
  }

  // CRACK TIME
  
  const guessesPerSecond = 1e9;
  const seconds = Math.pow(2, entropy) / guessesPerSecond;

  let crackTime = "-";
  if (seconds < 60) crackTime = `${seconds.toFixed(2)} sec`;
  else if (seconds < 3600) crackTime = `${(seconds / 60).toFixed(2)} min`;
  else if (seconds < 86400) crackTime = `${(seconds / 3600).toFixed(2)} hr`;
  else crackTime = `${(seconds / 86400).toFixed(2)} days`;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 p-6">
        <h1 className="text-lg font-bold text-blue-400">
          🔐 Cyber Security Lab
        </h1>
        <p className="text-xs text-gray-400 mt-2">
          Password Analyzer System
        </p>

        <div className="mt-6">
          <p className="text-gray-400 text-sm">Status</p>
          <p className="text-blue-400 font-semibold text-lg">
            {status}
          </p>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8 space-y-6 overflow-auto">

        {/* TITLE */}
        <div>
          <h1 className="text-3xl font-bold text-blue-300">
            Password Security Dashboard
          </h1>

        </div>

        {/* INPUT */}
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl max-w-2xl">

          <input
            type="text"
            placeholder="Enter password..."
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex justify-between mt-4 text-sm">
            <span>{status}</span>
            <span className="text-blue-400">{kombinasi ? "OK" : "0"}</span>
          </div>
        </div>

        {/* 🔵 TOP ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* VALIDATION + DECISION */}
          <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
            <h3 className="text-blue-300 font-semibold mb-3">
              ✅ Validation & Decision Tree
            </h3>

            <p className="text-sm text-gray-400">
              {hasLower ? "✔ Lowercase" : "❌ Lowercase"} <br />
              {hasUpper ? "✔ Uppercase" : "❌ Uppercase"} <br />
              {hasNumber ? "✔ Number" : "❌ Number"} <br />
              {hasSymbol ? "✔ Symbol" : "❌ Symbol"}
            </p>

            <p className="mt-3 text-yellow-300 text-sm">
              Decision: {decision}
            </p>
          </div>

          {/* RECOMMENDATION */}
          <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
            <h3 className="text-blue-300 font-semibold mb-3">
              💡 Recommendation
            </h3>

            <ul className="text-sm text-gray-300 space-y-1">
              {recommendations.map((r, i) => (
                <li key={i}>• {r}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* 🔽 BOTTOM ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* KOMBINATORIKA */}
          <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
            <h3 className="text-blue-300 font-semibold mb-3">
              📊 Kombinatorika
            </h3>

            <p className="text-sm text-gray-300">N: {N}</p>
            <p className="text-sm text-gray-300">L: {L}</p>
            <p className="text-sm text-gray-300">Types: {types.join(", ") || "-"}</p>
            <p className="text-sm text-blue-400 mt-2">
              K = N^L = {kombinasi.toLocaleString()}
            </p>
          </div>

          {/* TEORI BILANGAN */}
          <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
            <h3 className="text-blue-300 font-semibold mb-3">
              🔢 Teori Bilangan
            </h3>

            <p className="text-sm text-gray-300">
              Entropy: {entropy.toFixed(2)}
            </p>
            <p className="text-sm text-gray-300">
              Level: {status}
            </p>
            <p className="text-sm text-gray-300">
              Formula: L × log₂(N)
            </p>
            <p className="text-sm text-gray-300">
              Mod 1000: {kombinasi % 1000}
            </p>
            <p className="text-blue-400 mt-2">
              Crack Time: {crackTime}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;