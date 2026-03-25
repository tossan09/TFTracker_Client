import { useEffect, useState } from "react";

export function useMatchesByComp(compName, patchNumber = "all") {
  const [matchesByComp, setMatchesByComp] = useState([]);

  useEffect(() => {
    if (!compName) return;

    const fetchMatches = async () => {
      try {
        let url;
        if (patchNumber === "all") {
          url = `https://localhost:7032/matches/comp/${encodeURIComponent(compName)}`;
        } else {
          url = `https://localhost:7032/matches/comp/${encodeURIComponent(compName)}/patch/${patchNumber}`;
        }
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
