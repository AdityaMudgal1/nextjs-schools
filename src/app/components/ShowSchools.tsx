"use client";

import { useEffect, useState } from "react";
import SchoolCard from "./SchoolCard";

export default function ShowSchools({ refresh }: { refresh: number }) {
  const [schools, setSchools] = useState<any[]>([]);

  useEffect(() => {
    const fetchSchools = async () => {
      const res = await fetch("/api/schools");
      const data = await res.json();
      setSchools(data.schools || []);
    };
    fetchSchools();
  }, [refresh]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {schools.length === 0 ? (
        <p>No schools found</p>
      ) : (
        schools.map((s) => <SchoolCard key={s.id} school={s} />)
      )}
    </div>
  );
}
