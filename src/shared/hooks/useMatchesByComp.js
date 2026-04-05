import { useEffect, useState } from "react";

export function useMatchesByComp(compName, patchNumber) {
  const [matchesByComp, setMatchesByComp] = useState([]);

  useEffect(() => {
    if (!compName) return;
    if (!patchNumber) return;

    const fetchMatches = async () => {
      try {
        const url = `http://tftracker.com.br:7032/matches/comp/${encodeURIComponent(compName)}/patch/${patchNumber}`;
        const res = await fetch(url);
        const data = await res.json();
        setMatchesByComp(data);
      } catch {
        setMatchesByComp([]);
      }
    };

    fetchMatches();
  }, [compName, patchNumber]);

  return matchesByComp;
}
