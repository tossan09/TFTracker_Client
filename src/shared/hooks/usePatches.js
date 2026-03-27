import { useState, useEffect } from "react";

export function usePatches() {
  const [patches, setPatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");

  useEffect(() => {
    fetch("https://localhost:7032/api/patches")
      .then((res) => res.json())
      .then((data) => {
        setPatches(data);
        if (data.length > 0) {
          setPatchNumber(data[0].patch_number);
        }
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, []);

  const addPatch = async (newPatch) => {
    try {
      const response = await fetch("https://localhost:7032/api/patches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPatch),
      });

      if (!response.ok) {
        throw new Error("Erro ao adicionar patch");
      }

      const created = await response.json();
      setPatches((prev) => [...prev, created]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return { patches, patchNumber, setPatchNumber, addPatch };
}
