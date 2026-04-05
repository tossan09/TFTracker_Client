import { useEffect, useState } from "react";

export function usePlacementRecent(patchNumber) {
  const [placements, setPlacements] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlacements = async () => {
      if (!patchNumber) return;
      setError(null);

      try {
        const res = await fetch(
          `http://tftracker.com.br:7032/matches/placement/${patchNumber}`,
        );
        if (!res.ok) {
          const t = await res.text();
          console.warn("Failed to fetch placements:", t);
          setPlacements([]);
          return;
        }

        const data = await res.json();
        setPlacements(data.map((m) => m.placement));
      } catch (err) {
        console.error("error fetching placement:", err);
        setPlacements([]);
      }
    };
    fetchPlacements();
  }, [patchNumber]);

  return { placements, error };
}
