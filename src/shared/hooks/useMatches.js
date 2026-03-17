import { useState, useEffect } from "react";

// listar comps por patch no MatchFullTable.jsx e MatchMinTable.jsx
export function useMatches(patchNumber) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (patchNumber) {
      fetch(`https://localhost:7032/matches/patch/${patchNumber}`) // match
        .then((res) => res.json())
        .then((data) => setMatches(data))
        .catch((err) => console.error("Erro ao buscar matches:", err));
    }
  }, [patchNumber]);

  return [matches, setMatches];
}
