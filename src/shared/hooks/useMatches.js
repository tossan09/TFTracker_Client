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

  // Função para remover partida
  const deleteMatch = async () => {
    try {
      const res = await fetch(`https://localhost:7032/matches/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMatches((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // funcao para adicionar partida
  const addMatch = async (formData) => {
    try {
      const res = await fetch("https://localhost:7032/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const newMatch = await res.json();
        setMatches((prev) => [...prev, newMatch]);
      }
    } catch (err) {
      console.error("Erro ao adicionar partida:", err);
    }
  };

  return { matches, addMatch, deleteMatch };
}
