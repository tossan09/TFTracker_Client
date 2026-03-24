import { useEffect, useState } from "react";

export function UseMatchByComp(compId, patchId = null) {
  const [matchesByComp, setMatchesByComp] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!compId) return;

    const fetchMatches = async () => {
      setLoading(true);
      setError(null);

      try {
        let url = `https://localhost:7032/matches/comp/${compId}`;
        if (patchId) {
          url = `https://localhost:7032/matches/patch/${patchId}/comp/${compId}`;
        }
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error("erro ao buscar partidas");
        }
        const data = await res.json();
        setMatchesByComp(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, [compId, patchId]);

  return { matchesByComp, loading, error };
}
