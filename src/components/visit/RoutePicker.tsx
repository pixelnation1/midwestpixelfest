"use client";
import { useState } from "react";
import { directions, origins } from "@/lib/trip";
export function RoutePicker() {
  const [start, setStart] = useState("");
  return (
    <div className="trip-route">
      <label htmlFor="origin">Starting point</label>
      <select
        id="origin"
        value={start}
        onChange={(e) => setStart(e.target.value)}
      >
        <option value="">Choose in Google Maps</option>
        {origins.map((city) => (
          <option key={city}>{city}</option>
        ))}
      </select>
      <a href={directions(undefined, start)}>Open route in Google Maps →</a>
      <p>
        City routes start at the city center. Set your exact address in Maps for
        current travel times and toll options.
      </p>
    </div>
  );
}
