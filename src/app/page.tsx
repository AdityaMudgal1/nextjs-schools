"use client";

import { useState } from "react";
import AddSchool from "./components/AddSchool";
import ShowSchools from "./components/ShowSchools";

export default function Page() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="min-h-screen px-6 py-12">
      <h1 className="text-5xl font-extrabold mb-12 text-center">
        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 text-transparent bg-clip-text">
          🏫 School Management
        </span>
      </h1>

      {/* ✅ change here */}
      <AddSchool onAdded={() => setRefresh(refresh + 1)} />

      <ShowSchools key={refresh} refresh={refresh} />
    </div>
  );
}
