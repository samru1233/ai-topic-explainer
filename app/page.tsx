"use client";

import { useState } from "react";

export default function Home() {

  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const explainTopic = async () => {

    if (!topic) {
      alert("Please enter a topic");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ topic }),
    });

    const data = await res.json();

    setExplanation(data.explanation);
    setLoading(false);
  };

  return (
    <main className="p-10 max-w-xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        AI Study Topic Explainer
      </h1>

      <input
        type="text"
        placeholder="Enter a topic..."
        className="border p-2 w-full rounded"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button
        onClick={explainTopic}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Explain Topic
      </button>

      {loading && <p className="mt-4">Generating explanation...</p>}

      {explanation && (
        <div className="mt-4 border p-4 rounded">
          <h2 className="font-bold">Explanation</h2>
          <p>{explanation}</p>
        </div>
      )}

    </main>
  );
}