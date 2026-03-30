import { useEffect, useState } from "react";

export function usePlacementRecent() {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlacements = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("https://localhost:7032/matches/placement");
        if (!res.ok) {
          const t = await res.text();
          console.warn("Failed to fetch placements:", t);
          setPlacements([]);
          return;
        }

        const data = await res.json();
        setPlacements(data);
      } catch (err) {
        console.error("error fetching placement:", err);
        setPlacements([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPlacements();
  }, []);

  return { placements, loading, error };
}
