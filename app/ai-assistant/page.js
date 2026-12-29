"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const suggestions = [
  "I have fever",
  "I have a headache",
  "I have stomach pain",
  "I have skin problems"
];

function getResponse(message) {
  const text = message.toLowerCase();

  if (text.includes("fever") || text.includes("temperature")) {
    return "Fever can occur due to infections or other conditions. Stay hydrated and get adequate rest. If the fever is high, persistent, or accompanied by severe symptoms, seek medical attention.\n\nRecommended specialist: General Physician.";
  }

  if (text.includes("headache") || text.includes("migraine")) {
    return "Headaches can have several causes, including dehydration, stress, and sleep problems. Rest in a quiet environment and drink enough water. Seek urgent medical attention for a sudden severe headache, weakness, confusion, or vision changes.\n\nRecommended specialist: Neurologist.";
  }

  if (text.includes("stomach") || text.includes("abdomen") || text.includes("belly")) {
    return "Stomach pain may be related to digestion, food intolerance, or other conditions. Avoid foods that worsen your discomfort. Severe or persistent abdominal pain, especially with vomiting or bleeding, needs urgent medical evaluation.\n\nRecommended specialist: Gastroenterologist.";
  }

  if (text.includes("skin") || text.includes("rash") || text.includes("acne") || text.includes("itch")) {
    return "Skin problems can have different causes, such as irritation, allergies, or infections. Avoid scratching the affected area and avoid using unknown creams.\n\nRecommended specialist: Dermatologist.";
  }

  if (text.includes("heart") || text.includes("chest")) {
    return "Chest pain or pressure can sometimes indicate a serious medical emergency. If you have chest pain, breathing difficulty, sweating, or pain spreading to your arm or jaw, seek emergency medical help immediately.\n\nRecommended specialist: Cardiologist, after urgent assessment.";
  }

  if (text.includes("cough") || text.includes("cold") || text.includes("throat")) {
    return "Cough and cold symptoms can be associated with respiratory infections or allergies. Drink fluids and get sufficient rest. Seek medical attention if you experience breathing difficulty or symptoms that persist or worsen.\n\nRecommended specialist: General Physician.";
  }

  if (text.includes("eye") || text.includes("vision")) {
    return "Eye discomfort can have several causes. Avoid rubbing your eyes. Sudden vision loss, severe eye pain, or eye injury requires urgent medical attention.\n\nRecommended specialist: Ophthalmologist.";
  }

  return "Thank you for sharing your concern. I can provide general health information, but I cannot diagnose medical conditions. Please describe your symptoms, how long you have experienced them, and any other relevant details.\n\nYou may also consult a qualified healthcare professional for proper evaluation.";
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I am CareSync Health Assistant. I can help you understand common symptoms and suggest an appropriate medical specialist.\n\nWhat health concern would you like to discuss?"
    }
  ]);

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function sendMessage(value = input) {
    const message = value.trim();

    if (!message || typing) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: message }
    ]);

    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getResponse(message);

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: reply }
      ]);

      setTyping(false);
    }, 1200);
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link href="/" className="text-sm font-medium text-blue-600 hover:underline">
              ← Back to Home
            </Link>
            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              CareSync Health Assistant
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Your digital health information companion
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            Demo Online
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">

          <div className="flex items-center gap-3 bg-blue-700 px-5 py-4 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl">
              +
            </div>
            <div>
              <h2 className="font-semibold">CareSync AI Assistant</h2>
              <p className="text-xs text-blue-100">Health guidance · Demo mode</p>
            </div>
          </div>

          <div className="h-[470px] space-y-5 overflow-y-auto bg-slate-50 p-5">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.role === "user"
                      ? "rounded-br-sm bg-blue-700 text-white"
                      : "rounded-bl-sm border border-slate-200 bg-white text-slate-700 shadow-sm"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white px-5 py-4 text-sm text-slate-500 shadow-sm">
                  Assistant is typing...
                </div>
              </div>
            )}

            <div ref={bottomRef}></div>
          </div>

          <div className="border-t border-slate-200 bg-white p-4">

            <p className="mb-3 text-xs font-semibold text-slate-500">
              SUGGESTED QUESTIONS
            </p>

            <div className="mb-4 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  disabled={typing}
                  className="rounded-full border border-blue-200 px-3 py-2 text-xs text-blue-700 transition hover:bg-blue-50 disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Describe your health concern..."
                maxLength={1000}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send
              </button>
            </form>

          </div>
        </div>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-semibold text-amber-900">
            Medical Disclaimer
          </p>
          <p className="mt-1 text-xs leading-6 text-amber-800">
            This is a simulated demonstration, not a real AI medical service.
            Responses are predefined and may not accurately reflect your
            medical condition. It cannot diagnose diseases or replace
            professional medical advice. For emergencies, contact emergency
            medical services immediately.
          </p>
        </div>

      </div>
    </div>
  );
}
