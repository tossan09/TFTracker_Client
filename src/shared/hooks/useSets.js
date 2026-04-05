import { useEffect, useState } from "react";

export function useSets() {
  const [sets, setSets] = useState([]);
  const [setId, setSetId] = useState("");

  useEffect(() => {
    fetch("http://tftracker.com.br:7032/api/set")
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
      const token = sessionStorage.getItem("token");
      const response = await fetch("http://tftracker.com.br:7032/api/set", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newSet),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao adicionar set" };
      }

      const created = await response.json();
      setSets((prev) => [...prev, created]);
      return { success: true, message: "Set adicionado!" };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };

  return { sets, setId, setSetId, addSet };
}
