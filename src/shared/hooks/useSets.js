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

  return { sets, setId, setSetId };
}
