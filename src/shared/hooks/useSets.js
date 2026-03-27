import { useEffect, useState } from "react";

export function useSets() {
  const [sets, setSets] = useState([]);
  const [setId, setSetId] = useState("");

  useEffect(() => {
    fetch("https://localhost:7032/api/set")
      .then((res) => res.json())
      .then((data) => {
        setSets(data);
        if (data.length > 0) {
          setSetId(data[0].setNumber);
        }
      })
      .catch((err) => console.error("Erro ao buscar sets:", err));
  }, []);

  const addSet = async (newSet) => {
    try {
      const response = await fetch("https://localhost:7032/api/set", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSet),
      });

      if (!response.ok) {
        throw new Error("Erro ao adicionar set");
      }

      const created = await response.json();
      setSets((prev) => [...prev, created]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return { sets, setId, setSetId, addSet };
}
