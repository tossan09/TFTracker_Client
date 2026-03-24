import { useEffect, useState } from "react";

export function useMatchByComp(compId, patchId = null) {
  const [matchesByComp, setMatchesByComp] = useState([]);

  useEffect(() => {
    if (!compId) return;

    const fetchMatches = async () => {
      try {
        let url = `https://localhost:7032/matches/comp/${compId}`;
        if (patchId) {
          url = `https://localhost:7032/matches/patch/${patchId}/comp/${compId}`;
        }
        const res = await fetch(url);
        const data = await res.json();
        setMatchesByComp(data);
      } catch {
        setMatchesByComp([]);
      }
    };

    fetchMatches();
  }, [compId, patchId]);

  return matchesByComp;
}
