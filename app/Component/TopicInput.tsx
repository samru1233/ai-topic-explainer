"use client";

import { useState } from "react";

export default function TopicInput({ onExplain }: any) {

  const [topic, setTopic] = useState("");

  return (
    <div className="flex gap-2">

      <input
        type="text"
        placeholder="Enter topic..."
        className="border p-2 rounded w-full"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button
        onClick={() => onExplain(topic)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Explain Topic
      </button>

    </div>
  );
}