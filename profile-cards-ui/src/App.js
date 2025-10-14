import React, { useState } from "react";
import ProfileCard from "./components/ProfileCard";

export default function App() {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Janvi Doe",
      designation: "Frontend Developer",
      active: false,
      image: "https://randomuser.me/api/portraits/women/60.jpg",
    },
    {
      id: 2,
      name: "Jack Smith",
      designation: "UI/UX Designer",
      active: true,
      image: "https://randomuser.me/api/portraits/men/9.jpg",
    },
    {
      id: 3,
      name: "Angel Brown",
      designation: "QA Engineer",
      active: false,
      image: "https://randomuser.me/api/portraits/women/67.jpg",
    },
  ]);

  const [allInactive, setAllInactive] = useState(false);

  const toggleStatus = (id) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const handleMarkAll = (e) => {
    const checked = e.target.checked;
    setAllInactive(checked);
    setProfiles((prev) =>
      prev.map((p) => ({ ...p, active: !checked })) // Uncheck = active again
    );
  };

  return (
    <div className="p-6 flex flex-col items-center">
      {/* Checkbox */}
      <div className="flex items-center mb-8">
        <input
          type="checkbox"
          id="inactive"
          checked={allInactive}
          onChange={handleMarkAll}
          className="w-5 h-5 accent-blue-600 cursor-pointer transition-transform duration-300"
        />
        <label
          htmlFor="inactive"
          className="ml-3 text-gray-800 font-semibold text-lg select-none"
        >
          Mark All Inactive
        </label>
      </div>

      {/* Profile Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} onToggle={toggleStatus} />
        ))}
      </div>
    </div>
  );
}
