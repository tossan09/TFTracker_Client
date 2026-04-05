import { useState, useEffect } from "react";

export function useComps(selectedSet) {
  const [comps, setComps] = useState([]);

  useEffect(() => {
    if (!selectedSet) {
      setComps([]);
      return;
    }

    fetch(`http://tftracker.com.br:7032/comps/byPatch/${selectedSet}`)
      .then((res) => res.json())
      .then((data) => setComps(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error("Erro ao buscar comps:", err);
        setComps([]);
      });
  }, [selectedSet]);

  return comps;
}
