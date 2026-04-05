import { useState, useEffect } from "react";

// listar comps por patch no MatchFullTable.jsx e MatchMinTable.jsx
export function useMatches(patchNumber) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (patchNumber) {
      fetch(`http://tftracker.com.br:7032/matches/patch/${patchNumber}`)
        .then((res) => res.json())
        .then((data) => setMatches(data))
        .catch((err) => console.error("Erro ao buscar matches:", err));
    }
  }, [patchNumber]);

  // remover partida
  const deleteMatch = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      const res = await fetch(`http://tftracker.com.br:7032/matches/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao excluir partida" };
      }
      setMatches((prev) => prev.filter((m) => m.id !== id));
      return { success: true, message: "Partida excluída com sucesso!" };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };

  // adicionar partida e autenticar dados requeridos
  const addMatch = async (formData) => {
    if (!formData.patch_id || !formData.comp_id || !formData.placement) {
      return { success: false, message: "Campos obrigatórios não preenchidos" };
    }

    try {
      const token = sessionStorage.getItem("token");
      const res = await fetch("http://tftracker.com.br:7032/matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao adicionar partida" };
      }
      await res.json();

      const updateRes = await fetch(
        `http://tftracker.com.br:7032/matches/patch/${patchNumber}`,
      );
      if (!updateRes.ok) {
        return { success: false, message: "Erro ao atualizar partidas" };
      }
      const updateData = await updateRes.json();
      setMatches(updateData);
      return { success: true, message: "Partida adicionada!" };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };
  return { matches, addMatch, deleteMatch };
}
