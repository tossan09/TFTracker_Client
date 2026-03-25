import { useEffect, useState } from "react";

export function usePatchesBySet(setId) {
  const [patches, setPatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("all");

  useEffect(() => {
    if (!setId) {
      setPatches([]);
      setPatchNumber("all");
      return;
    }

    fetch(`https://localhost:7032/api/patches/set/${setId}`)
      .then((res) => res.json())
      .then((data) => {
        setPatches(Array.isArray(data) ? data : []);
        setPatchNumber("all");
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, [setId]);

  return { patches, patchNumber, setPatchNumber };
}
