import { useState, useEffect } from "react";

export function useCompBySet(selectedSetNumber) {
  const [comps, setComps] = useState([]);

  useEffect(() => {
    if (selectedSetNumber) {
      fetch(`https://localhost:7032/comps/set/${selectedSetNumber}`)
        .then((res) => res.json())
        .then((data) => setComps(data))
        .catch((err) => console.error("erro ao encontrar sets:", err));
    }
  }, [selectedSetNumber]);

  return { comps };
}
