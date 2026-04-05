import { useEffect, useState } from "react";

export function usePatchesBySet(setId, onInitPatch) {
  const [patches, setPatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");

  useEffect(() => {
    if (!setId) {
      setPatches([]);
      setPatchNumber("");
      onInitPatch?.("");
      return;
    }

    fetch(`http://tftracker.com.br:7032/api/patches/set/${setId}`)
      .then((res) => res.json())
      .then((data) => {
        const patchesList = Array.isArray(data) ? data : [];
        setPatches(patchesList);

        if (patchesList.length > 0) {
          const firstPatch = patchesList[0].patch_number;
          setPatchNumber(firstPatch);
          onInitPatch?.(firstPatch);
        }
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, [setId]);

  return { patches, patchNumber, setPatchNumber };
}
