"use client";
import { useState } from "react";

export default function TravelPhotoPage() {
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [equipment, setEquipment] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a professional travel photographer. Generate a comprehensive photography shot list and golden hour planner for:

- Destination: ${destination}
- Time of Year / Month: ${month}
- Equipment Available: ${equipment || " DSLR/Mirrorless camera with standard lens"}

Provide a detailed guide covering:
1. Iconic Shots — Must-capture photos of famous landmarks and viewpoints at ${destination}
2. Golden Hour Guide — Exact times for sunrise and sunset golden hour, blue hour, and the best locations to shoot during each
3. Hidden Photo Spots — Lesser-known angles and locations that locals use for photography
4. Composition Tips — Rule of thirds, leading lines, framing techniques specific to each location
5. Best Time of Day — Which hours produce the best light for different types of shots (landscape, street, architecture)
6. Weather Considerations — How weather conditions affect photography at this destination in ${month}
7. Street Photography Tips — Cultural considerations, permission requirements, best neighborhoods
8. Night Photography — Night scenes, light trails, astrophotography opportunities if available
9. Post-Processing Notes — White balance, color grading tips to match the destination's aesthetic
10. Shot List Checklist — A practical numbered list of 15-20 specific shots to get

Include specific GPS coordinates or intersection names where possible. Format as clear markdown with headers.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(180, 70%, 45%)" }}>
            Travel Photography Shot List & Golden Hour Planner
          </h1>
          <p className="text-gray-400">Get a complete photography plan for your destination with golden hour times and composition tips</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Santorini, Greece" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Month of Visit</label>
              <select value={month} onChange={e => setMonth(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-cyan-400 transition">
                <option value="">Select month</option>
                <option value="January">January</option>
                <option value="February">February</option>
                <option value="March">March</option>
                <option value="April">April</option>
                <option value="May">May</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Equipment Available (optional)</label>
            <input value={equipment} onChange={e => setEquipment(e.target.value)} placeholder="e.g. Sony A7IV, drone, GoPro, iPhone" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(180, 70%, 45%)" }}>
            {loading ? "Planning Your Photo Shoot..." : "Generate Photography Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(180, 70%, 45%)" }}>Your Photography Shot List</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
