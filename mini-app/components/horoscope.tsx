"use client";

import { useState } from "react";

const horoscopes: Record<string, string> = {
  Aries: "Today is a great day to start new projects.",
  Taurus: "Patience will bring you rewards.",
  Gemini: "Communication is key; reach out to friends.",
  Cancer: "Take time to nurture yourself.",
  Leo: "Your confidence will shine bright.",
  Virgo: "Organize your tasks for maximum efficiency.",
  Libra: "Seek balance in all you do.",
  Scorpio: "Your intuition will guide you well.",
  Sagittarius: "Adventure awaits; be open to new experiences.",
  Capricorn: "Hard work will pay off soon.",
  Aquarius: "Innovate and think outside the box.",
  Pisces: "Let your creativity flow freely."
};

export default function Horoscope() {
  const [sign, setSign] = useState("Aries");
  const horoscope = horoscopes[sign];

  return (
    <div className="flex flex-col gap-4 items-center">
      <label className="flex flex-col gap-2">
        <span className="font-medium">Choose your sign:</span>
        <select
          value={sign}
          onChange={(e) => setSign(e.target.value)}
          className="border rounded p-2"
        >
          {Object.keys(horoscopes).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <p className="text-lg">{horoscope}</p>
    </div>
  );
}
