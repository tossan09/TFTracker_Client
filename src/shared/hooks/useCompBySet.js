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

  // remover comp
  const deleteComp = async (id) => {
    try {
      const res = await fetch(`https://localhost:7032/comps/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setComps((prev) => prev.filter((c) => c.id !== id));
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return { comps, deleteComp };
}
