import { useState, useEffect } from "react";

// listar comps por patch no MatchFullTable.jsx e MatchMinTable.jsx
export function useMatches(patchNumber) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (patchNumber) {
      fetch(`https://localhost:7032/matches/patch/${patchNumber}`)
        .then((res) => res.json())
        .then((data) => setMatches(data))
        .catch((err) => console.error("Erro ao buscar matches:", err));
    }
  }, [patchNumber]);

  // remover partida
  const deleteMatch = async (id) => {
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

  // adicionar partida
  const addMatch = async (formData) => {
    try {
      const res = await fetch("https://localhost:7032/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        await res.json();

        const UpdateResposta = await fetch(
          `https://localhost:7032/matches/patch/${patchNumber}`,
        );
        const updateData = await UpdateResposta.json();
        setMatches(updateData);
      }
    } catch (err) {
      console.error(err);
    }
  };
  return { matches, addMatch, deleteMatch };
}
