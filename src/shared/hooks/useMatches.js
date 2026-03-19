import { useState, useEffect } from "react";

// listar comps por patch no MatchFullTable.jsx e MatchMinTable.jsx
export function useMatches(patchNumber) {
  const [matches, setMatches] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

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
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // adicionar partida e autenticar dados requeridos
  const addMatch = async (formData) => {
    if (!formData.patch_id || !formData.comp_id || !formData.placement) {
      setErrorMessage("Campos obrigatórios não preenchidos");
      return false;
    }
    setErrorMessage("");

    try {
      const res = await fetch("https://localhost:7032/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        throw new Error("erro ao adicionar partida");
      }

      await res.json();

      const UpdateRes = await fetch(
        `https://localhost:7032/matches/patch/${patchNumber}`,
      );
      if (!UpdateRes.ok) {
        throw new Error("erro ao atualizar Matcehs");
      }
      const updateData = await UpdateRes.json();
      setMatches(updateData);
      return true;
    } catch (err) {
      console.error(err);
      setErrorMessage("erro");
      return false;
    }
  };
  return { matches, addMatch, deleteMatch, errorMessage };
}
