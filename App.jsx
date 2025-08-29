import { useState } from "react";
import ProfileCard from "./ProfileCard";

const profiles = [
  { name: "Shreya Patil", role: "Frontend Dev", avatar: "https://i.pravatar.cc/150?img=47", followers: 1200 },
  { name: "Aarav Sharma", role: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?img=12", followers: 980 },
  { name: "Nisha Gupta", role: "Full-Stack Engineer", avatar: "https://i.pravatar.cc/150?img=32", followers: 5400 },
  { name: "Rohan Mehta", role: "Data Scientist", avatar: "https://i.pravatar.cc/150?img=22", followers: 3000 }
];

export default function App() {
  const [query, setQuery] = useState("");

  const filteredProfiles = profiles.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Profile Directory</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400 w-64"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {filteredProfiles.length > 0 ? (
          filteredProfiles.map((p) => <ProfileCard key={p.name} {...p} />)
        ) : (
          <p className="text-center col-span-full text-gray-500">No profiles found.</p>
        )}
      </div>
    </div>
  );
}
